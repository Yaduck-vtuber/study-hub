// 📋 智慧單字匯入解析器：支援 Gemini 表格、條列、多行詳解、JSON、Quizlet Tab/分隔符格式
(function () {
  window.GEMINI_IMPORT_PROMPT = [
    '請把我們剛剛練習（或以下內容）的重點單字與片語，用這個固定表格整理給我，方便我直接複製貼進單字卡 App：',
    '',
    '| 單字 | 詞性 | 讀音/音標 | 中文意思 | 實用原句例句 | 例句中文翻譯 |',
    '| --- | --- | --- | --- | --- | --- |',
    '（請列出每一個單字；詞性用 n. / v. / adj. / adv. / phr. 標示；英文例句請用純英文常用搭配；日文請在讀音欄填入平假名）',
  ].join('\n');

  const POS_MAP = {
    noun: 'n.', 'n': 'n.', 'n.': 'n.', 名詞: 'n.', 名: 'n.',
    verb: 'v.', 'v': 'v.', 'v.': 'v.', 'vt': 'v.', 'vt.': 'v.', 'vi': 'v.', 'vi.': 'v.', 動詞: 'v.', 動: 'v.',
    adjective: 'adj.', 'adj': 'adj.', 'adj.': 'adj.', 'a.': 'adj.', 形容詞: 'adj.', 形: 'adj.',
    adverb: 'adv.', 'adv': 'adv.', 'adv.': 'adv.', 副詞: 'adv.', 副: 'adv.',
    phrase: 'phr.', 'phr': 'phr.', 'phr.': 'phr.', 'phr. v.': 'phr.', 'phrasal verb': 'phr.', 'idiom': 'phr.', 片語: 'phr.', 慣用語: 'phr.',
    preposition: 'prep.', 'prep': 'prep.', 'prep.': 'prep.', 介系詞: 'prep.',
    conjunction: 'conj.', 'conj': 'conj.', 'conj.': 'conj.', 連接詞: 'conj.',
    pronoun: 'pron.', 'pron': 'pron.', 'pron.': 'pron.', 代名詞: 'pron.',
    aux: 'aux.', 'aux.': 'aux.', 助動詞: 'aux.',
  };

  function cleanMd(s) {
    return String(s || '')
      .replace(/^\s*>\s*/g, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/^\*+|\*+$/g, '')
      .trim();
  }

  function normPos(raw) {
    const s = cleanMd(raw).replace(/^[\(\[（【]+|[\)\]）】]+$/g, '').trim();
    if (!s) return '';
    const low = s.toLowerCase();
    if (POS_MAP[low]) return POS_MAP[low];
    if (POS_MAP[s]) return POS_MAP[s];
    return s.length <= 12 ? s : '';
  }

  function looksLikePos(raw) {
    const s = cleanMd(raw).replace(/^[\(\[（【]+|[\)\]）】]+$/g, '').trim();
    if (!s) return false;
    return !!(POS_MAP[s.toLowerCase()] || POS_MAP[s]);
  }

  function detectLang(word, reading, example) {
    const txt = `${word || ''} ${reading || ''} ${example || ''}`;
    if (/[\u3040-\u30FF]/.test(txt)) return 'ja';
    return 'en';
  }

  function isKanaOnly(s) {
    return /^[\u3040-\u30FFー・\s]+$/.test(String(s || '').trim());
  }

  function isPhonetic(s) {
    const t = String(s || '').trim();
    return /^\/[^/]+\/$/.test(t) || /^\[[^\]]+\]$/.test(t);
  }

  function stripQuotes(s) {
    return String(s || '').trim().replace(/^[「『"“'‘]+|[」』"”'’]+$/g, '').trim();
  }

  // 解析單字欄（可能夾帶詞性、音標、日文假名）
  function parseTermPart(rawTerm) {
    let text = cleanMd(rawTerm)
      .replace(/^\s*(?:\d+[\.\)）、]|[①-⑳]|[-*•・▪▸▶🔹🔸✨✅🔥]+)\s*/, '')
      .trim();
    let pos = '';
    let reading = '';
    let phonetic = '';

    // 1. 抽出 /.../ 音標
    const phMatch = text.match(/\/([^/]{1,40})\//);
    if (phMatch) {
      phonetic = `/${phMatch[1].trim()}/`;
      text = text.replace(phMatch[0], ' ').trim();
    }

    // 2. 抽出括號內的詞性、假名或音標
    text = text.replace(/[\(\[（【]([^)\]）】]{1,40})[\)\]）】]/g, (full, inner) => {
      const val = inner.trim();
      if (!pos && looksLikePos(val)) {
        pos = normPos(val);
        return ' ';
      }
      if (!reading && isKanaOnly(val)) {
        reading = val;
        return ' ';
      }
      if (!phonetic && /^\/.*\/$|ˈ|ˌ|ə|ɪ|æ|ʃ|θ|ŋ/.test(val)) {
        phonetic = val.startsWith('/') ? val : `/${val}/`;
        return ' ';
      }
      return full;
    }).trim();

    // 3. 尾端裸詞性（如 "desire n." 或 "take off phr. v."）
    const tailPos = text.match(/\s+(phr\.\s*v\.|n\.|v\.|vt\.|vi\.|adj\.|adv\.|prep\.|conj\.|phr\.)$/i);
    if (!pos && tailPos) {
      pos = normPos(tailPos[1]);
      text = text.slice(0, tailPos.index).trim();
    }

    const word = text.replace(/\s{2,}/g, ' ').trim();
    return { word, pos, reading, phonetic };
  }

  // 解析中文意思欄（可能附帶「（原句：...）」或「例句：...」）
  function parseMeaningPart(rawMeaning) {
    let text = cleanMd(rawMeaning);
    let example_en = '';
    let example_zh = '';
    let pos = '';

    // 開頭可能帶詞性，例如 "(n.) 渴望" 或 "v. 放棄"
    const leadPos = text.match(/^[\(\[（【]?(phr\.\s*v\.|n\.|v\.|vt\.|vi\.|adj\.|adv\.|prep\.|conj\.|phr\.|名詞|動詞|形容詞|副詞|片語)[\)\]）】]?\s*/i);
    if (leadPos && looksLikePos(leadPos[1])) {
      pos = normPos(leadPos[1]);
      text = text.slice(leadPos[0].length).trim();
    }

    // 抽出括號內例句：（原句：...） / （例句：...）
    const parenEx = text.match(/[（\(]\s*(?:原句|例句|例|e\.g\.|ex\.?)[:：]?\s*([^）\)]+)[）\)]\s*$/i);
    if (parenEx) {
      example_en = stripQuotes(parenEx[1]);
      text = text.slice(0, parenEx.index).trim();
    }

    // 抽出內嵌「例句：...」
    const inlineEx = text.match(/(?:[｜|;；]\s*)?(?:原句|例句|造句|e\.g\.)[:：]\s*(.+)$/i);
    if (!example_en && inlineEx) {
      const exBody = inlineEx[1].trim();
      text = text.slice(0, inlineEx.index).trim();
      const exSplit = exBody.match(/^(.+?)\s*[（\(]([^）\)]*[\u4E00-\u9FFF][^）\)]*)[）\)]\s*$/);
      if (exSplit) {
        example_en = stripQuotes(exSplit[1]);
        example_zh = exSplit[2].trim();
      } else {
        example_en = stripQuotes(exBody);
      }
    }

    return { zh: text, pos, example_en, example_zh };
  }

  function finalizeCard(c) {
    const word = cleanMd(c.word).replace(/^["'「『]+|["'」』]+$/g, '').trim();
    if (!word) return null;
    // 過濾掉表頭或無意義分隔線
    if (/^(單字|詞彙|詞語|word|term|vocabulary|---+|===+)$/i.test(word)) return null;
    const reading = cleanMd(c.reading || '');
    const phonetic = cleanMd(c.phonetic || '');
    const example_en = stripQuotes(cleanMd(c.example_en || ''));
    const example_zh = stripQuotes(cleanMd(c.example_zh || ''));
    const lang = c.lang === 'ja' || c.lang === 'en' ? c.lang : detectLang(word, reading, example_en);
    return {
      word,
      lang,
      pos: normPos(c.pos || ''),
      reading: lang === 'ja' ? reading : (reading && !phonetic ? '' : reading),
      phonetic: phonetic || (lang === 'en' && reading ? reading : ''),
      zh: cleanMd(c.zh || ''),
      example_en,
      example_zh,
      explain_zh: cleanMd(c.explain_zh || ''),
    };
  }

  // 格式 1：JSON 陣列
  function tryParseJson(raw) {
    const m = raw.match(/\[[\s\S]*\]/);
    if (!m) return null;
    try {
      const arr = JSON.parse(m[0]);
      if (!Array.isArray(arr) || !arr.length || typeof arr[0] !== 'object') return null;
      const out = [];
      for (const x of arr) {
        const card = finalizeCard({
          word: x.word || x.term || x.en || x.ja || '',
          lang: x.lang,
          pos: x.pos || x.partOfSpeech || '',
          reading: x.reading || x.kana || x.furigana || '',
          phonetic: x.phonetic || x.ipa || '',
          zh: x.zh || x.meaning || x.def || x.definition || x.translation || '',
          example_en: x.example_en || x.example || x.sentence || '',
          example_zh: x.example_zh || x.exampleZh || x.sentence_zh || '',
          explain_zh: x.explain_zh || x.explain || x.note || '',
        });
        if (card) out.push(card);
      }
      return out.length ? out : null;
    } catch (e) {
      return null;
    }
  }

  // 格式 2：Markdown 表格
  function tryParseMarkdownTable(lines) {
    const tableLines = lines.filter((l) => /^\s*\|.*\|\s*$/.test(l) || (l.split('|').length >= 3 && !/^\s*https?:\/\//.test(l)));
    if (tableLines.length < 2) return null;

    const rows = tableLines.map((l) => {
      const trimmed = l.trim().replace(/^\|/, '').replace(/\|$/, '');
      return trimmed.split('|').map((c) => cleanMd(c));
    });

    // 找出分隔線列 | --- | --- |
    const sepIdx = rows.findIndex((r) => r.every((c) => /^:?-{2,}:?$/.test(c) || c === ''));
    let header = null;
    let dataRows = rows;
    if (sepIdx >= 0) {
      if (sepIdx > 0) header = rows[sepIdx - 1];
      dataRows = rows.slice(sepIdx + 1);
    } else if (rows[0].some((c) => /^(單字|詞彙|詞語|word|term|中文|意思|翻譯|meaning)$/i.test(c))) {
      header = rows[0];
      dataRows = rows.slice(1);
    }

    const colIdx = { word: -1, pos: -1, reading: -1, zh: -1, example_en: -1, example_zh: -1, explain_zh: -1 };
    if (header) {
      header.forEach((h, i) => {
        const s = h.toLowerCase();
        if (colIdx.word < 0 && /(單字|詞彙|詞語|片語|word|term|vocab|日文|英文)/.test(s) && !/(例句|句子|翻譯|中文)/.test(s)) colIdx.word = i;
        else if (colIdx.pos < 0 && /(詞性|pos|part)/.test(s)) colIdx.pos = i;
        else if (colIdx.reading < 0 && /(讀音|假名|發音|音標|reading|kana|ipa|phonetic)/.test(s)) colIdx.reading = i;
        else if (colIdx.example_zh < 0 && /(例句翻譯|例句中文|句譯|中譯|example.*zh|translation.*sent)/.test(s)) colIdx.example_zh = i;
        else if (colIdx.example_en < 0 && /(例句|原句|造句|句子|example|sentence)/.test(s)) colIdx.example_en = i;
        else if (colIdx.zh < 0 && /(中文|意思|解釋|翻譯|詞義|meaning|def)/.test(s)) colIdx.zh = i;
        else if (colIdx.explain_zh < 0 && /(補充|備註|用法|筆記|搭配|note|tip)/.test(s)) colIdx.explain_zh = i;
      });
    }

    const out = [];
    for (const r of dataRows) {
      if (!r.length || r.every((c) => !c || /^:?-{2,}:?$/.test(c))) continue;
      let raw = {};
      if (colIdx.word >= 0) {
        const t = parseTermPart(r[colIdx.word] || '');
        const m = parseMeaningPart(colIdx.zh >= 0 ? (r[colIdx.zh] || '') : '');
        const rawRead = colIdx.reading >= 0 ? (r[colIdx.reading] || '') : '';
        raw = {
          word: t.word,
          pos: (colIdx.pos >= 0 ? r[colIdx.pos] : '') || t.pos || m.pos,
          reading: isKanaOnly(rawRead) ? rawRead : t.reading,
          phonetic: isKanaOnly(rawRead) ? t.phonetic : (rawRead || t.phonetic),
          zh: m.zh,
          example_en: (colIdx.example_en >= 0 ? r[colIdx.example_en] : '') || m.example_en,
          example_zh: (colIdx.example_zh >= 0 ? r[colIdx.example_zh] : '') || m.example_zh,
          explain_zh: colIdx.explain_zh >= 0 ? r[colIdx.explain_zh] : '',
        };
      } else {
        // 沒有表頭時依欄位數智慧推斷
        const t = parseTermPart(r[0] || '');
        if (r.length === 2) {
          const m = parseMeaningPart(r[1]);
          raw = { ...t, pos: t.pos || m.pos, zh: m.zh, example_en: m.example_en, example_zh: m.example_zh };
        } else if (r.length === 3) {
          if (looksLikePos(r[1])) {
            const m = parseMeaningPart(r[2]);
            raw = { ...t, pos: r[1], zh: m.zh, example_en: m.example_en, example_zh: m.example_zh };
          } else if (isKanaOnly(r[1]) || isPhonetic(r[1])) {
            const m = parseMeaningPart(r[2]);
            raw = { ...t, reading: isKanaOnly(r[1]) ? r[1] : t.reading, phonetic: isPhonetic(r[1]) ? r[1] : t.phonetic, zh: m.zh, example_en: m.example_en, example_zh: m.example_zh };
          } else {
            const m = parseMeaningPart(r[1]);
            raw = { ...t, pos: t.pos || m.pos, zh: m.zh, example_en: r[2] };
          }
        } else if (r.length === 4) {
          const m = parseMeaningPart(r[2]);
          raw = { ...t, pos: looksLikePos(r[1]) ? r[1] : t.pos, zh: looksLikePos(r[1]) ? m.zh : r[1], example_en: looksLikePos(r[1]) ? r[3] : r[2], example_zh: looksLikePos(r[1]) ? '' : r[3] };
        } else {
          raw = { ...t, pos: r[1], zh: r[2], example_en: r[3], example_zh: r[4] || '' };
        }
      }
      const card = finalizeCard(raw);
      if (card) out.push(card);
    }
    return out.length ? out : null;
  }

  // 格式 3 & 4：逐行解析（支援多行詳解區塊、Gemini 條列、Quizlet Tab / 冒號 / 破折號）
  function parseLinesAndBlocks(lines) {
    const out = [];
    let cur = null;

    const pushCur = () => {
      if (!cur) return;
      const card = finalizeCard(cur);
      if (card) out.push(card);
      cur = null;
    };

    const SUBFIELD_RE = /^\s*(?:[-*•・▪▸]\s*)?(中文意思|中文|意思|解釋|詞義|字義|含義|含意|翻譯|中譯|詞性|讀音|假名|平假名|音標|發音|例句翻譯|例句中譯|例句中文|句譯|例句|原句|造句|實用例句|句子|補充|用法|常見搭配|搭配|筆記|備註|Meaning|Definition|POS|Example|Translation|Note)\s*[:：]\s*(.+)$/i;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        // 空行若當前卡已有意思就切斷，方便多行區塊分隔
        if (cur && (cur.zh || cur.example_en)) pushCur();
        continue;
      }
      if (/^[-=*_]{3,}$/.test(line)) { pushCur(); continue; }
      if (/^#{1,6}\s+/.test(line) && !/[:：—–\-\t]/.test(line)) { pushCur(); continue; }

      // 1. 檢查是不是子欄位（附掛到目前這張卡）
      const sub = line.match(SUBFIELD_RE);
      if (sub && cur) {
        const key = sub[1].toLowerCase();
        const val = cleanMd(sub[2]);
        if (/^(詞性|pos)$/.test(key)) cur.pos = normPos(val);
        else if (/^(讀音|假名|平假名|音標|發音)$/.test(key)) {
          if (isKanaOnly(val)) cur.reading = val;
          else cur.phonetic = val;
        } else if (/^(例句翻譯|例句中譯|例句中文|句譯)$/.test(key)) cur.example_zh = stripQuotes(val);
        else if (/^(例句|原句|造句|實用例句|句子|example)$/.test(key)) {
          const exSplit = val.match(/^(.+?)\s*[（\(]([^）\)]*[\u4E00-\u9FFF][^）\)]*)[）\)]\s*$/);
          if (exSplit) { cur.example_en = stripQuotes(exSplit[1]); cur.example_zh = exSplit[2].trim(); }
          else cur.example_en = stripQuotes(val);
        } else if (/^(翻譯|中譯|translation)$/.test(key)) {
          if (cur.example_en && !cur.example_zh) cur.example_zh = stripQuotes(val);
          else if (!cur.zh) cur.zh = val;
          else cur.example_zh = stripQuotes(val);
        } else if (/^(中文意思|中文|意思|解釋|詞義|字義|含義|含意|meaning|definition)$/.test(key)) {
          cur.zh = cur.zh ? `${cur.zh}；${val}` : val;
        } else if (/^(補充|用法|常見搭配|搭配|筆記|備註|note)$/.test(key)) {
          cur.explain_zh = cur.explain_zh ? `${cur.explain_zh}；${val}` : val;
        }
        continue;
      }

      // 2. Quizlet Tab 分隔（word \t zh \t example \t example_zh）
      if (line.includes('\t')) {
        pushCur();
        const parts = line.split('\t').map((p) => cleanMd(p)).filter((p, idx) => idx < 2 || p !== '');
        if (parts.length >= 2) {
          const t = parseTermPart(parts[0]);
          const m = parseMeaningPart(parts[1]);
          cur = {
            ...t,
            pos: t.pos || m.pos,
            zh: m.zh,
            example_en: parts[2] || m.example_en,
            example_zh: parts[3] || m.example_zh,
          };
          pushCur();
        }
        continue;
      }

      // 3. 嘗試偵測「單字 [分隔符] 中文意思」單行格式
      const cleaned = line.replace(/^\s*(?:\d+[\.\)）、]|[①-⑳]|[-*•・▪▸▶🔹🔸✨✅🔥]+)\s*/, '').trim();
      // 忽略 AI 開場白或結尾廢話（整行純中文且沒有外文字母/假名）
      const hasForeign = /[A-Za-z\u3040-\u30FF]/.test(cleaned);
      if (!hasForeign) {
        // 若正在累積某張卡，且剛有例句但還沒例句翻譯，純中文行很可能是例句中譯
        if (cur && cur.example_en && !cur.example_zh && !/[？?]$/.test(cleaned) && cleaned.length <= 60) {
          cur.example_zh = stripQuotes(cleaned);
        }
        continue;
      }

      // 分隔符優先順序： — / – /  -  / ： / :  / ＝ /  =  / → / ->
      const delimRe = /\s+(?:—|–|-|=|→|->)\s+|(?:\s*[：—–＝]\s*)|(?::\s+)/;
      const dm = cleaned.match(delimRe);
      if (dm && dm.index > 0) {
        const left = cleaned.slice(0, dm.index).trim();
        const right = cleaned.slice(dm.index + dm[0].length).trim();
        // 避免把純中文問句誤判（左側需含外文或漢字短詞，且不太長）
        if (left && right && left.length <= 60 && !/^(請|以下|這|我|你|好|希望|如果|可以)/.test(left)) {
          pushCur();
          const t = parseTermPart(left);
          const m = parseMeaningPart(right);
          cur = {
            ...t,
            pos: t.pos || m.pos,
            zh: m.zh,
            example_en: m.example_en,
            example_zh: m.example_zh,
          };
          continue;
        }
      }

      // 4. 多行區塊標題行（如 "1. **desire** (n.) /dɪˈzaɪər/"，中文意思在下一行）
      const isNumberedOrBold = /^\s*(?:\d+[\.\)）、]|[①-⑳]|[-*•・]+\s*\*\*|\*\*)/.test(line);
      if (isNumberedOrBold && cleaned.length <= 65) {
        pushCur();
        const t = parseTermPart(cleaned);
        if (t.word) cur = { ...t, zh: '', example_en: '', example_zh: '' };
      }
    }

    pushCur();
    return out;
  }

  window.parsePastedVocab = function parsePastedVocab(rawText) {
    const text = String(rawText || '').replace(/\r\n/g, '\n').trim();
    if (!text) return [];

    // 1. 優先偵測 JSON
    const fromJson = tryParseJson(text);
    if (fromJson && fromJson.length) return fromJson;

    const lines = text.split('\n');

    // 2. 偵測 Markdown 表格
    const fromTable = tryParseMarkdownTable(lines);
    if (fromTable && fromTable.length) return fromTable;

    // 3. 條列、多行詳解、Quizlet Tab 格式
    return parseLinesAndBlocks(lines);
  };
})();
