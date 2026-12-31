// Quizlet 風格學習中心：首頁(未完成＋近期) → 資料夾 → 每日卡集/整份一起練 → 焦點卡片輪播 → 單字卡分類抽屜(瀏覽/基本滑卡/SRS滑卡) & 四選一測驗 ＋ 獨立文法資料夾系統
const APP_VERSION = 'v26';
const STORAGE_KEY = 'studyHubLocalV1';
const SESSION_MAP_KEY = 'studyHubSwipeSessionsV3';
const NAV_STATE_KEY = 'studyHubLastNavV1';
const CLOUD_CFG_KEY = 'studyHubCloudCfgV1';
const BLOCK_CLEARED_KEY = 'studyHubBlockClearedV1';
const GRAM_MISTAKES_KEY = 'studyHubGramMistakesV1';
const GIST_FILENAME = 'study-hub-store.json';
const SRS_DAYS = [0, 1, 2, 4, 7, 15, 30, 60, 120];
const DAY = 24 * 60 * 60 * 1000;

const appEl = document.getElementById('app');
const syncBar = document.getElementById('syncBar');
const syncBtn = document.getElementById('syncBtn');
const cloudBtn = document.getElementById('cloudBtn');
const sheetMask = document.getElementById('modeSheetMask');
const sheetEl = document.getElementById('modeSheet');

function loadCloudCfg() {
  try { return JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || '{}') || {}; }
  catch (e) { return {}; }
}
function saveCloudCfg(cfg) {
  localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cfg || {}));
}

let state = loadLocal();
let langFilter = 'all';

// 路由狀態：{ tab: 'home'|'folders'|'grammar'|'stats', page: ... , params: ... }
let nav = { tab: 'home', page: 'home', params: {} };
let folderCat = 'all';
let grammarCat = 'all';
let coreCat = 'all'; // 'all' | 'verb' | 'prep' | 'ja-verb'
let folderSubTab = 'all'; // 'all' | 'wrong' | 'known'
let setSort = 'timeline'; // 'timeline' | 'newest'
let statsSearch = '';
let statsSubTab = 'all'; // 'all' | 'wrong' | 'known'

// 焦點輪播自動播放計時器（換頁自動清掉）
let carouselTimer = null;

// 練習狀態
let prac = {
  setId: '', title: '', mode: 'srs', // 'browse' | 'basic' | 'srs'
  onlyWrong: false, includeKnown: false,
  queue: [], idx: 0, flipped: false, okCount: 0, noCount: 0,
  missedKeys: [], clearedCount: 0,
};

// 選擇題狀態
let quiz = {
  setId: '', title: '', direction: 'toZh',
  onlyWrong: false, includeKnown: false,
  queue: [], idx: 0, opts: [], picked: null,
  missedKeys: [], clearedCount: 0,
};

// 文法測驗狀態
let gQuiz = {
  title: '', queue: [], idx: 0, picked: null,
};

function loadBlockCleared() {
  try { return JSON.parse(localStorage.getItem(BLOCK_CLEARED_KEY) || '{}') || {}; }
  catch (e) { return {}; }
}
function saveBlockCleared(obj) {
  localStorage.setItem(BLOCK_CLEARED_KEY, JSON.stringify(obj || {}));
}
function loadGramMistakes() {
  try { return JSON.parse(localStorage.getItem(GRAM_MISTAKES_KEY) || '[]') || []; }
  catch (e) { return []; }
}
function addGramMistake(item) {
  const list = loadGramMistakes();
  const key = (item.prompt || item.q || '') + '|' + (item.answer || '');
  if (!list.some((x) => ((x.prompt || x.q || '') + '|' + (x.answer || '')) === key)) {
    list.unshift({ ...item, savedAt: Date.now() });
    localStorage.setItem(GRAM_MISTAKES_KEY, JSON.stringify(list.slice(0, 60)));
  }
}
function removeGramMistake(idx) {
  const list = loadGramMistakes();
  list.splice(idx, 1);
  localStorage.setItem(GRAM_MISTAKES_KEY, JSON.stringify(list));
}

// 全站統一詞性色票對照（🟦名詞 🟥動詞 🟩形容詞 🟧副詞 ⬜功能詞）
function posClassOf(posStr) {
  const s = String(posStr || '').toLowerCase();
  if (!s) return '';
  if (/動|verb|\bv\.?$/.test(s)) return 'pos-v';
  if (/名|代名|noun|pron|\bn\.?$/.test(s)) return 'pos-n';
  if (/形容|adj/.test(s)) return 'pos-adj';
  if (/副|adv/.test(s)) return 'pos-adv';
  if (/介系|連接|助詞|冠詞|片語|功能|prep|conj|phrase/.test(s)) return 'pos-func';
  return '';
}

let toastEl = null, toastTimer = null;
function showToast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'app-toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// 🗣️ 主動輸出：讓使用者挑選單字並打包成情境對話演練指令
function copyRoleplayPrompt(selectedEntries, title) {
  if (!selectedEntries || !selectedEntries.length) return showToast('請先至少勾選 1 個單字喔！');
  const wordsText = selectedEntries.map(([, w], i) => `${i + 1}. ${w.word}${w.reading ? `（${w.reading}）` : ''} — ${w.zh}${w.example_en ? `（原句：${w.example_en}）` : ''}`).join('\n');
  const prompt = `請當我的親切外語口說家教！我最近在看「${title || '追劇與遊戲'}」時學了這 ${selectedEntries.length} 個單字：\n${wordsText}\n\n請幫我設計一個輕鬆的生活或遊戲情境角色扮演：\n1. 一次只問我一句話，引導我用上面其中 1 個單字造句回答。\n2. 我回答後，請用繁體中文指出哪裡可以更自然，並給我一句母語者會說的示範。\n3. 我們先從第 1 個字開始！`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(prompt).then(
      () => showToast(`✅ 已複製 ${selectedEntries.length} 字情境對話指令！貼給 Gemini／ChatGPT 就能開練`),
      () => promptFallbackCopy(prompt),
    );
  } else {
    promptFallbackCopy(prompt);
  }
}

function openRoleplayPicker(entries, title) {
  if (!entries || !entries.length) return showToast('目前沒有可以練習的單字喔！');
  const sorted = entries.slice().sort((a, b) => {
    const wa = isWrongWord(a[1]) ? 1 : 0, wb = isWrongWord(b[1]) ? 1 : 0;
    if (wb !== wa) return wb - wa;
    const lDiff = (b[1].srs?.lapses || 0) - (a[1].srs?.lapses || 0);
    if (lDiff !== 0) return lDiff;
    return (b[1].addedAt || 0) - (a[1].addedAt || 0);
  });
  const selected = new Set(sorted.slice(0, Math.min(5, sorted.length)).map(([k]) => k));
  const wrongKeys = sorted.filter(([, w]) => isWrongWord(w)).map(([k]) => k);
  let query = '';

  sheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
      <h2 style="margin:0">🗣️ 選擇要帶去練的單字</h2>
      <span class="muted" id="rpCount"></span>
    </div>
    <input type="search" class="search" id="rpSearch" style="margin-bottom:8px" placeholder="🔍 搜尋單字、中文或假名…">
    <div class="rp-tools">
      <button class="sm-btn" id="rpRand5">🎲 隨機 5 字</button>
      ${wrongKeys.length ? `<button class="sm-btn" id="rpWrongOnly">🔥 只勾常錯 (${wrongKeys.length})</button>` : ''}
      <button class="sm-btn" id="rpAll">全選</button>
      <button class="sm-btn" id="rpClear">全清</button>
    </div>
    <div class="rp-list" id="rpList"></div>
    <button class="sheet-start" id="rpCopyBtn"></button>`;

  const listEl = sheetEl.querySelector('#rpList');
  const cntEl = sheetEl.querySelector('#rpCount');
  const copyBtn = sheetEl.querySelector('#rpCopyBtn');

  function filtered() {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(([k, w]) => k.includes(q) || (w.word || '').toLowerCase().includes(q) || (w.zh || '').toLowerCase().includes(q) || (w.reading || '').toLowerCase().includes(q));
  }

  function renderList() {
    const items = filtered();
    cntEl.textContent = `已選 ${selected.size} / ${sorted.length} 個`;
    copyBtn.disabled = selected.size === 0;
    copyBtn.textContent = selected.size ? `📋 複製這 ${selected.size} 個字的情境對話指令` : '請先勾選至少 1 個單字';
    if (!items.length) {
      listEl.innerHTML = '<div class="muted" style="text-align:center;padding:24px 0">找不到符合的單字</div>';
      return;
    }
    listEl.innerHTML = items.map(([k, w]) => {
      const on = selected.has(k);
      const pCls = posClassOf(w.pos);
      return `<button type="button" class="rp-item ${on ? 'on' : ''}" data-rpk="${esc(k)}">
        <span class="rp-chk">${on ? '✓' : ''}</span>
        <div class="rp-body">
          <div class="rp-top">
            ${w.pos ? `<span class="pos-chip ${pCls}">${esc(w.pos)}</span>` : ''}
            <span class="rp-word">${esc(w.word)}</span>
            ${w.reading ? `<span class="rd" style="font-size:12px">${esc(w.reading)}</span>` : ''}
            ${isWrongWord(w) ? '<span class="wrong-tag">🔥 常錯</span>' : ''}
          </div>
          ${w.zh ? `<div class="rp-zh">${esc(w.zh)}</div>` : ''}
        </div>
      </button>`;
    }).join('');
    listEl.querySelectorAll('[data-rpk]').forEach((btn) => {
      btn.onclick = () => {
        const k = btn.dataset.rpk;
        if (selected.has(k)) selected.delete(k);
        else selected.add(k);
        renderList();
      };
    });
  }

  sheetEl.querySelector('#rpSearch').oninput = (e) => { query = e.target.value; renderList(); };
  sheetEl.querySelector('#rpRand5').onclick = () => {
    selected.clear();
    shuffle(filtered()).slice(0, 5).forEach(([k]) => selected.add(k));
    renderList();
  };
  const rw = sheetEl.querySelector('#rpWrongOnly');
  if (rw) {
    rw.onclick = () => {
      selected.clear();
      wrongKeys.slice(0, 10).forEach((k) => selected.add(k));
      renderList();
    };
  }
  sheetEl.querySelector('#rpAll').onclick = () => { filtered().forEach(([k]) => selected.add(k)); renderList(); };
  sheetEl.querySelector('#rpClear').onclick = () => { selected.clear(); renderList(); };
  copyBtn.onclick = () => {
    const picked = sorted.filter(([k]) => selected.has(k));
    if (!picked.length) return;
    closeModeSheet();
    copyRoleplayPrompt(picked, title);
  };

  renderList();
  sheetMask.classList.add('open');
}

function promptFallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast('✅ 已複製情境對話指令！貼給 AI 就能開練'); }
  catch (e) { alert('請手動複製：\n\n' + text); }
  ta.remove();
}

// ---------------- 基礎工具 ----------------
function loadLocal() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      words: raw.words || {},
      known: raw.known || {},
      deleted: raw.deleted || {},
      stats: raw.stats || {},
      grammars: raw.grammars || {},
      episodes: raw.episodes || {},
      lastSync: raw.lastSync || 0,
    };
  } catch (e) {
    return { words: {}, known: {}, deleted: {}, stats: {}, grammars: {}, episodes: {}, lastSync: 0 };
  }
}

function saveLocal() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function wordLang(w) {
  if (w && (w.lang === 'ja' || w.lang === 'en')) return w.lang;
  return /[\u3040-\u30FF]/.test(`${w?.word || ''} ${w?.reading || ''} ${w?.example_en || ''}`) ? 'ja' : 'en';
}

function folderNameOf(w) {
  return (w && w.episodeTitle && w.episodeTitle.trim()) ? w.episodeTitle.trim() : '未分類單字';
}

function folderTypeOf(w) {
  return w && w.origin === 'game' ? 'game' : 'video';
}

function dateKeyOf(ts) {
  return new Date(ts || Date.now()).toLocaleDateString('sv');
}

function prettyDay(dayKey) {
  const today = dateKeyOf(Date.now());
  const yest = dateKeyOf(Date.now() - DAY);
  const parts = dayKey.split('-');
  const md = parts.length === 3 ? `${Number(parts[1])}/${Number(parts[2])}` : dayKey;
  if (dayKey === today) return `${md}（今天）`;
  if (dayKey === yest) return `${md}（昨天）`;
  return md;
}

function fmtTime(t) {
  if (t == null || isNaN(t)) return '';
  t = Math.max(0, Math.floor(t));
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  const mm = String(m).padStart(h ? 2 : 1, '0'), ss = String(s).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function sceneUrl(episodeId, url, t) {
  const sec = Math.max(0, Math.floor((t != null ? Number(t) : 0) - 2));
  if (episodeId) {
    const [site, vid] = String(episodeId).split(':');
    if (site === 'yt' && vid) return `https://www.youtube.com/watch?v=${vid}&t=${sec}s`;
    if (site === 'nf' && vid) return `https://www.netflix.com/watch/${vid}?t=${sec}`;
  }
  if (url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes('youtube.com') && t != null) u.searchParams.set('t', sec + 's');
      else if (u.hostname.includes('netflix.com') && t != null) u.searchParams.set('t', String(sec));
      return u.toString();
    } catch (e) { return url; }
  }
  return '';
}

function saveNavState() {
  try {
    sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify({
      nav,
      pracSetId: nav.page === 'wordPractice' ? prac.setId : null,
      scrollTop: appEl ? appEl.scrollTop : 0,
    }));
  } catch (e) { /* ignore */ }
}

function jumpToScene(link) {
  if (!link) return;
  saveNavState();
  // 開新分頁（或喚起 YouTube / Netflix App），原本的複習頁面保留在原分頁不動
  window.open(link, '_blank', 'noopener');
}

function isWrongWord(w) {
  const srs = w?.srs;
  if (!srs) return false;
  if (typeof srs.wrong === 'boolean') return srs.wrong;
  return (srs.lapses || 0) >= 1;
}

function knownWordObj(key, val) {
  if (val && typeof val === 'object') return { ...val, word: val.word || key, _isKnown: true };
  return { word: key, zh: '（先前標記為我會了）', lang: /[\u3040-\u30FF]/.test(key) ? 'ja' : 'en', knownAt: Number(val) || 0, _isKnown: true };
}

let ttsVoices = [];
let ttsAudio = null;
let ttsUtter = null;
if (window.speechSynthesis) {
  const loadV = () => { ttsVoices = speechSynthesis.getVoices() || []; };
  loadV();
  speechSynthesis.onvoiceschanged = loadV;
}

function playTtsAudio(text, lang) {
  // 只有在有本機伺服器（localhost / 穿透）時才有 /api/tts，GitHub Pages 純靜態版交給內建語音
  if (/github\.io$/i.test(location.hostname)) return;
  try {
    if (ttsAudio) { ttsAudio.pause(); ttsAudio = null; }
    const l = lang === 'ja' ? 'ja' : 'en';
    ttsAudio = new Audio(`./api/tts?lang=${l}&text=${encodeURIComponent(text.slice(0, 200))}`);
    ttsAudio.play().catch(() => {});
  } catch (e) { /* ignore */ }
}

function speak(text, lang) {
  const clean = String(text || '').trim();
  if (!clean) return;
  const isJa = lang === 'ja' || /[\u3040-\u30FF]/.test(clean);
  const targetLang = isJa ? 'ja-JP' : 'en-US';
  if (ttsAudio) { try { ttsAudio.pause(); } catch (e) {} ttsAudio = null; }

  if (!window.speechSynthesis) return playTtsAudio(clean, isJa ? 'ja' : 'en');

  const voices = ttsVoices.length ? ttsVoices : (speechSynthesis.getVoices() || []);
  const prefix = isJa ? 'ja' : 'en';
  const voice =
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix) && /google|natural|aria|jenny|nanami|keita|samantha|kyoko/i.test(v.name)) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));

  // 如果裝置完全沒裝這個語言的語音包，直接改用伺服器音檔發音
  if (voices.length > 0 && !voice) {
    return playTtsAudio(clean, isJa ? 'ja' : 'en');
  }

  const run = () => {
    try {
      if (speechSynthesis.paused) speechSynthesis.resume();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = targetLang;
      u.rate = isJa ? 0.92 : 0.9;
      if (voice) u.voice = voice;
      let started = false;
      const fallbackTimer = setTimeout(() => {
        if (!started) playTtsAudio(clean, isJa ? 'ja' : 'en');
      }, 650);
      u.onstart = () => { started = true; clearTimeout(fallbackTimer); };
      u.onerror = () => { clearTimeout(fallbackTimer); if (!started) playTtsAudio(clean, isJa ? 'ja' : 'en'); };
      ttsUtter = u; // 避免被 Chrome 垃圾回收導致沒聲音
      speechSynthesis.speak(u);
    } catch (e) {
      playTtsAudio(clean, isJa ? 'ja' : 'en');
    }
  };

  // 修正 Chrome 同步 cancel() + speak() 會把新語音吃掉的 Bug
  if (speechSynthesis.speaking || speechSynthesis.pending) {
    speechSynthesis.cancel();
    setTimeout(run, 60);
  } else {
    run();
  }
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function streak(stats) {
  let n = 0;
  const d = new Date();
  if (!stats[dateKeyOf(d)]) d.setDate(d.getDate() - 1);
  while (stats[dateKeyOf(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function stopCarouselTimer() {
  if (carouselTimer) { clearInterval(carouselTimer); carouselTimer = null; }
}

// ---------------- 分段控制器（0.45s 回彈滑塊）----------------
function updateSegThumb(segEl, instant = false) {
  if (!segEl) return;
  const thumb = segEl.querySelector('.seg-thumb');
  const active = segEl.querySelector('button.on');
  if (!thumb || !active) return;
  if (instant) thumb.style.transition = 'none';
  thumb.style.setProperty('--x', active.offsetLeft + 'px');
  thumb.style.setProperty('--w', active.offsetWidth + 'px');
  if (instant) {
    thumb.getBoundingClientRect();
    thumb.style.transition = '';
  }
}

function bindSeg(segEl, currentVal, onChange) {
  if (!segEl) return;
  segEl.querySelectorAll('button').forEach((btn) => {
    btn.classList.toggle('on', btn.dataset.val === currentVal);
    btn.onclick = () => {
      if (btn.dataset.val === currentVal) return;
      currentVal = btn.dataset.val;
      segEl.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
      updateSegThumb(segEl, false);
      onChange(currentVal);
    };
  });
  requestAnimationFrame(() => updateSegThumb(segEl, true));
}

// ---------------- 持久化進度（每個卡集獨立記住）----------------
function readSessions() {
  try { return JSON.parse(localStorage.getItem(SESSION_MAP_KEY) || '{}') || {}; }
  catch (e) { return {}; }
}
function writeSessions(map) {
  try { localStorage.setItem(SESSION_MAP_KEY, JSON.stringify(map)); } catch (e) { /* ignore */ }
}
function savePracticeSession() {
  const map = readSessions();
  if (!prac.setId || !prac.queue.length || prac.idx >= prac.queue.length) {
    delete map[prac.setId];
  } else {
    map[prac.setId] = {
      setId: prac.setId,
      title: prac.title,
      mode: prac.mode,
      onlyWrong: prac.onlyWrong,
      includeKnown: prac.includeKnown,
      keys: prac.queue.map((x) => x.key),
      idx: prac.idx,
      okCount: prac.okCount,
      noCount: prac.noCount,
      missedKeys: prac.missedKeys || [],
      clearedCount: prac.clearedCount || 0,
      savedAt: Date.now(),
    };
  }
  writeSessions(map);
}
function deletePracticeSession(setId) {
  const map = readSessions();
  delete map[setId];
  writeSessions(map);
}

// ---------------- 雙向合併邏輯（雲端 Gist 同步用）----------------
function knownTs(val) {
  if (!val) return 0;
  if (typeof val === 'object') return val.knownAt || val.updatedAt || 1;
  return Number(val) || 0;
}

function mergeExampleLists(a, b) {
  const out = [], seen = new Set();
  for (const item of [...(a || []), ...(b || [])]) {
    if (!item || !item.text) continue;
    const k = normSent(item.text);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out.slice(0, 12);
}

function mergeEpisodesMap(localEps, remoteEps) {
  const out = { ...(remoteEps || {}) };
  for (const [id, ep] of Object.entries(localEps || {})) {
    if (!ep || !Array.isArray(ep.lines) || !ep.lines.length) continue;
    const cur = out[id];
    if (!cur) {
      out[id] = ep;
    } else {
      const byKey = new Map();
      for (const l of [...(cur.lines || []), ...ep.lines]) {
        if (!l || !l.text) continue;
        const k = normSent(l.text);
        if (!k) continue;
        const prev = byKey.get(k);
        if (!prev) byKey.set(k, { t: l.t != null ? l.t : null, text: l.text, zh: l.zh || '' });
        else if (!prev.zh && l.zh) prev.zh = l.zh;
      }
      out[id] = {
        ...cur,
        ...ep,
        title: ep.title || cur.title || id,
        url: ep.url || cur.url || '',
        lang: ep.lang || cur.lang || 'en',
        updatedAt: Math.max(cur.updatedAt || 0, ep.updatedAt || 0) || Date.now(),
        lines: [...byKey.values()].sort((a, b) => (a.t ?? Infinity) - (b.t ?? Infinity)).slice(0, 450),
      };
    }
  }
  return out;
}

function mergeTwoStores(localSt, remoteSt) {
  const base = {
    words: { ...(remoteSt.words || {}) },
    known: { ...(remoteSt.known || {}) },
    deleted: { ...(remoteSt.deleted || {}) },
    stats: { ...(remoteSt.stats || {}) },
    grammars: { ...(remoteSt.grammars || {}) },
    episodes: mergeEpisodesMap(localSt.episodes, remoteSt.episodes),
  };
  for (const [k, ts] of Object.entries(localSt.deleted || {})) {
    if (!base.deleted[k] || ts > base.deleted[k]) base.deleted[k] = ts;
  }
  for (const [k, val] of Object.entries(localSt.known || {})) {
    const cur = base.known[k];
    if (!cur || (typeof val === 'object' && typeof cur !== 'object') || knownTs(val) > knownTs(cur)) base.known[k] = val;
  }
  for (const [rawKey, w] of Object.entries(localSt.words || {})) {
    if (!w || !w.word) continue;
    const k = rawKey.toLowerCase();
    const wUp = w.updatedAt || w.addedAt || 0;
    if ((base.deleted[k] || 0) > wUp || knownTs(base.known[k]) >= wUp) continue;
    const cur = base.words[k];
    if (!cur) {
      base.words[k] = { ...w, updatedAt: wUp || Date.now() };
    } else {
      const cRev = cur.srs?.reviews || 0, iRev = w.srs?.reviews || 0;
      const cUp = cur.updatedAt || cur.addedAt || 0;
      const preferLocal = iRev > cRev || (iRev === cRev && wUp > cUp);
      const ex = mergeExampleLists(cur.examples, w.examples);
      base.words[k] = preferLocal
        ? { ...cur, ...w, examples: ex, updatedAt: Math.max(cUp, wUp) }
        : { ...w, ...cur, examples: ex, updatedAt: Math.max(cUp, wUp) };
    }
  }
  for (const k of Object.keys(base.words)) {
    const wUp = base.words[k].updatedAt || base.words[k].addedAt || 0;
    if ((base.deleted[k] || 0) > wUp || knownTs(base.known[k]) >= wUp) delete base.words[k];
  }
  for (const k of Object.keys(base.known)) {
    if (base.words[k] && (base.words[k].updatedAt || 0) > knownTs(base.known[k])) delete base.known[k];
  }
  for (const [day, st] of Object.entries(localSt.stats || {})) {
    const cur = base.stats[day] || { reviews: 0, newWords: 0 };
    base.stats[day] = { reviews: Math.max(cur.reviews || 0, st.reviews || 0), newWords: Math.max(cur.newWords || 0, st.newWords || 0) };
  }
  for (const [k, g] of Object.entries(localSt.grammars || {})) {
    if (!g || !g.title) continue;
    const cur = base.grammars[k];
    base.grammars[k] = cur ? { ...cur, ...g, examples: mergeExampleLists(cur.examples, g.examples) } : g;
  }
  base.updatedAt = Date.now();
  return base;
}

async function syncViaGist(token) {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };
  let cfg = loadCloudCfg();
  let gistId = cfg.gistId || '';

  // 自動尋找已存在的私人同步 Gist
  if (!gistId) {
    const listRes = await fetch('https://api.github.com/gists?per_page=30', { headers });
    if (!listRes.ok) throw new Error('GitHub Token 無效或權限不足（請確認勾選 gist）');
    const gists = await listRes.json();
    const found = gists.find((g) => g.files && g.files[GIST_FILENAME]);
    if (found) {
      gistId = found.id;
      cfg.gistId = gistId;
      saveCloudCfg(cfg);
    }
  }

  let remote = { words: {}, known: {}, deleted: {}, stats: {}, grammars: {} };
  if (gistId) {
    const gRes = await fetch(`https://api.github.com/gists/${gistId}`, { headers });
    if (gRes.ok) {
      const gJson = await gRes.json();
      const file = gJson.files && gJson.files[GIST_FILENAME];
      if (file) {
        const rawText = file.truncated && file.raw_url ? await fetch(file.raw_url).then((r) => r.text()) : (file.content || '{}');
        try { remote = JSON.parse(rawText); } catch (e) { /* ignore */ }
      }
    } else if (gRes.status === 404) {
      gistId = '';
      cfg.gistId = '';
      saveCloudCfg(cfg);
    } else {
      throw new Error('讀取雲端存檔失敗：HTTP ' + gRes.status);
    }
  }

  const merged = mergeTwoStores(state, remote);
  const payload = {
    description: 'English & Japanese Study Hub Sync Store (Private)',
    public: false,
    files: { [GIST_FILENAME]: { content: JSON.stringify(merged) } },
  };
  const saveRes = await fetch(gistId ? `https://api.github.com/gists/${gistId}` : 'https://api.github.com/gists', {
    method: gistId ? 'PATCH' : 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  if (!saveRes.ok) throw new Error('寫入雲端存檔失敗：HTTP ' + saveRes.status);
  const saved = await saveRes.json();
  if (!gistId && saved.id) {
    cfg.gistId = saved.id;
    saveCloudCfg(cfg);
  }
  return merged;
}

function openCloudSheet() {
  const cfg = loadCloudCfg();
  sheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <h2>☁️ 雲端永久同步設定</h2>
    <div class="muted" style="line-height:1.6;margin-bottom:12px">
      貼上你的 GitHub 私人 Token（只需勾選 <b>gist</b> 權限），手機、電腦外掛、遊戲工具就會透過你的私人 GitHub Gist 隨時雙向同步，<b>電腦關機也能 4G 同步！</b><br>
      <a href="https://github.com/settings/tokens/new?scopes=gist&description=StudyHubSync" target="_blank" style="color:#60a5fa">👉 點這裡一鍵建立只需 gist 權限的 Token</a>
    </div>
    <input type="password" id="cloudTokenInput" class="search" placeholder="貼上 ghp_... 開頭的 GitHub Token" value="${esc(cfg.token || '')}">
    <div style="display:flex;gap:8px;margin-top:8px">
      <button class="sheet-start" id="cloudSaveBtn" style="flex:1">💾 儲存並立即同步</button>
      ${cfg.token ? '<button class="back-btn" id="cloudClearBtn" style="border-radius:999px;padding:0 16px">清除</button>' : ''}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px solid #263047">
      <span class="muted" style="font-size:12px">目前版本：<b>${APP_VERSION}</b></span>
      <button type="button" class="sm-btn" id="forceAppUpdate" style="color:#93c5fd;border-color:#2f4370">🔄 強制清除快取並更新到最新版</button>
    </div>
    <div class="muted" style="margin-top:8px;font-size:12px">🔒 Token 只存在這支手機／瀏覽器裡，不會上傳給任何人。</div>`;
  sheetEl.querySelector('#cloudSaveBtn').onclick = () => {
    const tok = sheetEl.querySelector('#cloudTokenInput').value.trim();
    saveCloudCfg({ token: tok, gistId: tok === cfg.token ? (cfg.gistId || '') : '' });
    closeModeSheet();
    syncWithHub(false);
  };
  const clr = sheetEl.querySelector('#cloudClearBtn');
  if (clr) clr.onclick = () => { saveCloudCfg({}); closeModeSheet(); syncWithHub(false); };
  const fu = sheetEl.querySelector('#forceAppUpdate');
  if (fu) {
    fu.onclick = async () => {
      fu.textContent = '更新中…';
      try {
        if ('caches' in window) {
          const ks = await caches.keys();
          await Promise.all(ks.map((k) => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        }
      } catch (e) { /* ignore */ }
      location.replace(`${location.origin}${location.pathname}?u=${Date.now()}`);
    };
  }
  sheetMask.classList.add('open');
}

// ---------------- 同步與 SRS ----------------
async function syncWithHub(silent = false) {
  syncBtn.classList.add('spin');
  const cloud = loadCloudCfg();
  const useCloud = !!(cloud.token && cloud.token.trim());
  if (!silent) { syncBar.className = 'sync-bar'; syncBar.textContent = useCloud ? '☁️ 正在與 GitHub 雲端同步…' : '🔄 正在與電腦同步…'; }
  try {
    let data;
    if (useCloud) {
      data = await syncViaGist(cloud.token.trim());
    } else {
      if (/github\.io$/i.test(location.hostname)) {
        syncBar.className = 'sync-bar off';
        syncBar.textContent = '☁️ 尚未設定雲端 Token（點右上角 ☁️ 設定，即可跨裝置同步）';
        return;
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch('./api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          words: state.words, known: state.known, deleted: state.deleted,
          stats: state.stats, grammars: state.grammars || {}, episodes: state.episodes || {},
        }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || '同步失敗');
      data = json.data;
    }
    state.words = data.words || {};
    state.known = data.known || {};
    state.deleted = data.deleted || {};
    state.stats = data.stats || {};
    state.grammars = data.grammars || {};
    state.episodes = data.episodes || {};
    state.lastSync = Date.now();
    saveLocal();
    syncBar.className = 'sync-bar ok';
    syncBar.textContent = `${useCloud ? '☁️ 雲端已同步' : '✅ 已同步'}（${Object.keys(state.words).length} 字 · ${APP_VERSION} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}）`;
    if (nav.page !== 'wordPractice' && nav.page !== 'wordQuiz' && nav.page !== 'grammarQuiz' && nav.page !== 'importWords' && nav.page !== 'passageQuiz') render();
  } catch (e) {
    syncBar.className = 'sync-bar off';
    const last = state.lastSync ? `上次同步 ${new Date(state.lastSync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : '尚未同步';
    syncBar.textContent = useCloud ? `⚠️ 雲端同步失敗：${e.message}` : `📴 離線模式（可正常複習 · ${last}）`;
  } finally {
    syncBtn.classList.remove('spin');
  }
}

function recordReview(key, grade, opts = {}) {
  const w = state.words[key];
  if (!w) return;
  const srs = w.srs || { box: 0, due: 0, reviews: 0, lapses: 0 };
  const isNew = !srs.reviews;
  srs.reviews = (srs.reviews || 0) + 1;
  if (grade === 0) {
    srs.box = 0;
    srs.lapses = (srs.lapses || 0) + 1;
    srs.wrong = true;
    srs.due = Date.now() + 10 * 60 * 1000;
  } else if (grade === 1) {
    srs.box = Math.max(1, srs.box);
    srs.due = Date.now() + DAY;
  } else {
    srs.box = Math.min(srs.box + 1, SRS_DAYS.length - 1);
    srs.due = Date.now() + SRS_DAYS[srs.box] * DAY;
    if (!opts.keepWrong) srs.wrong = false;
  }
  w.srs = srs;
  w.updatedAt = Date.now();
  const today = dateKeyOf(Date.now());
  state.stats[today] = state.stats[today] || { reviews: 0, newWords: 0 };
  state.stats[today].reviews++;
  if (isNew) state.stats[today].newWords++;
  saveLocal();
  syncWithHub(true);
}

// ---------------- 單字資料夾與每日卡集計算 ----------------
function getWordEntries(includeKnown = false) {
  const list = Object.entries(state.words).filter(([, w]) => langFilter === 'all' || wordLang(w) === langFilter);
  if (includeKnown) {
    for (const [k, v] of Object.entries(state.known || {})) {
      const w = knownWordObj(k, v);
      if (langFilter === 'all' || wordLang(w) === langFilter) list.push([k, w]);
    }
  }
  return list;
}

function getWordFolders() {
  const map = new Map();
  for (const [k, w] of getWordEntries(false)) {
    const name = folderNameOf(w);
    if (!map.has(name)) map.set(name, { name, count: 0, wrong: 0, type: folderTypeOf(w), langs: new Set(), days: new Set(), latest: 0 });
    const f = map.get(name);
    f.count++;
    if (isWrongWord(w)) f.wrong++;
    if (folderTypeOf(w) === 'game') f.type = 'game';
    f.langs.add(wordLang(w));
    f.days.add(dateKeyOf(w.addedAt));
    f.latest = Math.max(f.latest, w.addedAt || 0);
  }
  return [...map.values()].sort((a, b) => b.latest - a.latest);
}

// 取得某個卡集（setSpec）的單字列表
// setId 格式：'all' | 'wrong' | 'folder:<name>' | 'day:<name>|<YYYY-MM-DD>'
function resolveWordSet(setId, opts = {}) {
  const entries = getWordEntries(!!opts.includeKnown);
  let list = entries;
  let title = '全部單字';
  let folder = null;
  let isVideo = false;

  if (setId === 'wrong') {
    title = '🔥 常錯單字特訓';
    list = entries.filter(([, w]) => isWrongWord(w));
  } else if (setId && setId.startsWith('folder:')) {
    folder = setId.slice(7);
    title = `${folder}（整份資料夾）`;
    list = entries.filter(([, w]) => folderNameOf(w) === folder);
  } else if (setId && setId.startsWith('day:')) {
    const [fn, day] = setId.slice(4).split('|');
    folder = fn;
    title = `${fn} · ${prettyDay(day)}`;
    list = entries.filter(([, w]) => folderNameOf(w) === fn && dateKeyOf(w.addedAt || w.knownAt) === day);
  }

  if (opts.onlyWrong) list = list.filter(([, w]) => isWrongWord(w));
  isVideo = list.some(([, w]) => folderTypeOf(w) === 'video' && w.t != null);
  return { setId, title, folder, isVideo, entries: list };
}

// 取得近期新增的每日卡集（供首頁顯示）
function getRecentSets(limit = 6) {
  const map = new Map();
  for (const [, w] of getWordEntries(false)) {
    const fn = folderNameOf(w);
    const day = dateKeyOf(w.addedAt);
    const id = `day:${fn}|${day}`;
    if (!map.has(id)) map.set(id, { id, folder: fn, day, title: `${fn} · ${prettyDay(day)}`, count: 0, type: folderTypeOf(w), latest: 0 });
    const s = map.get(id);
    s.count++;
    s.latest = Math.max(s.latest, w.addedAt || 0);
  }
  return [...map.values()].sort((a, b) => b.latest - a.latest).slice(0, limit);
}

// ---------------- 文法資料夾與卡集（與單字分開，相同結構）----------------
function allGrammars() {
  const custom = Object.values(state.grammars || {}).map((g) => ({
    ...g,
    folder: g.source ? `🎮 ${g.source}` : (g.lang === 'ja' ? '🇯🇵 日文實戰文法' : '🇺🇸 英文實戰文法'),
    type: 'game',
  }));
  const builtin = (Array.isArray(window.BUILTIN_GRAMMARS) ? window.BUILTIN_GRAMMARS : []).map((g) => ({
    ...g,
    folder: g.lang === 'ja' ? '🇯🇵 日文核心文法 (N4)' : '🇺🇸 英文核心文法 (A2)',
    type: 'core',
  }));
  return [...custom, ...builtin].filter((g) => langFilter === 'all' || g.lang === langFilter);
}

function getGrammarFolders() {
  const map = new Map();
  for (const g of allGrammars()) {
    const name = g.folder;
    if (!map.has(name)) map.set(name, { name, count: 0, lang: g.lang, type: g.type, groups: new Set(), latest: g.addedAt || 0 });
    const f = map.get(name);
    f.count++;
    f.groups.add(g.level || '核心');
    f.latest = Math.max(f.latest, g.addedAt || 0);
  }
  return [...map.values()].sort((a, b) => b.latest - a.latest);
}

// ---------------- 單字 ↔ 文法雙向記憶串聯（相同單字多場景例句 ＋ 相同文法影片例句）----------------
function normSent(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9\u3040-\u30FF\u4E00-\u9FFF]+/g, '').trim();
}

// 收集整個單字庫中所有從影片／遊戲抓到的真實句子
function allCapturedSentences() {
  const out = [];
  const seen = new Set();
  const push = (text, zh, source, t, lang, episodeId, url) => {
    if (!text) return;
    const k = normSent(text);
    if (!k || seen.has(k)) return;
    seen.add(k);
    out.push({ text, zh: zh || '', source: source || '', t: t != null ? t : null, lang, episodeId: episodeId || null, url: url || '' });
  };
  for (const w of Object.values(state.words)) {
    const lang = wordLang(w);
    if (w.example_en) push(w.example_en, w.example_zh, folderNameOf(w), w.t, lang, w.episodeId, w.url);
    for (const ex of w.examples || []) push(ex.text, ex.zh, ex.source || folderNameOf(w), ex.t, lang, ex.episodeId || w.episodeId, ex.url || w.url);
  }
  return out;
}

// 找出這個單字／片語在不同影片／遊戲出現過的所有真實場景例句
function wordAllScenes(w) {
  const out = [];
  const seen = new Set();
  const push = (item) => {
    if (!item || !item.text) return;
    const k = normSent(item.text);
    if (!k || seen.has(k)) return;
    seen.add(k);
    out.push(item);
  };
  if (w.example_en) push({ text: w.example_en, zh: w.example_zh || '', source: folderNameOf(w), t: w.t, episodeId: w.episodeId, url: w.url });
  for (const ex of w.examples || []) push({ text: ex.text, zh: ex.zh || '', source: ex.source || folderNameOf(w), t: ex.t, episodeId: ex.episodeId || w.episodeId, url: ex.url || w.url });

  // 也掃描單字庫裡其他影片抓到的句子，只要句子包含這個單字／片語就自動串聯！
  const term = (w.word || '').trim();
  const lang = wordLang(w);
  if (term.length >= 2) {
    let re = null;
    if (lang === 'en') {
      const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      re = new RegExp(`\\b${safe}(?:s|es|ed|ing)?\\b`, 'i');
    }
    for (const s of allCapturedSentences()) {
      if (s.lang !== lang) continue;
      if (re ? re.test(s.text) : s.text.includes(term)) push(s);
      if (out.length >= 6) break;
    }
  }
  return out;
}

// 找出某句例句中用到的文法（讓單字卡上直接顯示「📖 相關文法」標籤）
function matchedGrammarsForText(text, lang) {
  if (!text) return [];
  const res = [];
  for (const g of allGrammars()) {
    if (g.lang !== lang) continue;
    if (Array.isArray(g.patterns) && g.patterns.some((p) => p.test(text))) {
      res.push(g);
    }
  }
  return res.slice(0, 3);
}

// 找出你看過的影片／遊戲裡，用到同一條文法的所有真實句子
function matchedVideoSentencesForGrammar(g) {
  const out = [];
  const seen = new Set();
  const push = (item) => {
    if (!item || !item.text) return;
    const k = normSent(item.text);
    if (!k || seen.has(k)) return;
    seen.add(k);
    out.push(item);
  };
  // 1. 先納入這條文法本身從遊戲／影片收錄的句子
  if (g.type === 'game') {
    for (const ex of g.examples || []) push({ text: ex.text, zh: ex.zh || '', source: ex.source || g.source || '' });
  }
  // 2. 自動比對單字庫裡所有影片／遊戲句子
  if (Array.isArray(g.patterns) && g.patterns.length) {
    for (const s of allCapturedSentences()) {
      if (s.lang !== g.lang) continue;
      if (g.patterns.some((p) => p.test(s.text))) push(s);
      if (out.length >= 8) break;
    }
  }
  return out;
}

// ---------------- 焦點卡片輪播（Focus Carousel, 0.6s 緩入緩出）----------------
function mountCarousel(container, items, renderFront, renderBack, onSpeak) {
  stopCarouselTimer();
  if (!container || !items.length) return;
  let cur = 0;
  let auto = false;
  const N = items.length;
  const maxDots = Math.min(N, 9);

  container.innerHTML = `
    <div class="carousel-stage">
      ${items.map((it, i) => `
        <div class="c-item" data-ci="${i}">
          <div class="c-flip">
            <div class="c-face front">${renderFront(it)}</div>
            <div class="c-face back">${renderBack(it)}</div>
          </div>
        </div>`).join('')}
    </div>
    <div class="carousel-ctrl">
      <button class="c-arrow" id="cPrev">‹</button>
      <div class="c-dots">${Array.from({ length: maxDots }, (_, i) => `<button class="c-dot" data-di="${i}"></button>`).join('')}</div>
      <button class="c-arrow" id="cNext">›</button>
      <button class="c-play" id="cAuto">▶ 自動</button>
    </div>`;

  const cardEls = [...container.querySelectorAll('.c-item')];
  const dotEls = [...container.querySelectorAll('.c-dot')];
  const autoBtn = container.querySelector('#cAuto');

  function layout() {
    cardEls.forEach((el, i) => {
      let d = i - cur;
      // 循環取最近方向
      if (N > 2) {
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
      }
      const abs = Math.abs(d);
      let scale = 0.68, opacity = 0, z = 1;
      if (abs === 0) { scale = 1; opacity = 1; z = 5; }
      else if (abs === 1) { scale = 0.82; opacity = 0.45; z = 3; }
      else if (abs === 2) { scale = 0.68; opacity = 0.14; z = 2; }
      else { scale = 0.6; opacity = 0; z = 1; }
      const tx = d * 84;
      el.style.transform = `translate3d(${tx}%, 0, 0) scale(${scale})`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(z);
      el.style.pointerEvents = abs <= 1 ? 'auto' : 'none';
      if (abs !== 0) el.querySelector('.c-flip').classList.remove('flipped');
    });
    const activeDot = N <= maxDots ? cur : Math.round((cur / Math.max(1, N - 1)) * (maxDots - 1));
    dotEls.forEach((dot, i) => dot.classList.toggle('on', i === activeDot));
  }

  function go(next) {
    cur = ((next % N) + N) % N;
    layout();
  }

  cardEls.forEach((el, i) => {
    el.onclick = (e) => {
      if (e.target.closest('button')) return;
      if (i === cur) el.querySelector('.c-flip').classList.toggle('flipped');
      else go(i);
    };
  });
  container.querySelectorAll('[data-say]').forEach((b) => {
    b.onclick = (e) => { e.stopPropagation(); if (onSpeak) onSpeak(b.dataset.say, b.dataset.lang); };
  });
  container.querySelector('#cPrev').onclick = () => go(cur - 1);
  container.querySelector('#cNext').onclick = () => go(cur + 1);
  dotEls.forEach((dot, i) => {
    dot.onclick = () => go(N <= maxDots ? i : Math.round((i / Math.max(1, maxDots - 1)) * (N - 1)));
  });
  autoBtn.onclick = () => {
    auto = !auto;
    autoBtn.classList.toggle('on', auto);
    autoBtn.textContent = auto ? '⏸ 暫停' : '▶ 自動';
    stopCarouselTimer();
    if (auto && N > 1) carouselTimer = setInterval(() => go(cur + 1), 3500);
  };

  // 手指左右滑動切換輪播
  const stage = container.querySelector('.carousel-stage');
  let sx = 0;
  stage.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  stage.addEventListener('pointerup', (e) => {
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 45) go(dx < 0 ? cur + 1 : cur - 1);
  });

  layout();
}

// ---------------- 底部抽屜：選擇卡片分類方式（仿圖 4）----------------
function openModeSheet(setId) {
  const info = resolveWordSet(setId, { includeKnown: false });
  const wrongCnt = info.entries.filter(([, w]) => isWrongWord(w)).length;
  const knownCnt = Object.keys(state.known || {}).length;
  let pickedMode = 'srs';
  let onlyWrong = setId === 'wrong';
  let includeKnown = false;

  const modes = [
    ['browse', '瀏覽', '標準單字卡翻閱法。自由左右切換與 3D 翻面，非常適合用於熟悉詞語。'],
    ['basic', '基本分類', '傳統的左右滑卡分類法（左滑不會／右滑會了）。非常適合學習新詞語和臨時抱佛腳。'],
    ['srs', '間隔性重複分類', '基於科學的記憶曲線滑卡分類法，兼顧長期學習成果與時間效率。'],
  ];

  function paint() {
    sheetEl.innerHTML = `
      <div class="sheet-handle"></div>
      <h2>選擇卡片分類方式</h2>
      ${modes.map(([id, title, desc]) => `
        <button class="mode-opt ${pickedMode === id ? 'on' : ''}" data-m="${id}">
          <div class="m-title">${title}</div>
          <div class="m-desc">${desc}</div>
        </button>`).join('')}
      <div class="sheet-opts">
        <label><input type="checkbox" id="shWrong" ${onlyWrong ? 'checked' : ''}> 🔥 只練常錯${wrongCnt ? `（${wrongCnt}）` : ''}</label>
        <label><input type="checkbox" id="shKnown" ${includeKnown ? 'checked' : ''}> 包含已學會${knownCnt ? `（${knownCnt}）` : ''}</label>
      </div>
      <button class="sheet-start" id="shStart">開始</button>`;

    sheetEl.querySelectorAll('.mode-opt').forEach((b) => {
      b.onclick = () => { pickedMode = b.dataset.m; paint(); };
    });
    sheetEl.querySelector('#shWrong').onchange = (e) => { onlyWrong = e.target.checked; };
    sheetEl.querySelector('#shKnown').onchange = (e) => { includeKnown = e.target.checked; };
    sheetEl.querySelector('#shStart').onclick = () => {
      closeModeSheet();
      startWordPractice(setId, { mode: pickedMode, onlyWrong, includeKnown, resume: false });
    };
  }

  paint();
  sheetMask.classList.add('open');
}

function closeModeSheet() {
  sheetMask.classList.remove('open');
}
sheetMask.onclick = (e) => { if (e.target === sheetMask) closeModeSheet(); };

// ---------------- 啟動單字練習 & 選擇題 ----------------
function startWordPractice(setId, opts = {}) {
  const sessions = readSessions();
  const saved = sessions[setId];

  if (opts.resume && saved && Array.isArray(saved.keys) && saved.keys.length) {
    const resolved = [];
    for (const k of saved.keys) {
      const w = state.words[k] || (saved.includeKnown && state.known[k] ? knownWordObj(k, state.known[k]) : null);
      if (w) resolved.push({ key: k, w });
    }
    if (resolved.length && (saved.idx || 0) < resolved.length) {
      // 自動把這份卡集裡剛同步進來的新字插在前面
      const exist = new Set(resolved.map((x) => x.key));
      const fresh = resolveWordSet(setId, { onlyWrong: saved.onlyWrong, includeKnown: saved.includeKnown }).entries
        .filter(([k]) => !exist.has(k))
        .sort((a, b) => (b[1].addedAt || 0) - (a[1].addedAt || 0))
        .map(([key, w]) => ({ key, w }));
      if (fresh.length) resolved.splice(saved.idx || 0, 0, ...fresh);
      prac = {
        setId, title: saved.title, mode: saved.mode || 'srs',
        onlyWrong: !!saved.onlyWrong, includeKnown: !!saved.includeKnown,
        queue: resolved, idx: saved.idx || 0, flipped: false,
        okCount: saved.okCount || 0, noCount: saved.noCount || 0,
        missedKeys: Array.isArray(saved.missedKeys) ? saved.missedKeys.slice() : [],
        clearedCount: saved.clearedCount || 0,
      };
      savePracticeSession();
      go('folders', 'wordPractice', { setId, backPage: nav.page, backParams: nav.params });
      return;
    }
  }

  const info = resolveWordSet(setId, { onlyWrong: opts.onlyWrong, includeKnown: opts.includeKnown });
  let list = info.entries.slice();
  // 預設優先排最新增的單字；SRS 模式將到期與新字優先
  list.sort((a, b) => {
    if (opts.onlyWrong) {
      const d = (b[1].srs?.lapses || 0) - (a[1].srs?.lapses || 0);
      if (d !== 0) return d;
    }
    return (b[1].addedAt || b[1].knownAt || 0) - (a[1].addedAt || a[1].knownAt || 0);
  });

  prac = {
    setId, title: info.title, mode: opts.mode || 'srs',
    onlyWrong: !!opts.onlyWrong, includeKnown: !!opts.includeKnown,
    queue: list.map(([key, w]) => ({ key, w })), idx: 0, flipped: false, okCount: 0, noCount: 0,
    missedKeys: [], clearedCount: 0,
  };
  savePracticeSession();
  go('folders', 'wordPractice', { setId, backPage: nav.page, backParams: nav.params });
}

function startWordQuiz(setId, opts = {}) {
  const info = resolveWordSet(setId, { onlyWrong: opts.onlyWrong, includeKnown: opts.includeKnown });
  quiz = {
    setId, title: info.title, direction: 'toZh',
    onlyWrong: !!opts.onlyWrong, includeKnown: !!opts.includeKnown,
    queue: shuffle(info.entries).map(([key, w]) => ({ key, w })), idx: 0, opts: [], picked: null,
    missedKeys: [], clearedCount: 0,
  };
  prepareQuizOptions();
  go('folders', 'wordQuiz', { setId, backPage: nav.page, backParams: nav.params });
}

function prepareQuizOptions() {
  quiz.picked = null;
  if (quiz.idx >= quiz.queue.length) { quiz.opts = []; return; }
  const cur = quiz.queue[quiz.idx];
  const curLang = wordLang(cur.w);
  const all = Object.entries(state.words).filter(([k, w]) => k !== cur.key && w.zh);
  const same = all.filter(([, w]) => wordLang(w) === curLang);
  const pool = same.length >= 3 ? same : all;
  const dist = shuffle(pool).slice(0, 3).map(([key, w]) => ({ key, w, correct: false }));
  quiz.opts = shuffle([{ key: cur.key, w: cur.w, correct: true }, ...dist]);
}

// ---------------- 頁面 1：🏠 首頁（未完成＋近期內容）----------------
function renderHome() {
  const sessions = Object.values(readSessions()).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  const recents = getRecentSets(6);
  const totalWords = getWordEntries(false).length;
  const wrongCnt = getWordEntries(false).filter(([, w]) => isWrongWord(w)).length;

  appEl.innerHTML = `<div class="wrap">
    ${sessions.length ? `
      <div class="sec-title"><span>⏳ 繼續還沒練完的</span><span class="muted">${sessions.length} 個進度</span></div>
      <div class="q-list">
        ${sessions.map((s) => {
          const pct = Math.round(((s.idx || 0) / Math.max(1, (s.keys || []).length)) * 100);
          return `<div class="q-row primary" data-resume="${esc(s.setId)}">
            <div class="q-ico">🃏</div>
            <div class="q-info">
              <div class="q-title">${esc(s.title)}</div>
              <div class="q-sub">第 ${(s.idx || 0) + 1} / ${(s.keys || []).length} 張 · ${s.mode === 'browse' ? '瀏覽' : s.mode === 'basic' ? '基本分類' : '間隔重複'}</div>
              <div class="mini-prog"><div style="width:${pct}%"></div></div>
            </div>
            <div class="q-chev">›</div>
          </div>`;
        }).join('')}
      </div>` : ''}

    <div class="sec-title"><span>⚡ 快速練習</span></div>
    <div class="q-list">
      <div class="q-row" data-openset="all">
        <div class="q-ico">📚</div>
        <div class="q-info"><div class="q-title">全部單字卡集</div><div class="q-sub">單詞卡學習集 · ${totalWords} 個詞語（最新優先）</div></div>
        <div class="q-chev">›</div>
      </div>
      ${wrongCnt ? `<div class="q-row" data-openset="wrong">
        <div class="q-ico">🔥</div>
        <div class="q-info"><div class="q-title">常錯單字特訓</div><div class="q-sub">針對容易忘記的詞語加強 · ${wrongCnt} 個詞語</div></div>
        <div class="q-chev">›</div>
      </div>` : ''}
      <div class="q-row" id="homeToCore">
        <div class="q-ico">💡</div>
        <div class="q-info"><div class="q-title">核心語感寶典（核心字／語塊／字根／語氣／連音）</div><div class="q-sub">40 個高頻通用核心 · 學一個勝過死背幾百字</div></div>
        <div class="q-chev">›</div>
      </div>
      <div class="q-row" id="homeToBlocks">
        <div class="q-ico">🧱</div>
        <div class="q-info"><div class="q-title">色塊積木基礎文法（9 單元從零打底）</div><div class="q-sub">已通關 ${Object.keys(loadBlockCleared()).length} / ${(window.BLOCK_UNITS || []).length} 單元 · 點積木拼句練語序</div></div>
        <div class="q-chev">›</div>
      </div>
      ${totalWords ? `<div class="q-row" id="homeRoleplay">
        <div class="q-ico">🗣️</div>
        <div class="q-info"><div class="q-title">自選單字練情境對話（主動輸出）</div><div class="q-sub">挑選想練的單字，複製指令貼給 Gemini／ChatGPT 角色扮演造句</div></div>
        <div class="q-chev">›</div>
      </div>` : ''}
      <div class="q-row" id="homeToImport" style="border-color:#2f4370;background:#161f33">
        <div class="q-ico">➕</div>
        <div class="q-info"><div class="q-title">新增／貼上匯入單字（像 Quizlet）</div><div class="q-sub">貼上 Gemini 練習文字自動排版成卡片，或手動建卡</div></div>
        <div class="q-chev">›</div>
      </div>
    </div>

    <div class="sec-title"><span>🕒 近期內容</span><button class="sm-btn" id="homeToFolders">查看全部資料夾 ›</button></div>
    ${recents.length ? `<div class="q-list">
      ${recents.map((r) => `
        <div class="q-row" data-openset="${esc(r.id)}">
          <div class="q-ico">${r.type === 'game' ? '🎮' : '🎬'}</div>
          <div class="q-info">
            <div class="q-title">${esc(r.title)}</div>
            <div class="q-sub">每日學習卡集 · ${r.count} 個詞語</div>
          </div>
          <div class="q-chev">›</div>
        </div>`).join('')}
    </div>` : `<div class="empty"><div class="emoji">🎬</div><p>還沒有近期內容。去追劇或玩遊戲抓字後，點右上角 🔄 同步就會出現在這裡！</p></div>`}
  </div>`;

  appEl.querySelectorAll('[data-resume]').forEach((el) => {
    el.onclick = () => startWordPractice(el.dataset.resume, { resume: true });
  });
  appEl.querySelectorAll('[data-openset]').forEach((el) => {
    el.onclick = () => go('folders', 'wordSet', { setId: el.dataset.openset, from: 'home' });
  });
  const hf = document.getElementById('homeToFolders');
  if (hf) hf.onclick = () => go('folders', 'folderList', {});
  const hc = document.getElementById('homeToCore');
  if (hc) hc.onclick = () => go('grammar', 'coreList', {});
  const hb = document.getElementById('homeToBlocks');
  if (hb) hb.onclick = () => go('grammar', 'blockList', {});
  const hr = document.getElementById('homeRoleplay');
  if (hr) hr.onclick = () => openRoleplayPicker(getWordEntries(false), '近期單字');
  const hi = document.getElementById('homeToImport');
  if (hi) hi.onclick = () => openImportWordsPage({ from: 'home' });
}

// ---------------- 頁面 2：📂 資料夾（第 1 層：資料夾列表 ＋ FLIP 篩選）----------------
function renderFolderList() {
  const folders = getWordFolders();
  if (!folders.length) {
    appEl.innerHTML = `<div class="empty"><div class="emoji">📂</div><h2>還沒有任何資料夾</h2><p>追劇或玩遊戲抓單字後會自動建立資料夾，也可以直接貼上 Gemini 文字建立單字卡！</p><button class="btn-pri" id="flEmptyAdd" style="margin-top:10px">➕ 新增／貼上匯入單字</button></div>`;
    document.getElementById('flEmptyAdd').onclick = () => openImportWordsPage({ from: 'folders' });
    return;
  }

  const matches = (f, cat) => cat === 'all' || f.type === cat || f.langs.has(cat);

  appEl.innerHTML = `<div class="wrap">
    <div style="display:flex;justify-content:flex-end;margin-bottom:8px">
      <button class="sm-btn" id="flAddWords" style="background:#2563eb;border-color:#2563eb;color:#fff;font-weight:700;padding:6px 12px">➕ 新增／貼上匯入單字</button>
    </div>
    <div class="filter-bar">
      <div class="seg" id="folderSeg">
        <div class="seg-thumb"></div>
        <button data-val="all">全部</button>
        <button data-val="video">🎬 影片</button>
        <button data-val="game">🎮 遊戲</button>
        <button data-val="en">🇺🇸 英文</button>
        <button data-val="ja">🇯🇵 日文</button>
      </div>
    </div>
    <div class="folder-grid" id="folderGrid">
      ${folders.map((f) => {
        const flags = [...f.langs].map((l) => (l === 'ja' ? '🇯🇵' : '🇺🇸')).join(' ');
        return `<div class="folder-card ${matches(f, folderCat) ? '' : 'hidden-card'}" data-folder="${esc(f.name)}" data-type="${f.type}" data-langs="${[...f.langs].join(',')}">
          <div class="f-icon">${f.type === 'game' ? '🎮' : '📁'} <span style="font-size:13px">${flags}</span></div>
          <div class="f-title">${esc(f.name)}</div>
          <div class="f-meta">${f.count} 個詞語 · ${f.days.size} 天卡集${f.wrong ? ` · 🔥${f.wrong}` : ''}</div>
        </div>`;
      }).join('')}
    </div>
  </div>`;

  const fla = document.getElementById('flAddWords');
  if (fla) fla.onclick = () => openImportWordsPage({ from: 'folders' });
  bindSeg(document.getElementById('folderSeg'), folderCat, (nextCat) => {
    folderCat = nextCat;
    applyFlipGrid('folderGrid', nextCat);
  });
  appEl.querySelectorAll('.folder-card').forEach((card) => {
    card.onclick = () => {
      folderSubTab = 'all';
      go('folders', 'folderDetail', { folder: card.dataset.folder });
    };
  });
}

function applyFlipGrid(gridId, cat) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.folder-card')];
  const firstRects = new Map(), wasVis = new Map();
  cards.forEach((el) => {
    const v = !el.classList.contains('hidden-card');
    wasVis.set(el, v);
    if (v) firstRects.set(el, el.getBoundingClientRect());
  });
  const entering = [], staying = [];
  cards.forEach((el) => {
    const langs = (el.dataset.langs || '').split(',');
    const match = cat === 'all' || el.dataset.type === cat || langs.includes(cat);
    const prev = wasVis.get(el);
    if (match) {
      el.classList.remove('hidden-card');
      if (prev) staying.push(el);
      else entering.push(el);
    } else {
      if (prev) {
        const r = firstRects.get(el), gr = grid.getBoundingClientRect();
        const clone = el.cloneNode(true);
        Object.assign(clone.style, { position: 'absolute', left: (r.left - gr.left) + 'px', top: (r.top - gr.top) + 'px', width: r.width + 'px', height: r.height + 'px', pointerEvents: 'none', zIndex: '0' });
        grid.appendChild(clone);
        clone.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(0.8)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = () => clone.remove();
      }
      el.classList.add('hidden-card');
    }
  });
  staying.forEach((el) => {
    const f = firstRects.get(el), l = el.getBoundingClientRect();
    const dx = f.left - l.left, dy = f.top - l.top;
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      el.animate([{ transform: `translate3d(${dx}px,${dy}px,0)` }, { transform: 'translate3d(0,0,0)' }], { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  });
  entering.forEach((el) => {
    el.animate([{ transform: 'scale(0.82)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 580, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
}

// ---------------- 頁面 2B：📂 資料夾內（仿圖 1：整份一起練 ＋ 每天新增的卡集）----------------
function renderFolderDetail() {
  const fn = nav.params.folder;
  const allInFolder = getWordEntries(false).filter(([, w]) => folderNameOf(w) === fn);
  const knownInFolder = Object.entries(state.known || {}).map(([k, v]) => [k, knownWordObj(k, v)]).filter(([, w]) => folderNameOf(w) === fn);
  const wrongInFolder = allInFolder.filter(([, w]) => isWrongWord(w));

  // 依「每天新增日期」自動分成不同學習卡集
  const dayMap = new Map();
  for (const [, w] of allInFolder) {
    const d = dateKeyOf(w.addedAt);
    if (!dayMap.has(d)) dayMap.set(d, { day: d, count: 0, wrong: 0, latest: 0 });
    const g = dayMap.get(d);
    g.count++;
    if (isWrongWord(w)) g.wrong++;
    g.latest = Math.max(g.latest, w.addedAt || 0);
  }
  const days = [...dayMap.values()].sort((a, b) => b.day.localeCompare(a.day));

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav">
      <button class="back-btn" id="fdBack">← 返回資料夾</button>
      <button class="sm-btn" id="fdAddWords" style="background:#2563eb;border-color:#2563eb;color:#fff;font-weight:700;padding:6px 12px">＋ 新增單字</button>
    </div>
    <div class="folder-hero">
      <div class="big-ico">📁</div>
      <h1>${esc(fn)}</h1>
      <div class="sub">${allInFolder.length} 個學習中詞語 · ${days.length} 個每日卡集${knownInFolder.length ? ` · ${knownInFolder.length} 個已學會` : ''}</div>
    </div>
    <div class="filter-bar">
      <div class="seg" id="fdSeg">
        <div class="seg-thumb"></div>
        <button data-val="all">全部卡集</button>
        <button data-val="wrong">🔥 常錯 (${wrongInFolder.length})</button>
        <button data-val="known">✅ 已學會 (${knownInFolder.length})</button>
      </div>
    </div>

    ${folderSubTab === 'all' ? `
      <div class="q-list">
        <div class="q-row primary" data-openset="${esc('folder:' + fn)}">
          <div class="q-ico">📦</div>
          <div class="q-info">
            <div class="q-title">整份資料夾一起練</div>
            <div class="q-sub">單詞卡學習集 · 全部 ${allInFolder.length} 個詞語</div>
          </div>
          <div class="q-chev">›</div>
        </div>
        <div class="q-row" id="fdOpenReader" style="border-color:#2f4370;background:#161f33">
          <div class="q-ico">📖</div>
          <div class="q-info">
            <div class="q-title">原片全文閱讀與註解（${getPassageForFolder(fn).lines.length} 句）</div>
            <div class="q-sub">清爽閱讀原句 · 點句子看單字與文法解讀 · 段落小測驗</div>
          </div>
          <div class="q-chev">›</div>
        </div>
        <div class="sec-title" style="margin-top:12px"><span>📅 依每日新增分開練習</span></div>
        ${days.map((d) => `
          <div class="q-row" data-openset="${esc(`day:${fn}|${d.day}`)}">
            <div class="q-ico">🃏</div>
            <div class="q-info">
              <div class="q-title">${prettyDay(d.day)}</div>
              <div class="q-sub">單詞卡學習集 · ${d.count} 個詞語${d.wrong ? ` · 🔥 ${d.wrong} 個常錯` : ''}</div>
            </div>
            <div class="q-chev">›</div>
          </div>`).join('')}
      </div>
    ` : folderSubTab === 'wrong' ? `
      ${wrongInFolder.length ? `
        <div class="q-list" style="margin-bottom:12px">
          <div class="q-row primary" id="fdPracticeWrong">
            <div class="q-ico">🔥</div>
            <div class="q-info"><div class="q-title">開始練習這份資料夾的常錯詞語</div><div class="q-sub">共 ${wrongInFolder.length} 個常錯詞語</div></div>
            <div class="q-chev">›</div>
          </div>
        </div>
        ${wrongInFolder.map(([k, w]) => wordItemCard(k, w, false)).join('')}
      ` : '<div class="empty"><p>這份資料夾目前沒有常錯的詞語 🎉</p></div>'}
    ` : `
      ${knownInFolder.length ? knownInFolder.map(([k, w]) => wordItemCard(k, w, true)).join('') : '<div class="empty"><p>還沒有標記「我會了」的詞語。</p></div>'}
    `}
  </div>`;

  document.getElementById('fdBack').onclick = () => go('folders', 'folderList', {});
  const fda = document.getElementById('fdAddWords');
  if (fda) fda.onclick = () => openImportWordsPage({ folder: fn, fromFolder: fn });
  bindSeg(document.getElementById('fdSeg'), folderSubTab, (v) => { folderSubTab = v; renderFolderDetail(); });
  appEl.querySelectorAll('[data-openset]').forEach((el) => {
    el.onclick = () => go('folders', 'wordSet', { setId: el.dataset.openset, fromFolder: fn });
  });
  const fdr = document.getElementById('fdOpenReader');
  if (fdr) fdr.onclick = () => go('folders', 'passageReader', { folder: fn, fromFolder: fn });
  const pw = document.getElementById('fdPracticeWrong');
  if (pw) pw.onclick = () => startWordPractice('folder:' + fn, { mode: 'basic', onlyWrong: true });
  bindWordCardEvents();
}

// ---------------- 頁面 2C：🃏 學習卡集頁（仿圖 3：焦點卡片輪播 ＋ 單詞卡/測試 ＋ 單字清單）----------------
function renderWordSet() {
  const setId = nav.params.setId;
  const info = resolveWordSet(setId, { includeKnown: false });
  const list = info.entries.slice().sort((a, b) => {
    if (setSort === 'timeline') {
      const ta = a[1].t != null ? Number(a[1].t) : Infinity;
      const tb = b[1].t != null ? Number(b[1].t) : Infinity;
      if (ta !== tb) return ta - tb;
    }
    return (b[1].addedAt || 0) - (a[1].addedAt || 0);
  });
  const saved = readSessions()[setId];

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav">
      <button class="back-btn" id="wsBack">← 返回</button>
      <span class="muted">${list.length} 個詞語</span>
    </div>

    <div class="carousel-box" id="wordCarousel"></div>

    <h1 style="margin:6px 0 4px;font-size:21px;font-weight:800">${esc(info.title)}</h1>
    <div class="muted">${info.folder ? `來源：${esc(info.folder)} · ` : ''}共 ${list.length} 個詞語</div>

    ${list.length ? `<div class="set-actions">
      ${saved ? `<button class="action-tile" id="actResume" style="border-color:#3b82f6;background:#1a2748">
        <div class="a-ico">⏳</div>
        <div><div class="a-name">繼續上次進度（第 ${(saved.idx || 0) + 1} / ${(saved.keys || []).length} 張）</div><div class="a-desc">直接回到上次停住的地方</div></div>
      </button>` : ''}
      <button class="action-tile" id="actFlashcards">
        <div class="a-ico">🃏</div>
        <div><div class="a-name">單詞卡</div><div class="a-desc">${setId === 'wrong' ? '滑「會了」自動移出常錯，只留下還不會的' : '選擇瀏覽、基本滑卡或間隔性重複分類'}</div></div>
      </button>
      <button class="action-tile" id="actQuiz">
        <div class="a-ico">📝</div>
        <div><div class="a-name">測試</div><div class="a-desc">四選一選擇題（外語 ↔ 中文雙向切換）</div></div>
      </button>
      <button class="action-tile" id="actRoleplay">
        <div class="a-ico">🗣️</div>
        <div><div class="a-name">帶這份單字去練情境對話</div><div class="a-desc">自由勾選想練的單字，複製角色扮演指令練習主動造句</div></div>
      </button>
      ${info.folder ? `<button class="action-tile" id="actReader">
        <div class="a-ico">📖</div>
        <div><div class="a-name">原片全文閱讀與段落小測驗</div><div class="a-desc">清爽閱讀全句，想了解再點句子看單字與文法註解</div></div>
      </button>` : ''}
    </div>` : (setId === 'wrong' ? `<div class="empty" style="padding:26px 12px"><div class="emoji">🏆</div><h2>目前沒有常錯單字！</h2><p>你已經把常錯的單字全部克服了，太棒了！</p></div>` : '')}

    <div class="sec-title">
      <span>📒 詞語清單</span>
      <button class="sm-btn" id="wsSortBtn">${setSort === 'timeline' ? '⏱ 影片時間軸' : '🆕 最新加入'}</button>
    </div>
    <div class="${setSort === 'timeline' ? 'w-timeline' : ''}">
      ${list.length ? list.map(([k, w]) => wordItemCard(k, w, false)).join('') : '<div class="empty"><p>這份卡集目前沒有詞語。</p></div>'}
    </div>
  </div>`;

  document.getElementById('wsBack').onclick = () => {
    if (nav.params.fromFolder) go('folders', 'folderDetail', { folder: nav.params.fromFolder });
    else if (nav.params.from === 'home') go('home', 'home', {});
    else go('folders', 'folderList', {});
  };

  if (list.length) {
    mountCarousel(
      document.getElementById('wordCarousel'),
      list.map(([, w]) => w),
      (w) => {
        const lang = wordLang(w);
        return `<div class="c-word">${esc(w.word)}</div>
          ${w.reading ? `<div class="c-read">${esc(w.reading)}</div>` : ''}
          <button class="sm-btn" style="margin-top:8px" data-say="${esc(w.reading || w.word)}" data-lang="${lang}">🔊 發音</button>
          <div class="c-hint">點卡片翻面看中文</div>`;
      },
      (w) => `<div class="c-word" style="font-size:22px">${esc(w.zh)}</div>
        ${w.example_en ? `<div class="c-sub">「${esc(w.example_en)}」</div>` : ''}
        <div class="c-hint">點卡片翻回正面</div>`,
      (txt, lang) => speak(txt, lang),
    );
  }

  const ar = document.getElementById('actResume');
  if (ar) ar.onclick = () => startWordPractice(setId, { resume: true });
  const af = document.getElementById('actFlashcards');
  if (af) af.onclick = () => openModeSheet(setId);
  const aq = document.getElementById('actQuiz');
  if (aq) aq.onclick = () => startWordQuiz(setId);
  const arp = document.getElementById('actRoleplay');
  if (arp) arp.onclick = () => openRoleplayPicker(list, info.title);
  const aread = document.getElementById('actReader');
  if (aread && info.folder) aread.onclick = () => go('folders', 'passageReader', { folder: info.folder, fromSetId: setId, fromFolder: nav.params.fromFolder || info.folder });
  document.getElementById('wsSortBtn').onclick = () => {
    setSort = setSort === 'timeline' ? 'newest' : 'timeline';
    renderWordSet();
  };
  bindWordCardEvents();
}

function wordItemCard(key, w, isKnown) {
  const lang = wordLang(w);
  const lapses = w.srs?.lapses || 0;
  const tStr = fmtTime(w.t);
  const scenes = wordAllScenes(w);
  const grams = matchedGrammarsForText(scenes.map((s) => s.text).join(' '), lang);
  const pCls = posClassOf(w.pos);

  return `<div class="wcard">
    <div class="top">
      ${tStr ? `<span class="time-tag">⏱ ${tStr}</span>` : ''}
      ${w.pos ? `<span class="pos-chip ${pCls}">${esc(w.pos)}</span>` : ''}
      <span class="w">${esc(w.word)}</span>
      ${w.reading ? `<span class="rd">${esc(w.reading)}</span>` : ''}
      <button class="sm-btn" data-say="${esc(w.reading || w.word)}" data-lang="${lang}">🔊</button>
      ${isWrongWord(w) ? `<span class="wrong-tag">🔥 常錯 ×${Math.max(1, lapses)}</span>` : ''}
      <span style="margin-left:auto;font-size:12px;color:${isKnown ? '#4ade80' : '#fbbf24'}">${isKnown ? '✅ 已學會' : '★'.repeat(Math.min(w.srs?.box || 0, 5)) + '☆'.repeat(Math.max(0, 5 - (w.srs?.box || 0)))}</span>
    </div>
    ${w.zh ? `<div class="zh">${esc(w.zh)}</div>` : ''}
    ${scenes.length > 1 ? `
      <div class="scene-box">
        <div class="scene-head">🎬 曾在 ${scenes.length} 個影片／遊戲場景出現（點句子跳去原片）</div>
        ${scenes.map((s) => {
          const link = sceneUrl(s.episodeId, s.url, s.t);
          return `<div class="scene-item">
          <div class="${link ? 'scene-jump' : ''}" ${link ? `data-jump="${esc(link)}"` : ''} style="flex:1;padding:2px 4px">
            <div>「${esc(s.text)}」${link ? `<span class="jump-hint">▶ 原片${s.t != null ? ' ' + fmtTime(s.t) : ''}</span>` : ''}</div>
            ${s.zh ? `<div class="muted">${esc(s.zh)}</div>` : ''}
            ${s.source ? `<div class="muted" style="font-size:11px">📂 ${esc(s.source)}${s.t != null ? ' · ⏱ ' + fmtTime(s.t) : ''}</div>` : ''}
          </div>
          <button class="sm-btn" data-say="${esc(s.text)}" data-lang="${lang}">🔊</button>
        </div>`;
        }).join('')}
      </div>
    ` : (w.example_en ? (() => {
      const link = sceneUrl(w.episodeId, w.url, w.t);
      return `<div class="ex ${link ? 'scene-jump' : ''}" ${link ? `data-jump="${esc(link)}"` : ''} style="${link ? 'padding:4px 6px' : ''}">「${esc(w.example_en)}」${link ? `<span class="jump-hint">▶ 看原片${tStr ? ' ' + tStr : ''}</span>` : ''}</div>`;
    })() : '')}
    ${grams.length ? `<div class="gram-links">
      ${grams.map((g) => `<button class="gram-pill" data-opengram="${esc(g.folder)}">📖 相關文法：${esc(g.title)}</button>`).join('')}
    </div>` : ''}
    <div class="foot">
      <span>${lang === 'ja' ? '🇯🇵' : '🇺🇸'} ${esc(folderNameOf(w))}</span>
      ${isKnown
        ? `<button class="sm-btn" data-restore="${esc(key)}">↩ 移回學習中</button>`
        : `<button class="sm-btn" data-known="${esc(key)}">✅ 我會了</button>`}
    </div>
  </div>`;
}

function bindWordCardEvents() {
  appEl.querySelectorAll('[data-say]').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); speak(b.dataset.say, b.dataset.lang); }; });
  appEl.querySelectorAll('[data-jump]').forEach((el) => { el.onclick = (e) => { e.stopPropagation(); jumpToScene(el.dataset.jump); }; });
  appEl.querySelectorAll('[data-jump]').forEach((el) => { el.onclick = (e) => { e.stopPropagation(); jumpToScene(el.dataset.jump); }; });
  appEl.querySelectorAll('[data-opengram]').forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      go('grammar', 'grammarSet', { folder: b.dataset.opengram, group: '__all__' });
    };
  });
  appEl.querySelectorAll('[data-known]').forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.known;
      const w = state.words[k];
      state.known[k] = w ? { ...w, knownAt: Date.now() } : Date.now();
      delete state.words[k];
      saveLocal(); syncWithHub(true); render();
    };
  });
  appEl.querySelectorAll('[data-restore]').forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.restore;
      const v = state.known[k];
      if (v && typeof v === 'object') {
        const w = { ...v, updatedAt: Date.now(), srs: v.srs || { box: 0, due: Date.now(), reviews: 0, lapses: 0 } };
        delete w.knownAt; delete w._isKnown;
        state.words[k] = w;
      }
      delete state.known[k];
      saveLocal(); syncWithHub(true); render();
    };
  });
}

// ---------------- 頁面 2D：單字卡專注練習頁（瀏覽 / 基本滑卡 / SRS 滑卡）----------------
function renderWordPractice() {
  const modeLabel = prac.mode === 'browse' ? '瀏覽' : prac.mode === 'basic' ? '基本分類' : '間隔性重複';
  const backToSet = () => go('folders', 'wordSet', { setId: prac.setId });

  if (!prac.queue.length || prac.idx >= prac.queue.length) {
    const isWrongRun = prac.setId === 'wrong' || prac.onlyWrong;
    const remWrong = isWrongRun ? resolveWordSet(prac.setId, { onlyWrong: prac.onlyWrong, includeKnown: prac.includeKnown }).entries.length : 0;
    const cleared = prac.clearedCount || 0;
    let summary = prac.mode === 'browse'
      ? '你已經瀏覽完這份卡集的所有詞語。'
      : `會了 ${prac.okCount} 個 · 還要加強 ${prac.noCount} 個${cleared ? `（已消除 ${cleared} 個常錯標記 ✨）` : ''}`;
    if (isWrongRun && prac.mode !== 'browse') {
      summary = remWrong > 0
        ? `已消除 ${cleared} 個常錯單字！清單已自動更新，只剩下 ${remWrong} 個還不會的字。`
        : '太強了！這批常錯單字都已經全部克服，清單已清空 🎉';
    }
    appEl.innerHTML = `<div class="wrap">
      <div class="prac-head"><button class="back-btn" id="pExit">✕ 返回</button><span class="p-title">${esc(prac.title)}</span><span></span></div>
      <div class="empty">
        <div class="emoji">${isWrongRun && remWrong === 0 ? '🏆' : '🎉'}</div>
        <h2>${isWrongRun && remWrong === 0 ? '常錯單字全部清空！' : '這輪練習完成了！'}</h2>
        <p>${esc(summary)}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          ${!isWrongRun || remWrong > 0 ? `<button class="btn-pri" id="pAgain">${isWrongRun ? `🔥 只重練剩下的 ${remWrong} 個` : '🔁 再練一輪'}</button>` : ''}
          <button class="btn-pri" style="background:#273045" id="pBackSet">回到卡集</button>
        </div>
      </div>
    </div>`;
    document.getElementById('pExit').onclick = backToSet;
    document.getElementById('pBackSet').onclick = backToSet;
    const pa = document.getElementById('pAgain');
    if (pa) pa.onclick = () => startWordPractice(prac.setId, { mode: prac.mode, onlyWrong: prac.onlyWrong, includeKnown: prac.includeKnown });
    return;
  }

  const visible = prac.queue.slice(prac.idx, prac.idx + 3);
  const pct = Math.round((prac.idx / Math.max(1, prac.queue.length)) * 100);
  const isBrowse = prac.mode === 'browse';

  appEl.innerHTML = `<div class="wrap">
    <div class="prac-head">
      <button class="back-btn" id="pExit">✕</button>
      <span class="p-title">${prac.idx + 1} / ${prac.queue.length} · ${esc(modeLabel)}</span>
      <span class="muted">${esc(prac.title).slice(0, 12)}</span>
    </div>
    <div class="prog"><div style="width:${pct}%"></div></div>
    ${!isBrowse ? `<div class="score-pills"><span class="s-no">✕ ${prac.noCount}</span><span class="s-ok">✓ ${prac.okCount}</span></div>` : ''}
    <div class="stack-wrap" id="stackWrap">
      ${visible.map((item, i) => {
        const w = item.w, lang = wordLang(w);
        return `<div class="stack-card depth-${i}" data-depth="${i}">
          <div class="stamp ok">${isBrowse ? '下一張 →' : '✓ 會了'}</div>
          <div class="stamp no">${isBrowse ? '← 上一張' : '✕ 不會'}</div>
          <div class="flip-inner ${i === 0 && prac.flipped ? 'flipped' : ''}">
            <div class="face front">
              <span class="badge ${posClassOf(w.pos) || (lang === 'ja' ? 'ja' : '')}">${esc(w.pos || (lang === 'ja' ? '日文' : '英文'))}</span>
              <div class="big-word">${esc(w.word)}</div>
              ${w.reading ? `<div class="reading">${esc(w.reading)}</div>` : ''}
              ${w.phonetic ? `<div class="phonetic">${esc(w.phonetic)}</div>` : ''}
              <button class="speak-btn" data-say="${esc(w.reading || w.word)}" data-lang="${lang}">🔊 聽發音</button>
              ${w.example_en ? `<div class="example">${esc(w.example_en)}</div>` : ''}
              <div class="tap-hint">${isBrowse ? '點擊 3D 翻面 · 左右滑動切換' : '點擊 3D 翻面 · 左滑不會 / 右滑會了'}</div>
            </div>
            <div class="face back">
              <span class="badge ${lang === 'ja' ? 'ja' : ''}">${esc(w.word)}${w.reading ? `（${esc(w.reading)}）` : ''}</span>
              <div class="meaning">${esc(w.zh)}</div>
              ${w.explain_zh ? `<div class="explain">${esc(w.explain_zh)}</div>` : ''}
              ${(() => {
                const sc = wordAllScenes(w);
                return sc.slice(0, 3).map((s, idx) => {
                  const link = sceneUrl(s.episodeId, s.url, s.t);
                  return `<div class="example ${link ? 'scene-jump' : ''}" ${link ? `data-jump="${esc(link)}"` : ''} style="${idx > 0 ? 'margin-top:6px' : ''}">${esc(s.text)}${link ? `<span class="jump-hint">▶ 原片${s.t != null ? ' ' + fmtTime(s.t) : ''}</span>` : ''}<div class="ex-zh">${esc(s.zh || '')}${s.source ? ` · 📂 ${esc(s.source)}` : ''}</div></div>`;
                }).join('');
              })()}
              ${w.example_en ? `<button class="speak-btn" data-say="${esc(w.example_en)}" data-lang="${lang}">🔊 唸整句</button>` : ''}
            </div>
          </div>
        </div>`;
      }).reverse().join('')}
    </div>
    <div class="swipe-actions">
      <button class="btn-no" id="actLeft">${isBrowse ? '← 上一張' : '✕ 不會'}</button>
      <button class="btn-flip" id="actFlip">🔄 翻面</button>
      <button class="btn-ok" id="actRight">${isBrowse ? '下一張 →' : '✓ 會了'}</button>
    </div>
    <div class="reset-row"><button class="reset-btn" id="pReset">✕ 結束這次練習（清除記憶進度）</button></div>
  </div>`;

  document.getElementById('pExit').onclick = backToSet;
  document.getElementById('pReset').onclick = () => {
    if (!confirm('要主動結束並清除這份卡集的進度嗎？')) return;
    deletePracticeSession(prac.setId);
    backToSet();
  };

  const topCard = appEl.querySelector('.stack-card.depth-0');
  const flipInner = topCard.querySelector('.flip-inner');
  const okStamp = topCard.querySelector('.stamp.ok');
  const noStamp = topCard.querySelector('.stamp.no');

  appEl.querySelectorAll('[data-say]').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); speak(b.dataset.say, b.dataset.lang); }; });
  appEl.querySelectorAll('[data-jump]').forEach((el) => { el.onclick = (e) => { e.stopPropagation(); jumpToScene(el.dataset.jump); }; });

  const commit = (dir) => {
    if (isBrowse) {
      if (dir < 0) prac.idx = Math.max(0, prac.idx - 1);
      else prac.idx++;
    } else {
      const item = prac.queue[prac.idx];
      if (!Array.isArray(prac.missedKeys)) prac.missedKeys = [];
      if (dir > 0) {
        prac.okCount++;
        const missedInRound = prac.missedKeys.includes(item.key);
        const wasWrong = isWrongWord(state.words[item.key]);
        if (prac.mode === 'srs' || prac.mode === 'basic') {
          recordReview(item.key, 2, { keepWrong: missedInRound });
          if (wasWrong && !missedInRound) prac.clearedCount = (prac.clearedCount || 0) + 1;
        }
      } else {
        prac.noCount++;
        if (!prac.missedKeys.includes(item.key)) prac.missedKeys.push(item.key);
        recordReview(item.key, 0);
        prac.queue.splice(Math.min(prac.queue.length, prac.idx + 4), 0, item);
      }
      prac.idx++;
    }
    prac.flipped = false;
    savePracticeSession();
    renderWordPractice();
  };

  const fling = (dir) => {
    if (isBrowse && dir < 0 && prac.idx === 0) return;
    if (dir > 0) okStamp.style.opacity = '1'; else noStamp.style.opacity = '1';
    topCard.classList.remove('dragging');
    topCard.style.transition = 'transform 0.36s cubic-bezier(.2,.8,.2,1), opacity 0.3s';
    topCard.style.transform = `translate3d(${dir * (window.innerWidth + 140)}px, 36px, 0) rotate(${dir * 24}deg)`;
    topCard.style.opacity = '0';
    const c1 = appEl.querySelector('.depth-1');
    if (c1) { c1.style.transform = 'translateY(0) scale(1)'; c1.style.opacity = '1'; }
    setTimeout(() => commit(dir), 260);
  };

  const toggleFlip = () => { prac.flipped = !prac.flipped; flipInner.classList.toggle('flipped', prac.flipped); };
  document.getElementById('actFlip').onclick = toggleFlip;
  document.getElementById('actLeft').onclick = () => (isBrowse ? commit(-1) : fling(-1));
  document.getElementById('actRight').onclick = () => fling(1);

  let sx = 0, sy = 0, dx = 0, dy = 0, drag = false, moved = false;
  topCard.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    drag = true; moved = false; sx = e.clientX; sy = e.clientY; dx = 0; dy = 0;
    topCard.classList.add('dragging'); topCard.setPointerCapture(e.pointerId);
  });
  topCard.addEventListener('pointermove', (e) => {
    if (!drag) return;
    dx = e.clientX - sx; dy = e.clientY - sy;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
    topCard.style.transform = `translate3d(${dx}px, ${dy * 0.24}px, 0) rotate(${dx * 0.06}deg)`;
    const r = Math.min(1, Math.abs(dx) / 90);
    okStamp.style.opacity = dx > 12 ? String(r) : '0';
    noStamp.style.opacity = dx < -12 ? String(r) : '0';
  });
  const endDrag = () => {
    if (!drag) return;
    drag = false;
    if (!moved) { topCard.classList.remove('dragging'); topCard.style.transform = ''; toggleFlip(); return; }
    if (Math.abs(dx) >= 90) fling(dx > 0 ? 1 : -1);
    else {
      topCard.classList.remove('dragging');
      topCard.style.transition = 'transform 0.45s cubic-bezier(.34,1.56,.64,1)';
      topCard.style.transform = 'translate3d(0,0,0) rotate(0deg)';
      okStamp.style.opacity = '0'; noStamp.style.opacity = '0';
    }
  };
  topCard.addEventListener('pointerup', endDrag);
  topCard.addEventListener('pointercancel', endDrag);
}

// ---------------- 頁面 2E：四選一選擇題測驗 ----------------
function renderWordQuiz() {
  const backToSet = () => go('folders', 'wordSet', { setId: quiz.setId });
  if (Object.keys(state.words).length < 2) {
    appEl.innerHTML = `<div class="wrap"><div class="sub-nav"><button class="back-btn" id="qBack">← 返回</button></div><div class="empty"><div class="emoji">📝</div><h2>需要至少 2 個單字才能測驗</h2></div></div>`;
    document.getElementById('qBack').onclick = backToSet;
    return;
  }
  if (!quiz.queue.length || quiz.idx >= quiz.queue.length) {
    const isWrongRun = quiz.setId === 'wrong' || quiz.onlyWrong;
    const remWrong = isWrongRun ? resolveWordSet(quiz.setId, { onlyWrong: quiz.onlyWrong, includeKnown: quiz.includeKnown }).entries.length : 0;
    const cleared = quiz.clearedCount || 0;
    const msg = isWrongRun
      ? (remWrong > 0 ? `已消除 ${cleared} 個常錯單字！清單已更新，只剩下 ${remWrong} 個還不會的字。` : '太強了！原本的常錯單字全部答對，清單已清空 🎉')
      : (cleared ? `順便幫你消除了 ${cleared} 個常錯標記 ✨` : '');
    appEl.innerHTML = `<div class="wrap"><div class="sub-nav"><button class="back-btn" id="qBack">← 返回</button></div><div class="empty">
      <div class="emoji">🏆</div>
      <h2>${isWrongRun && remWrong === 0 ? '常錯單字全部清空！' : '測驗完成！'}</h2>
      ${msg ? `<p>${esc(msg)}</p>` : ''}
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        ${!isWrongRun || remWrong > 0 ? `<button class="btn-pri" id="qAgain">${isWrongRun ? `🔥 只測剩下的 ${remWrong} 個` : '🔁 再測一次'}</button>` : ''}
        <button class="btn-pri" style="background:#273045" id="qBackSet">回到卡集</button>
      </div>
    </div></div>`;
    document.getElementById('qBack').onclick = backToSet;
    document.getElementById('qBackSet').onclick = backToSet;
    const qa = document.getElementById('qAgain');
    if (qa) qa.onclick = () => startWordQuiz(quiz.setId, { onlyWrong: quiz.onlyWrong, includeKnown: quiz.includeKnown });
    return;
  }
  const cur = quiz.queue[quiz.idx], w = cur.w, lang = wordLang(w);
  const pct = Math.round((quiz.idx / Math.max(1, quiz.queue.length)) * 100);
  const keys = ['A', 'B', 'C', 'D'];
  appEl.innerHTML = `<div class="quiz-wrap">
    <div class="prac-head"><button class="back-btn" id="qBack">✕</button><span class="p-title">第 ${quiz.idx + 1} / ${quiz.queue.length} 題</span><span></span></div>
    <div class="quiz-top"><div class="seg" id="qDirSeg"><div class="seg-thumb"></div><button data-val="toZh">外語 → 選中文</button><button data-val="toWord">中文 → 選外語</button></div></div>
    <div class="prog"><div style="width:${pct}%"></div></div>
    <div class="quiz-q">
      <span class="badge ${lang === 'ja' ? 'ja' : ''}">${esc(w.pos || (lang === 'ja' ? '日文' : '英文'))}</span>
      ${quiz.direction === 'toZh'
        ? `<div class="q-main">${esc(w.word)}</div>${w.reading ? `<div class="reading">${esc(w.reading)}</div>` : ''}<button class="speak-btn" id="qSpeak">🔊 聽發音</button>`
        : `<div class="q-main">${esc(w.zh)}</div>`}
    </div>
    <div class="quiz-opts">
      ${quiz.opts.map((o, i) => {
        let cls = 'quiz-opt';
        if (quiz.picked !== null) { if (o.correct) cls += ' correct'; else if (i === quiz.picked) cls += ' wrong'; }
        const label = quiz.direction === 'toZh' ? esc(o.w.zh) : `${esc(o.w.word)}${o.w.reading ? `（${esc(o.w.reading)}）` : ''}`;
        return `<button class="${cls}" data-qi="${i}" ${quiz.picked !== null ? 'disabled' : ''}><span class="opt-k">${keys[i]}</span><span>${label}</span></button>`;
      }).join('')}
    </div>
    ${quiz.picked !== null ? `<div class="quiz-fb">
      <div><b>${quiz.opts[quiz.picked]?.correct ? '✅ 答對了！' : '❌ 答錯了：'}</b> ${esc(w.word)} ＝ ${esc(w.zh)}</div>
      ${w.example_en ? `<div style="margin-top:4px;color:#dce3f2">「${esc(w.example_en)}」</div>` : ''}
      <button class="quiz-next" id="qNext">下一題 →</button>
    </div>` : ''}
  </div>`;

  document.getElementById('qBack').onclick = backToSet;
  bindSeg(document.getElementById('qDirSeg'), quiz.direction, (v) => { quiz.direction = v; prepareQuizOptions(); renderWordQuiz(); });
  const qs = document.getElementById('qSpeak');
  if (qs) qs.onclick = () => speak(w.reading || w.word, lang);
  appEl.querySelectorAll('[data-qi]').forEach((b) => {
    b.onclick = () => {
      const i = Number(b.dataset.qi);
      quiz.picked = i;
      const ok = quiz.opts[i].correct;
      if (!Array.isArray(quiz.missedKeys)) quiz.missedKeys = [];
      if (!ok) {
        if (!quiz.missedKeys.includes(cur.key)) quiz.missedKeys.push(cur.key);
        recordReview(cur.key, 0);
        quiz.queue.splice(Math.min(quiz.queue.length, quiz.idx + 3), 0, cur);
      } else {
        const missedInRound = quiz.missedKeys.includes(cur.key);
        const wasWrong = isWrongWord(state.words[cur.key]);
        recordReview(cur.key, 2, { keepWrong: missedInRound });
        if (wasWrong && !missedInRound) quiz.clearedCount = (quiz.clearedCount || 0) + 1;
      }
      speak(w.reading || w.word, lang);
      renderWordQuiz();
    };
  });
  const qn = document.getElementById('qNext');
  if (qn) qn.onclick = () => { quiz.idx++; prepareQuizOptions(); renderWordQuiz(); };
}

// ---------------- 頁面 3：🧱 積木打底 ／ 📖 進階文法 ／ 💡 核心寶典 ----------------
function grammarTopSwitchHtml(active) {
  return `<div class="filter-bar" style="margin-bottom:10px">
    <div class="seg" id="gramCoreSeg">
      <div class="seg-thumb"></div>
      <button data-val="blockList">🧱 積木打底</button>
      <button data-val="grammarFolders">📖 進階文法</button>
      <button data-val="coreList">💡 核心寶典</button>
    </div>
  </div>`;
}

function bindGrammarTopSwitch(active) {
  bindSeg(document.getElementById('gramCoreSeg'), active, (val) => {
    go('grammar', val, {});
  });
}

function renderGrammarFolders() {
  const folders = getGrammarFolders();
  const matches = (f, cat) => cat === 'all' || f.type === cat || f.lang === cat;

  appEl.innerHTML = `<div class="wrap">
    ${grammarTopSwitchHtml('grammarFolders')}
    <div class="filter-bar">
      <div class="seg" id="gFolderSeg">
        <div class="seg-thumb"></div>
        <button data-val="all">全部文法</button>
        <button data-val="en">🇺🇸 英文</button>
        <button data-val="ja">🇯🇵 日文</button>
        <button data-val="game">🎮 遊戲收錄</button>
      </div>
    </div>
    <div class="folder-grid" id="gFolderGrid">
      ${folders.map((f) => {
        const gItems = allGrammars().filter((g) => g.folder === f.name);
        const realCnt = gItems.reduce((acc, g) => acc + matchedVideoSentencesForGrammar(g).length, 0);
        return `
        <div class="folder-card ${matches(f, grammarCat) ? '' : 'hidden-card'}" data-gfolder="${esc(f.name)}" data-type="${f.type}" data-langs="${f.lang}">
          <div class="f-icon">${f.type === 'game' ? '🎮' : '📖'}</div>
          <div class="f-title">${esc(f.name)}</div>
          <div class="f-meta">${f.count} 條文法 · ${f.groups.size} 個卡集${realCnt ? ` · 🎬 ${realCnt} 句實戰` : ''}</div>
        </div>`;
      }).join('')}
    </div>
  </div>`;

  bindGrammarTopSwitch('grammarFolders');
  bindSeg(document.getElementById('gFolderSeg'), grammarCat, (v) => {
    grammarCat = v;
    applyFlipGrid('gFolderGrid', v);
  });
  appEl.querySelectorAll('[data-gfolder]').forEach((el) => {
    el.onclick = () => go('grammar', 'grammarFolderDetail', { folder: el.dataset.gfolder });
  });
}

// ---------------- 🧱 色塊積木基礎文法（9 單元 ＋ 拼積木過關測驗 ＋ 文法錯題本）----------------
function posLegendHtml() {
  return `<div class="pos-legend">
    <span class="pos-chip pos-n">🟦 名詞/代名詞</span>
    <span class="pos-chip pos-v">🟥 動詞</span>
    <span class="pos-chip pos-adj">🟩 形容詞</span>
    <span class="pos-chip pos-adv">🟧 副詞</span>
    <span class="pos-chip pos-func">⬜ 介系詞/功能詞</span>
  </div>`;
}

function renderBlockList() {
  const units = Array.isArray(window.BLOCK_UNITS) ? window.BLOCK_UNITS : [];
  const cleared = loadBlockCleared();
  const mistakes = loadGramMistakes();
  const stages = [];
  const stageMap = new Map();
  for (const u of units) {
    if (!stageMap.has(u.stage)) {
      const s = { name: u.stage, items: [] };
      stageMap.set(u.stage, s);
      stages.push(s);
    }
    stageMap.get(u.stage).items.push(u);
  }

  appEl.innerHTML = `<div class="wrap">
    ${grammarTopSwitchHtml('blockList')}
    ${posLegendHtml()}
    ${mistakes.length ? `<div class="q-list" style="margin-bottom:12px">
      <div class="q-row" id="openGramMistakes" style="border-color:#dc2626;background:rgba(127,29,29,0.25)">
        <div class="q-ico">🔥</div>
        <div class="q-info"><div class="q-title">文法錯題本（${mistakes.length} 題待加強）</div><div class="q-sub">自動收集你答錯的文法與拼句題，考前專攻</div></div>
        <div class="q-chev">›</div>
      </div>
    </div>` : ''}
    ${stages.map((st) => `
      <div class="sec-title"><span>${esc(st.name)}</span></div>
      <div class="q-list">
        ${st.items.map((u) => `
          <div class="q-row" data-bunit="${esc(u.id)}">
            <div class="q-ico" style="font-size:15px;font-weight:900;color:#93c5fd">${esc(u.id)}</div>
            <div class="q-info">
              <div class="q-title">${esc(u.title)} ${cleared[u.id] ? '<span class="unit-done">🏆 已通關</span>' : ''}</div>
              <div class="q-sub">${esc(u.oneLiner.slice(0, 38))}…</div>
            </div>
            <div class="q-chev">›</div>
          </div>`).join('')}
      </div>`).join('')}
  </div>`;

  bindGrammarTopSwitch('blockList');
  const om = document.getElementById('openGramMistakes');
  if (om) om.onclick = () => go('grammar', 'gramMistakes', {});
  appEl.querySelectorAll('[data-bunit]').forEach((el) => {
    el.onclick = () => go('grammar', 'blockUnit', { id: el.dataset.bunit });
  });
}

function renderBlockUnit() {
  const u = (window.BLOCK_UNITS || []).find((x) => x.id === nav.params.id);
  if (!u) return go('grammar', 'blockList', {});
  const cleared = loadBlockCleared()[u.id];

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav">
      <button class="back-btn" id="buBack">← 返回積木路線圖</button>
      ${cleared ? '<span class="unit-done">🏆 已通關</span>' : `<span class="muted">${esc(u.id)}</span>`}
    </div>

    <h1 style="margin:4px 0 10px;font-size:21px;font-weight:800">${esc(u.id)} · ${esc(u.title)}</h1>

    <div class="wcard" style="border-color:#2f4370;background:#161f33">
      <div style="font-size:12px;font-weight:800;color:#93c5fd;margin-bottom:4px">① 一句話秒懂</div>
      <div style="font-size:15px;line-height:1.6;color:#eef1f7">${esc(u.oneLiner)}</div>
    </div>

    ${u.trap ? `<div class="wcard" style="border-color:rgba(217,119,6,0.55);background:rgba(120,53,15,0.18)">
      <div style="font-size:12px;font-weight:800;color:#fcd34d;margin-bottom:4px">⚠️ 實戰地雷（台灣人最常踩的坑）</div>
      <div style="font-size:14px;line-height:1.6;color:#fef3c7">${esc(u.trap)}</div>
    </div>` : ''}

    <div class="wcard">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">
        <span style="font-size:12px;font-weight:800;color:#93c5fd">② 積木公式（記住色塊順序）</span>
        <span style="font-size:11px;color:#9aa3b8">🟦名詞 🟥動詞 🟩形容詞 🟧副詞 ⬜功能詞</span>
      </div>
      <div class="block-row">
        ${u.formula.map((b) => (b.pos === 'sep' ? `<span class="blk-sep">${esc(b.text)}</span>` : `<span class="blk pos-${b.pos}" style="cursor:default">${esc(b.text)}</span>`)).join('')}
      </div>
    </div>

    <div class="wcard">
      <div style="font-size:12px;font-weight:800;color:#93c5fd;margin-bottom:8px">③ 台詞拆解（點任何色塊看意思、可一鍵收進單字本）</div>
      ${u.lines.map((line, li) => {
        const fullSent = line.tokens.map((t) => t.w).join(' ');
        return `<div style="margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #242c3f">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span class="muted">${esc(line.zh)}</span>
            <button class="sm-btn" data-say="${esc(fullSent)}" data-lang="en">🔊 唸整句</button>
          </div>
          <div class="block-row">
            ${line.tokens.map((t, ti) => `<button class="blk pos-${t.pos}" data-tok="${li}:${ti}">${esc(t.w)}</button>`).join('')}
          </div>
          <div id="tokPop_${li}"></div>
        </div>`;
      }).join('')}
    </div>

    <div class="set-actions" style="margin-top:8px">
      <button class="action-tile" id="buStartQuiz" style="border-color:#3b82f6;background:#1a2748">
        <div class="a-ico">🧩</div>
        <div><div class="a-name">④ 迷你過關測驗（${u.quizzes.length} 題實戰演練）</div><div class="a-desc">實戰地雷抓錯、固定搭檔填空＋拼積木，過關即點亮徽章！</div></div>
      </button>
    </div>
  </div>`;

  document.getElementById('buBack').onclick = () => go('grammar', 'blockList', {});
  appEl.querySelectorAll('[data-say]').forEach((b) => { b.onclick = () => speak(b.dataset.say, 'en'); });
  appEl.querySelectorAll('[data-tok]').forEach((btn) => {
    btn.onclick = () => {
      const [li, ti] = btn.dataset.tok.split(':').map(Number);
      const line = u.lines[li], tok = line.tokens[ti];
      const meta = (window.POS_META || {})[tok.pos] || { label: '單字' };
      const fullSent = line.tokens.map((t) => t.w).join(' ');
      speak(tok.w, 'en');
      const pop = document.getElementById(`tokPop_${li}`);
      pop.innerHTML = `<div class="token-pop">
        <div><span class="pos-chip pos-${tok.pos}">${esc(meta.label)}</span> <b>${esc(tok.w)}</b> — ${esc(tok.zh)}</div>
        <button class="sm-btn" id="addTokBtn_${li}" style="background:#2563eb;border-color:#2563eb;color:#fff;flex-shrink:0">＋單字本</button>
      </div>`;
      document.getElementById(`addTokBtn_${li}`).onclick = () => {
        const cleanW = tok.w.replace(/[^a-zA-Z']/g, '').toLowerCase();
        if (!cleanW) return;
        if (!state.words[cleanW]) {
          state.words[cleanW] = {
            word: cleanW, lang: 'en', reading: '', phonetic: '', pos: meta.label,
            zh: tok.zh, explain_zh: `來自基礎文法 ${u.id}：${u.title}`,
            example_en: fullSent, example_zh: line.zh,
            examples: [{ text: fullSent, zh: line.zh, source: `🧱 ${u.id} ${u.title}`, t: null }],
            episodeId: null, episodeTitle: `🧱 ${u.id} ${u.title}`, url: '', t: null,
            origin: 'manual', addedAt: Date.now(), updatedAt: Date.now(),
            srs: { box: 0, due: Date.now(), reviews: 0, lapses: 0 },
          };
          saveLocal();
          syncWithHub(true);
          showToast(`✅ 已將「${cleanW}」加入單字本！`);
        } else {
          showToast(`「${cleanW}」已經在單字本裡了`);
        }
      };
    };
  });
  document.getElementById('buStartQuiz').onclick = () => {
    bQuiz = { unit: u, idx: 0, wrongCnt: 0, pickedIdx: null, tray: [], pool: [], choiceOpts: [], checked: null };
    prepareBlockQuizStep();
    go('grammar', 'blockQuiz', { id: u.id });
  };
}

let bQuiz = { unit: null, idx: 0, wrongCnt: 0, pickedIdx: null, tray: [], pool: [], choiceOpts: [], checked: null };

function prepareBlockQuizStep() {
  bQuiz.pickedIdx = null;
  bQuiz.tray = [];
  bQuiz.checked = null;
  bQuiz.choiceOpts = [];
  const q = bQuiz.unit && bQuiz.unit.quizzes[bQuiz.idx];
  if (q && q.type === 'build') {
    bQuiz.pool = shuffle(q.blocks.map((b, i) => ({ ...b, uid: i })));
  } else {
    bQuiz.pool = [];
  }
  if (q && q.type === 'choice') {
    bQuiz.choiceOpts = shuffle((q.opts || []).map((text, idx) => ({ text, correct: idx === q.ans })));
  }
}

function makeSentenceBoxHtml(topicLabel) {
  return `<div class="wcard" style="text-align:left;margin:16px 0;border-color:#2f4370;background:#151d30">
    <div style="font-size:13px;font-weight:800;color:#93c5fd;margin-bottom:6px">🗣️ 趁熱打鐵：用「${esc(topicLabel)}」自己造一句話！</div>
    <input type="text" id="outputSentInput" class="search" style="margin-bottom:8px" placeholder="寫一句跟生活或遊戲有關的句子…">
    <button class="sm-btn" id="copyOutputCheck" style="width:100%;padding:9px;background:#2563eb;border-color:#2563eb;color:#fff;font-weight:700">📋 複製我的造句，貼給 AI 幫我批改</button>
  </div>`;
}

function bindMakeSentenceBox(topicLabel) {
  const btn = document.getElementById('copyOutputCheck');
  if (!btn) return;
  btn.onclick = () => {
    const val = (document.getElementById('outputSentInput')?.value || '').trim();
    const prompt = val
      ? `我剛剛複習完文法「${topicLabel}」，自己試著造了這一句：\n「${val}」\n\n請用繁體中文幫我批改：\n1. 文法或語序有沒有錯？\n2. 怎麼改會更像母語者的自然口語？`
      : `我剛剛複習完文法「${topicLabel}」，請出 1 個生活或遊戲情境，引導我用這個文法造一句話並幫我批改！`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(prompt).then(
        () => showToast('✅ 已複製！直接貼給 Gemini／ChatGPT 幫你批改'),
        () => promptFallbackCopy(prompt),
      );
    } else {
      promptFallbackCopy(prompt);
    }
  };
}

function renderBlockQuiz() {
  const u = bQuiz.unit;
  if (!u) return go('grammar', 'blockList', {});
  const backUnit = () => go('grammar', 'blockUnit', { id: u.id });

  if (bQuiz.idx >= u.quizzes.length) {
    const cleared = loadBlockCleared();
    cleared[u.id] = Date.now();
    saveBlockCleared(cleared);
    appEl.innerHTML = `<div class="wrap">
      <div class="prac-head"><button class="back-btn" id="bqExit">✕</button><span class="p-title">${esc(u.id)} 通關！</span><span></span></div>
      <div class="empty" style="padding-top:20px">
        <div class="emoji">🏆</div>
        <h2>${esc(u.id)} · ${esc(u.title)} 過關！</h2>
        <p>${bQuiz.wrongCnt ? `過程中有 ${bQuiz.wrongCnt} 題答錯，已自動收進「🔥 文法錯題本」方便複習。` : '全對一次通關，太強了！'}</p>
        ${makeSentenceBoxHtml(`${u.id} ${u.title}`)}
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn-pri" id="bqList">繼續下一單元 →</button>
          <button class="btn-pri" style="background:#273045" id="bqBack">回本單元</button>
        </div>
      </div>
    </div>`;
    bindMakeSentenceBox(`${u.id} ${u.title}`);
    document.getElementById('bqExit').onclick = backUnit;
    document.getElementById('bqBack').onclick = backUnit;
    document.getElementById('bqList').onclick = () => go('grammar', 'blockList', {});
    return;
  }

  const q = u.quizzes[bQuiz.idx];
  const pct = Math.round((bQuiz.idx / u.quizzes.length) * 100);

  if (q.type === 'pick') {
    const rawSent = q.tokens.map((t) => t.w).join(' ');
    const showFix = q.speakText && q.speakText.trim() !== rawSent.trim();
    appEl.innerHTML = `<div class="quiz-wrap">
      <div class="prac-head"><button class="back-btn" id="bqExit">✕</button><span class="p-title">${esc(u.id)} 實戰抓錯 ${bQuiz.idx + 1} / ${u.quizzes.length}</span><span></span></div>
      <div class="prog"><div style="width:${pct}%"></div></div>
      <div class="quiz-q">
        <div style="font-size:17px;font-weight:800">${esc(q.prompt)}</div>
        <div class="phonetic" style="margin-top:6px">${esc(q.zh)}</div>
        <div class="block-row" style="justify-content:center;margin-top:16px">
          ${q.tokens.map((t, i) => {
            let cls = 'blk pos-func';
            let extraStyle = '';
            if (bQuiz.pickedIdx !== null) {
              if (i === q.ansIndex) {
                cls = `blk pos-${t.pos}`;
                extraStyle = 'box-shadow:0 0 0 2px #4ade80;';
              } else if (i === bQuiz.pickedIdx) {
                cls = 'blk pos-v';
                extraStyle = 'opacity:0.75;text-decoration:line-through;';
              }
            }
            return `<button class="${cls}" style="${extraStyle}" data-pick="${i}" ${bQuiz.pickedIdx !== null ? 'disabled' : ''}>${esc(t.w)}</button>`;
          }).join('')}
        </div>
      </div>
      ${bQuiz.pickedIdx !== null ? `<div class="quiz-fb">
        <div><b>${bQuiz.pickedIdx === q.ansIndex ? '✅ 抓到了！答對！' : '❌ 答錯了，已收進文法錯題本：'}</b></div>
        ${showFix ? `<div style="margin-top:4px;font-weight:700;color:#86efac">✅ 正確說法：${esc(q.speakText)}</div>` : ''}
        <div style="margin-top:4px">${esc(q.explain)}</div>
        <button class="quiz-next" id="bqNext">下一題 →</button>
      </div>` : ''}
    </div>`;

    document.getElementById('bqExit').onclick = backUnit;
    appEl.querySelectorAll('[data-pick]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.pick);
        bQuiz.pickedIdx = i;
        const speakStr = q.speakText || rawSent;
        if (i !== q.ansIndex) {
          bQuiz.wrongCnt++;
          const ansDesc = showFix
            ? `${q.speakText}（需修正：${q.tokens[q.ansIndex].w}）`
            : `${rawSent}（答案：${q.tokens[q.ansIndex].w}）`;
          addGramMistake({ unit: `${u.id} ${u.title}`, prompt: q.prompt, answer: ansDesc, explain: q.explain });
        }
        speak(speakStr, 'en');
        renderBlockQuiz();
      };
    });
    const n = document.getElementById('bqNext');
    if (n) n.onclick = () => { bQuiz.idx++; prepareBlockQuizStep(); renderBlockQuiz(); };
    return;
  }

  if (q.type === 'choice') {
    const keys = ['A', 'B', 'C', 'D'];
    const opts = bQuiz.choiceOpts || [];
    const correctOpt = opts.find((o) => o.correct) || { text: '' };
    const pickedOpt = bQuiz.pickedIdx !== null ? opts[bQuiz.pickedIdx] : null;
    appEl.innerHTML = `<div class="quiz-wrap">
      <div class="prac-head"><button class="back-btn" id="bqExit">✕</button><span class="p-title">${esc(u.id)} 實戰選擇 ${bQuiz.idx + 1} / ${u.quizzes.length}</span><span></span></div>
      <div class="prog"><div style="width:${pct}%"></div></div>
      <div class="quiz-q">
        <div style="font-size:18px;font-weight:800;line-height:1.5">${esc(q.prompt)}</div>
        <div class="phonetic" style="margin-top:6px">${esc(q.zh)}</div>
      </div>
      <div class="quiz-opts">
        ${opts.map((o, i) => {
          let cls = 'quiz-opt';
          if (bQuiz.pickedIdx !== null) {
            if (o.correct) cls += ' correct';
            else if (i === bQuiz.pickedIdx) cls += ' wrong';
          }
          return `<button class="${cls}" data-bchoice="${i}" ${bQuiz.pickedIdx !== null ? 'disabled' : ''}>
            <span class="opt-k">${keys[i] || i + 1}</span>
            <span>${esc(o.text)}</span>
          </button>`;
        }).join('')}
      </div>
      ${bQuiz.pickedIdx !== null ? `<div class="quiz-fb">
        <div><b>${pickedOpt && pickedOpt.correct ? '✅ 答對了！' : '❌ 答錯了，已收進文法錯題本：'}</b></div>
        ${q.speakText ? `<div style="margin-top:4px;font-weight:700;color:#86efac">🔊 ${esc(q.speakText)}</div>` : ''}
        <div style="margin-top:4px">${esc(q.explain)}</div>
        <button class="quiz-next" id="bqNext">下一題 →</button>
      </div>` : ''}
    </div>`;

    document.getElementById('bqExit').onclick = backUnit;
    appEl.querySelectorAll('[data-bchoice]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.bchoice);
        bQuiz.pickedIdx = i;
        const chosen = opts[i];
        const speakStr = q.speakText || correctOpt.text;
        if (!chosen || !chosen.correct) {
          bQuiz.wrongCnt++;
          addGramMistake({
            unit: `${u.id} ${u.title}`,
            prompt: `${q.prompt}（${q.zh}）`,
            answer: q.speakText || correctOpt.text,
            explain: q.explain,
          });
        }
        speak(speakStr, 'en');
        renderBlockQuiz();
      };
    });
    const n = document.getElementById('bqNext');
    if (n) n.onclick = () => { bQuiz.idx++; prepareBlockQuizStep(); renderBlockQuiz(); };
    return;
  }

  // build 題型：點打散積木拼出正確語序
  const usedIds = new Set(bQuiz.tray.map((x) => x.uid));
  const correctSent = q.blocks.map((b) => b.w).join(' ');

  appEl.innerHTML = `<div class="quiz-wrap">
    <div class="prac-head"><button class="back-btn" id="bqExit">✕</button><span class="p-title">${esc(u.id)} 拼積木 ${bQuiz.idx + 1} / ${u.quizzes.length}</span><span></span></div>
    <div class="prog"><div style="width:${pct}%"></div></div>
    <div class="quiz-q">
      <div style="font-size:17px;font-weight:800">${esc(q.prompt)}</div>
      <div class="phonetic" style="margin-top:4px">${esc(q.zh)}</div>
    </div>
    <div class="build-tray ${bQuiz.checked === true ? 'ok' : bQuiz.checked === false ? 'no' : ''}" id="bTray">
      ${bQuiz.tray.length
        ? bQuiz.tray.map((b, i) => `<button class="blk pos-${b.pos}" data-rm="${i}" ${bQuiz.checked !== null ? 'disabled' : ''}>${esc(b.w)}</button>`).join('')
        : '<span class="muted" style="font-size:13px">點擊下方色塊積木依序拼成句子…</span>'}
    </div>
    <div class="block-row" style="justify-content:center;margin-bottom:14px">
      ${bQuiz.pool.map((b) => `<button class="blk pos-${b.pos} ${usedIds.has(b.uid) ? 'used' : ''}" data-add="${b.uid}" ${bQuiz.checked !== null ? 'disabled' : ''}>${esc(b.w)}</button>`).join('')}
    </div>
    ${bQuiz.checked === null ? `<button class="quiz-next" id="bqCheck" ${bQuiz.tray.length < q.blocks.length ? 'disabled' : ''} style="${bQuiz.tray.length < q.blocks.length ? 'opacity:.45' : ''}">檢查答案</button>` : `
      <div class="quiz-fb">
        <div><b>${bQuiz.checked ? '✅ 拼對了！' : '❌ 順序不對，已收進文法錯題本：'}</b></div>
        <div style="margin-top:4px;font-weight:700;color:#fff">${esc(correctSent)}</div>
        <div style="margin-top:4px">${esc(q.explain)}</div>
        <button class="quiz-next" id="bqNext">下一題 →</button>
      </div>`}
  </div>`;

  document.getElementById('bqExit').onclick = backUnit;
  appEl.querySelectorAll('[data-add]').forEach((btn) => {
    btn.onclick = () => {
      const uid = Number(btn.dataset.add);
      const item = bQuiz.pool.find((x) => x.uid === uid);
      if (item) { bQuiz.tray.push(item); renderBlockQuiz(); }
    };
  });
  appEl.querySelectorAll('[data-rm]').forEach((btn) => {
    btn.onclick = () => { bQuiz.tray.splice(Number(btn.dataset.rm), 1); renderBlockQuiz(); };
  });
  const ck = document.getElementById('bqCheck');
  if (ck) {
    ck.onclick = () => {
      const userSent = bQuiz.tray.map((x) => x.w).join(' ');
      bQuiz.checked = userSent === correctSent;
      if (!bQuiz.checked) {
        bQuiz.wrongCnt++;
        addGramMistake({ unit: `${u.id} ${u.title}`, prompt: q.prompt, answer: correctSent, explain: q.explain });
      }
      speak(correctSent, 'en');
      renderBlockQuiz();
    };
  }
  const n = document.getElementById('bqNext');
  if (n) n.onclick = () => { bQuiz.idx++; prepareBlockQuizStep(); renderBlockQuiz(); };
}

function renderGramMistakes() {
  const list = loadGramMistakes();
  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav">
      <button class="back-btn" id="gmBack">← 返回積木文法</button>
      <span class="muted">共 ${list.length} 題</span>
    </div>
    <h1 style="margin:4px 0 12px;font-size:20px;font-weight:800">🔥 文法錯題本</h1>
    ${list.length ? list.map((m, i) => `<div class="wcard">
      <div class="top"><span class="wrong-tag">${esc(m.unit || '文法錯題')}</span></div>
      <div class="zh" style="font-weight:700;margin-top:6px">${esc(m.prompt || m.q || '')}</div>
      <div class="g-formula" style="color:#86efac">正確：${esc(m.answer || '')}</div>
      <div class="muted">${esc(m.explain || '')}</div>
      <div class="foot">
        <button class="sm-btn" data-say="${esc(m.answer || '')}" data-lang="${/[\u3040-\u30FF]/.test(m.answer || '') ? 'ja' : 'en'}">🔊 聽正確句</button>
        <button class="sm-btn" data-rmm="${i}">✅ 我弄懂了</button>
      </div>
    </div>`).join('') : '<div class="empty"><div class="emoji">🎉</div><h2>文法錯題本已經清空！</h2></div>'}
  </div>`;

  document.getElementById('gmBack').onclick = () => go('grammar', 'blockList', {});
  appEl.querySelectorAll('[data-say]').forEach((b) => { b.onclick = () => speak(b.dataset.say, b.dataset.lang); });
  appEl.querySelectorAll('[data-rmm]').forEach((b) => {
    b.onclick = () => { removeGramMistake(Number(b.dataset.rmm)); renderGramMistakes(); };
  });
}

// ---------------- 核心字圖解（列表 → 詳細圖解＋實戰句 → 圖像直覺測驗）----------------
function allCoreConcepts() {
  const list = Array.isArray(window.CORE_CONCEPTS) ? window.CORE_CONCEPTS : [];
  return list.filter((c) => langFilter === 'all' || c.lang === langFilter);
}

function matchedSentencesForCore(c) {
  const out = [];
  const seen = new Set();
  if (!Array.isArray(c.patterns)) return out;
  for (const s of allCapturedSentences()) {
    if (s.lang !== c.lang) continue;
    if (c.patterns.some((p) => p.test(s.text))) {
      const k = normSent(s.text);
      if (k && !seen.has(k)) { seen.add(k); out.push(s); }
      if (out.length >= 8) break;
    }
  }
  return out;
}

function coreGroupOf(c) {
  if (c.cat === 'verb' || c.cat === 'prep' || c.cat === 'ja-verb') return 'core';
  return c.cat; // 'chunk' | 'root' | 'tone' | 'listen'
}

const CORE_CAT_LABEL = {
  verb: '🎯 萬用動詞',
  prep: '🎯 核心介系詞',
  'ja-verb': '🎯 日文核心字',
  chunk: '🧩 萬用語塊',
  root: '🌱 字根字首',
  tone: '🎭 語氣副詞',
  listen: '🔊 聽力連音',
};

const CORE_CLEARED_KEY = 'studyHubCoreClearedV1';
function loadCoreCleared() {
  try { return JSON.parse(localStorage.getItem(CORE_CLEARED_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function saveCoreCleared(map) {
  try { localStorage.setItem(CORE_CLEARED_KEY, JSON.stringify(map)); } catch (e) { /* ignore */ }
}

function getCoreTriggers(c) {
  if (Array.isArray(c.triggers) && c.triggers.length) return c.triggers;
  if (!Array.isArray(c.quizzes) || !c.quizzes.length) return [];
  return c.quizzes.map((q) => {
    const right = q.opts[q.ans] || q.opts[0];
    const wrong = q.opts.find((_, idx) => idx !== q.ans) || q.opts[1] || '';
    const speakStr = q.q.includes('___') ? q.q.replace('___', right) : right;
    return {
      scene: `${q.q}${q.zh ? `（${q.zh}）` : ''}`,
      opts: [right, wrong].filter(Boolean),
      ans: 0,
      speak: speakStr.replace(/「.*?」/g, '').trim() || right,
      explain: q.explain,
    };
  });
}

function renderCoreList() {
  const items = allCoreConcepts();
  const cleared = loadCoreCleared();
  const matches = (c, cat) => cat === 'all' || coreGroupOf(c) === cat;

  appEl.innerHTML = `<div class="wrap">
    ${grammarTopSwitchHtml('coreList')}
    <div class="filter-bar">
      <div class="seg" id="coreCatSeg">
        <div class="seg-thumb"></div>
        <button data-val="all">全部 (${items.length})</button>
        <button data-val="core">🎯 核心字</button>
        <button data-val="chunk">🧩 語塊</button>
        <button data-val="root">🌱 字根</button>
        <button data-val="tone">🎭 語氣</button>
        <button data-val="listen">🔊 連音</button>
      </div>
    </div>
    <div class="folder-grid" id="coreGrid">
      ${items.map((c) => {
        const realCnt = matchedSentencesForCore(c).length;
        const grp = coreGroupOf(c);
        return `<div class="core-card folder-card ${matches(c, coreCat) ? '' : 'hidden-card'}" data-coreid="${esc(c.id)}" data-type="${grp}" data-langs="${c.lang}">
          <div class="core-svg">${c.svg}</div>
          <div class="core-word">${esc(c.word)} ${cleared[c.id] ? '<span style="font-size:13px">🏆</span>' : ''}</div>
          <div class="core-ess">${esc(c.essence)}</div>
          <div class="f-meta">${c.lang === 'ja' ? '🇯🇵' : '🇺🇸'} ${CORE_CAT_LABEL[c.cat] || ''}${realCnt ? ` · 🎬 ${realCnt} 句` : ''}</div>
        </div>`;
      }).join('')}
    </div>
  </div>`;

  bindGrammarTopSwitch('coreList');
  bindSeg(document.getElementById('coreCatSeg'), coreCat, (v) => {
    coreCat = v;
    applyFlipGrid('coreGrid', v);
  });
  appEl.querySelectorAll('[data-coreid]').forEach((el) => {
    el.onclick = () => go('grammar', 'coreDetail', { id: el.dataset.coreid });
  });
}

function renderCoreDetail() {
  const c = (window.CORE_CONCEPTS || []).find((x) => x.id === nav.params.id);
  if (!c) return go('grammar', 'coreList', {});
  const realExs = matchedSentencesForCore(c);
  const triggers = getCoreTriggers(c);
  const clearedMap = loadCoreCleared();

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav">
      <button class="back-btn" id="cdBack">← 返回核心寶典</button>
      ${clearedMap[c.id]
        ? '<span class="unit-done">🏆 肌肉記憶已點亮</span>'
        : `<span class="badge ${c.lang === 'ja' ? 'ja' : ''}" style="margin:0">${c.lang === 'ja' ? '🇯🇵' : '🇺🇸'} ${CORE_CAT_LABEL[c.cat] || '核心概念'}</span>`}
    </div>

    <div class="core-hero">
      <div class="core-step-pill">① 🎬 體感畫面卡（看動作，不死背翻譯）</div>
      <div class="core-svg">${c.svg}</div>
      <div class="ch-word">${esc(c.word)} <button class="sm-btn" data-say="${esc(c.word.replace(/（.*?）|〜/g, ''))}" data-lang="${c.lang}">🔊</button></div>
      ${c.bodyCue ? `<div class="core-body-cue">${esc(c.bodyCue)}</div>` : ''}
      <div class="ch-ess">核心畫面：${esc(c.essence)}</div>
      <div class="ch-exp">${esc(c.explain)}</div>
    </div>

    <div class="sec-title"><span>② 🧩 高頻語塊組（綁定情境一起記）</span></div>
    ${c.usages.map((u, ui) => {
      const chunkKey = u.phrase.replace(/（.*?）|\(.*?\)/g, '').split('/')[0].trim().toLowerCase();
      const inDeck = !!(chunkKey && (state.words[chunkKey] || state.known[chunkKey]));
      return `<div class="wcard">
        <div class="top">
          <span class="w" style="font-size:17px">${esc(u.phrase)}</span>
          <button class="sm-btn" data-say="${esc(u.phrase.replace(/（.*?）/g, ''))}" data-lang="${c.lang}">🔊</button>
          <span style="margin-left:auto;font-weight:700;color:#86efac">${esc(u.zh)}</span>
        </div>
        <div class="usage-why">💡 畫面連結：${esc(u.why)}</div>
        <div class="g-ex">
          <div><div>${esc(u.example)}</div><div class="muted">${esc(u.exZh)}</div></div>
          <button class="sm-btn" data-say="${esc(u.example)}" data-lang="${c.lang}">🔊</button>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:8px">
          <button class="sm-btn" data-addchunk="${ui}" style="${inDeck ? 'opacity:.7' : 'background:#1e3a8a;border-color:#3b82f6;color:#dbeafe;font-weight:700'}">${inDeck ? '✅ 已在單字本' : '＋ 收進單字卡'}</button>
        </div>
      </div>`;
    }).join('')}

    ${triggers.length ? `
      <div class="sec-title"><span>③ ⚡ 觸發式情境快測（二選一建立直覺）</span></div>
      <div class="trigger-box" id="coreTriggerBox"></div>
    ` : ''}

    ${realExs.length ? `
      <div class="sec-title"><span>🎬 你看過的影片／遊戲裡也用到了「${esc(c.word)}」</span></div>
      <div class="scene-box" style="margin-top:0">
        ${realExs.map((ex) => {
          const link = sceneUrl(ex.episodeId, ex.url, ex.t);
          return `<div class="g-ex real">
            <div class="${link ? 'scene-jump' : ''}" ${link ? `data-jump="${esc(link)}"` : ''} style="flex:1;padding:2px 4px">
              <div>「${esc(ex.text)}」${link ? `<span class="jump-hint">▶ 看原片${ex.t != null ? ' ' + fmtTime(ex.t) : ''}</span>` : ''}</div>
              ${ex.zh ? `<div class="muted">${esc(ex.zh)}</div>` : ''}
              ${ex.source ? `<div class="muted" style="font-size:11px">📂 ${esc(ex.source)}${ex.t != null ? ' · ⏱ ' + fmtTime(ex.t) : ''}</div>` : ''}
            </div>
            <button class="sm-btn" data-say="${esc(ex.text)}" data-lang="${c.lang}">🔊</button>
          </div>`;
        }).join('')}
      </div>` : ''}
  </div>`;

  document.getElementById('cdBack').onclick = () => go('grammar', 'coreList', {});
  appEl.querySelectorAll('[data-say]').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); speak(b.dataset.say, b.dataset.lang); }; });
  appEl.querySelectorAll('[data-jump]').forEach((el) => { el.onclick = (e) => { e.stopPropagation(); jumpToScene(el.dataset.jump); }; });

  // 一鍵將核心語塊收進單字卡本（💡 核心寶典 資料夾）
  appEl.querySelectorAll('[data-addchunk]').forEach((btn) => {
    btn.onclick = () => {
      const u = c.usages[Number(btn.dataset.addchunk)];
      if (!u) return;
      const cleanPhrase = u.phrase.replace(/（.*?）|\(.*?\)/g, '').split('/')[0].trim();
      const key = cleanPhrase.toLowerCase();
      if (!key) return;
      if (state.words[key]) {
        showToast(`「${cleanPhrase}」已經在單字本裡了`);
        return;
      }
      const now = Date.now();
      state.words[key] = {
        word: cleanPhrase,
        lang: c.lang,
        reading: '',
        phonetic: '',
        pos: 'phr.',
        zh: u.zh,
        explain_zh: `💡 ${c.word} 核心畫面：${u.why}`,
        example_en: u.example,
        example_zh: u.exZh,
        examples: u.example ? [{ text: u.example, zh: u.exZh || '', source: `💡 核心寶典 · ${c.word}`, t: null }] : [],
        episodeId: null,
        episodeTitle: '💡 核心寶典',
        url: '',
        t: null,
        origin: 'manual',
        addedAt: now,
        updatedAt: now,
        srs: { box: 0, due: now, reviews: 0, lapses: 0 },
      };
      if (state.known && state.known[key]) delete state.known[key];
      if (state.deleted && state.deleted[key]) delete state.deleted[key];
      saveLocal();
      syncWithHub(true);
      btn.textContent = '✅ 已在單字本';
      btn.style.cssText = 'opacity:.7';
      showToast(`✅ 已將語塊「${cleanPhrase}」收進「💡 核心寶典」單字本！`);
    };
  });

  // 內嵌互動式「觸發式情境二選一」
  const tBox = document.getElementById('coreTriggerBox');
  if (tBox && triggers.length) {
    let tIdx = 0;
    let tPicked = null;
    let tRightCnt = 0;
    let tOpts = [];

    const prepStep = () => {
      tPicked = null;
      const item = triggers[tIdx];
      tOpts = item ? shuffle(item.opts.map((text, idx) => ({ text, correct: idx === item.ans }))) : [];
    };

    const paintTrigger = () => {
      if (tIdx >= triggers.length) {
        const cm = loadCoreCleared();
        cm[c.id] = Date.now();
        saveCoreCleared(cm);
        tBox.innerHTML = `<div style="text-align:center;padding:8px 4px">
          <div style="font-size:32px;margin-bottom:4px">🏆</div>
          <div style="font-size:16px;font-weight:800;color:#86efac">「${esc(c.word)}」肌肉記憶已點亮！</div>
          <div class="muted" style="margin:4px 0 12px">答對 ${tRightCnt} / ${triggers.length} 題情境觸發測驗</div>
          <button class="sm-btn" id="tRestart" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:8px 16px;font-weight:700">🔁 再測一次加深印象</button>
        </div>`;
        tBox.querySelector('#tRestart').onclick = () => { tIdx = 0; tRightCnt = 0; prepStep(); paintTrigger(); };
        return;
      }

      const item = triggers[tIdx];
      const keys = ['A', 'B', 'C', 'D'];
      const chosen = tPicked !== null ? tOpts[tPicked] : null;
      tBox.innerHTML = `
        <div class="trigger-head">
          <span class="core-step-pill" style="margin:0">⚡ 情境反應 ${tIdx + 1} / ${triggers.length}</span>
          <span class="muted" style="font-size:12px">憑體感秒選</span>
        </div>
        <div class="trigger-scene">${esc(item.scene)}</div>
        <div class="trigger-opts">
          ${tOpts.map((o, i) => {
            let cls = 'trigger-opt';
            if (tPicked !== null) {
              if (o.correct) cls += ' correct';
              else if (i === tPicked) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-ti="${i}" ${tPicked !== null ? 'disabled' : ''}>
              <span class="opt-k">${keys[i] || i + 1}</span>
              <span>${esc(o.text)}</span>
            </button>`;
          }).join('')}
        </div>
        ${tPicked !== null ? `<div class="quiz-fb" style="margin-top:10px">
          <div><b>${chosen && chosen.correct ? '✅ 反應超快！答對了！' : '❌ 差一點，記住這個畫面：'}</b></div>
          ${item.speak ? `<div style="margin-top:4px;font-weight:700;color:#86efac">🔊 ${esc(item.speak)}</div>` : ''}
          <div style="margin-top:4px">${esc(item.explain)}</div>
          <button type="button" class="quiz-next" id="tNext">${tIdx + 1 < triggers.length ? '下一題情境 →' : '完成並點亮徽章 🏆'}</button>
        </div>` : ''}`;

      tBox.querySelectorAll('[data-ti]').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.ti);
          tPicked = i;
          if (tOpts[i] && tOpts[i].correct) tRightCnt++;
          const rightText = (tOpts.find((o) => o.correct) || {}).text || '';
          speak(item.speak || rightText, c.lang);
          paintTrigger();
        };
      });
      const tn = tBox.querySelector('#tNext');
      if (tn) tn.onclick = () => { tIdx++; prepStep(); paintTrigger(); };
    };

    prepStep();
    paintTrigger();
  }
}

function renderGrammarFolderDetail() {
  const fn = nav.params.folder;
  const items = allGrammars().filter((g) => g.folder === fn);
  // 依「主題級別或收錄日期」拆成不同卡集
  const groups = new Map();
  for (const g of items) {
    const key = g.addedAt ? prettyDay(dateKeyOf(g.addedAt)) : (g.level || '核心文法');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(g);
  }

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav"><button class="back-btn" id="gfBack">← 返回文法資料夾</button></div>
    <div class="folder-hero">
      <div class="big-ico">📖</div>
      <h1>${esc(fn)}</h1>
      <div class="sub">${items.length} 條文法 · 可整份一起練或分卡集練</div>
    </div>
    <div class="q-list">
      <div class="q-row primary" data-gset="__all__">
        <div class="q-ico">📦</div>
        <div class="q-info"><div class="q-title">整份文法一起練</div><div class="q-sub">文法學習集 · 全部 ${items.length} 條文法</div></div>
        <div class="q-chev">›</div>
      </div>
      <div class="sec-title" style="margin-top:12px"><span>📑 依主題／日期分開練習</span></div>
      ${[...groups.entries()].map(([k, arr]) => `
        <div class="q-row" data-gset="${esc(k)}">
          <div class="q-ico">📖</div>
          <div class="q-info"><div class="q-title">${esc(k)}</div><div class="q-sub">文法學習集 · ${arr.length} 條文法</div></div>
          <div class="q-chev">›</div>
        </div>`).join('')}
    </div>
  </div>`;

  document.getElementById('gfBack').onclick = () => go('grammar', 'grammarFolders', {});
  appEl.querySelectorAll('[data-gset]').forEach((el) => {
    el.onclick = () => go('grammar', 'grammarSet', { folder: fn, group: el.dataset.gset });
  });
}

function renderGrammarSet() {
  const fn = nav.params.folder, grp = nav.params.group;
  let items = allGrammars().filter((g) => g.folder === fn);
  if (grp && grp !== '__all__') {
    items = items.filter((g) => (g.addedAt ? prettyDay(dateKeyOf(g.addedAt)) : (g.level || '核心文法')) === grp);
  }
  const title = grp === '__all__' ? `${fn}（整份）` : `${fn} · ${grp}`;
  const quizCount = items.reduce((acc, g) => acc + (g.quizzes ? g.quizzes.length : 0), 0);

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav"><button class="back-btn" id="gsBack">← 返回</button><span class="muted">${items.length} 條文法</span></div>
    <div class="carousel-box" id="grammarCarousel"></div>
    <h1 style="margin:6px 0 4px;font-size:20px;font-weight:800">${esc(title)}</h1>
    <div class="set-actions">
      ${quizCount ? `<button class="action-tile" id="gStartQuiz" style="border-color:#3b82f6;background:#1a2748">
        <div class="a-ico">✍️</div>
        <div><div class="a-name">文法實戰測驗（${quizCount} 題）</div><div class="a-desc">四選一填空＋白話解析＋語音朗讀</div></div>
      </button>` : ''}
    </div>
    <div class="sec-title"><span>📖 文法詳細解說</span></div>
    ${items.map((g) => {
      const realExs = matchedVideoSentencesForGrammar(g);
      return `<div class="wcard">
        <div class="top">
          <span class="badge ${g.lang === 'ja' ? 'ja' : ''}" style="margin:0">${esc(g.level || '文法')}</span>
          ${realExs.length ? `<span class="time-tag">🎬 你看過 ${realExs.length} 句實戰例句</span>` : ''}
        </div>
        <div class="w" style="margin-top:6px;font-size:17px">${esc(g.title)}</div>
        ${Array.isArray(g.formulaBlocks) && g.formulaBlocks.length
          ? `<div class="block-row" style="margin:8px 0">${g.formulaBlocks.map((b) => (b.pos === 'sep' ? `<span class="blk-sep">${esc(b.text)}</span>` : `<span class="blk pos-${b.pos}" style="cursor:default;font-size:12px;padding:4px 9px">${esc(b.text)}</span>`)).join('')}</div>`
          : (g.formula ? `<div class="g-formula">${esc(g.formula)}</div>` : '')}
        ${g.summary ? `<div class="zh">${esc(g.summary)}</div>` : ''}
        ${g.explain ? `<div class="muted" style="margin-top:4px;color:#b4bfd4">${esc(g.explain)}</div>` : ''}
        ${(g.examples || []).map((ex) => `<div class="g-ex"><div><div>${esc(ex.text)}</div><div class="muted">${esc(ex.zh || '')}</div></div><button class="sm-btn" data-say="${esc(ex.text)}" data-lang="${g.lang}">🔊</button></div>`).join('')}
        ${realExs.length ? `
          <div class="scene-box">
            <div class="scene-head">🎬 你看過的影片／遊戲裡也出現過這個文法（${realExs.length} 句 · 點句子去看原片）</div>
            ${realExs.map((ex) => {
              const link = sceneUrl(ex.episodeId, ex.url, ex.t);
              return `<div class="g-ex real">
              <div class="${link ? 'scene-jump' : ''}" ${link ? `data-jump="${esc(link)}"` : ''} style="flex:1;padding:2px 4px">
                <div>「${esc(ex.text)}」${link ? `<span class="jump-hint">▶ 看原片${ex.t != null ? ' ' + fmtTime(ex.t) : ''}</span>` : ''}</div>
                ${ex.zh ? `<div class="muted">${esc(ex.zh)}</div>` : ''}
                ${ex.source ? `<div class="muted" style="font-size:11px">📂 ${esc(ex.source)}${ex.t != null ? ' · ⏱ ' + fmtTime(ex.t) : ''}</div>` : ''}
              </div>
              <button class="sm-btn" data-say="${esc(ex.text)}" data-lang="${g.lang}">🔊</button>
            </div>`;
            }).join('')}
          </div>` : ''}
      </div>`;
    }).join('')}
  </div>`;

  document.getElementById('gsBack').onclick = () => go('grammar', 'grammarFolderDetail', { folder: fn });
  if (items.length) {
    mountCarousel(
      document.getElementById('grammarCarousel'),
      items,
      (g) => `<span class="badge ${g.lang === 'ja' ? 'ja' : ''}">${esc(g.level || '文法')}</span>
        <div class="c-word" style="font-size:20px">${esc(g.title)}</div>
        ${g.formula ? `<div class="c-sub" style="color:#93c5fd">${esc(g.formula)}</div>` : ''}
        <div class="c-hint">點卡片翻面看解釋與例句</div>`,
      (g) => `<div class="c-word" style="font-size:16px">${esc(g.summary || '')}</div>
        <div class="c-sub">${esc(g.explain || '')}</div>
        ${g.examples?.[0] ? `<div class="c-sub" style="color:#e2e8f0">「${esc(g.examples[0].text)}」</div>` : ''}`,
      (txt, lang) => speak(txt, lang),
    );
  }
  appEl.querySelectorAll('[data-say]').forEach((b) => { b.onclick = () => speak(b.dataset.say, b.dataset.lang); });
  appEl.querySelectorAll('[data-jump]').forEach((el) => { el.onclick = (e) => { e.stopPropagation(); jumpToScene(el.dataset.jump); }; });
  const sq = document.getElementById('gStartQuiz');
  if (sq) {
    sq.onclick = () => {
      const qList = [];
      for (const g of items) {
        for (const q of g.quizzes || []) {
          qList.push({ grammar: g, q: q.q, zh: q.zh, explain: q.explain, opts: shuffle(q.opts.map((t, idx) => ({ text: t, correct: idx === q.ans }))) });
        }
      }
      gQuiz = { title, queue: shuffle(qList), idx: 0, picked: null, folder: fn, group: grp };
      go('grammar', 'grammarQuiz', { folder: fn, group: grp });
    };
  }
}

function renderGrammarQuiz() {
  const back = () => (gQuiz.backCoreId
    ? go('grammar', 'coreDetail', { id: gQuiz.backCoreId })
    : go('grammar', 'grammarSet', { folder: gQuiz.folder, group: gQuiz.group }));
  if (!gQuiz.queue.length || gQuiz.idx >= gQuiz.queue.length) {
    appEl.innerHTML = `<div class="wrap"><div class="sub-nav"><button class="back-btn" id="gqBack">← 返回</button></div><div class="empty" style="padding-top:16px"><div class="emoji">🎓</div><h2>文法測驗完成！</h2>${makeSentenceBoxHtml(gQuiz.title || '剛剛練習的文法')}<button class="btn-pri" id="gqBack2">回到文法卡集</button></div></div>`;
    bindMakeSentenceBox(gQuiz.title || '剛剛練習的文法');
    document.getElementById('gqBack').onclick = back;
    document.getElementById('gqBack2').onclick = back;
    return;
  }
  const item = gQuiz.queue[gQuiz.idx], lang = item.grammar.lang;
  const pct = Math.round((gQuiz.idx / Math.max(1, gQuiz.queue.length)) * 100);
  const keys = ['A', 'B', 'C', 'D'];
  appEl.innerHTML = `<div class="quiz-wrap">
    <div class="prac-head"><button class="back-btn" id="gqBack">✕</button><span class="p-title">文法題 ${gQuiz.idx + 1} / ${gQuiz.queue.length}</span><span></span></div>
    <div class="prog"><div style="width:${pct}%"></div></div>
    <div class="quiz-q">
      <span class="badge ${lang === 'ja' ? 'ja' : ''}">${esc(item.grammar.title)}</span>
      <div class="q-main" style="font-size:21px;margin-top:8px">${esc(item.q)}</div>
      <div class="phonetic" style="margin-top:6px">${esc(item.zh)}</div>
    </div>
    <div class="quiz-opts">
      ${item.opts.map((o, i) => {
        let cls = 'quiz-opt';
        if (gQuiz.picked !== null) { if (o.correct) cls += ' correct'; else if (i === gQuiz.picked) cls += ' wrong'; }
        return `<button class="${cls}" data-gqi="${i}" ${gQuiz.picked !== null ? 'disabled' : ''}><span class="opt-k">${keys[i]}</span><span>${esc(o.text)}</span></button>`;
      }).join('')}
    </div>
    ${gQuiz.picked !== null ? `<div class="quiz-fb">
      <div><b>${item.opts[gQuiz.picked]?.correct ? '✅ 答對了！' : '❌ 答錯了，看解析：'}</b></div>
      <div style="margin-top:4px">${esc(item.explain)}</div>
      <button class="quiz-next" id="gqNext">下一題 →</button>
    </div>` : ''}
  </div>`;

  document.getElementById('gqBack').onclick = back;
  appEl.querySelectorAll('[data-gqi]').forEach((b) => {
    b.onclick = () => {
      const i = Number(b.dataset.gqi);
      gQuiz.picked = i;
      const ans = (item.opts.find((o) => o.correct) || {}).text || '';
      const fullSent = item.q.includes('___') ? item.q.replace('___', ans) : ans;
      if (!item.opts[i].correct) {
        gQuiz.queue.splice(Math.min(gQuiz.queue.length, gQuiz.idx + 3), 0, item);
        addGramMistake({ unit: item.grammar.title, prompt: `${item.q}（${item.zh}）`, answer: fullSent, explain: item.explain });
      }
      speak(fullSent, lang);
      renderGrammarQuiz();
    };
  });
  const gqn = document.getElementById('gqNext');
  if (gqn) gqn.onclick = () => { gQuiz.idx++; gQuiz.picked = null; renderGrammarQuiz(); };
}

// ---------------- 頁面 4：📊 進度 ＋ 全部單字搜尋 ----------------
function renderStats() {
  const all = Object.values(state.words);
  const en = all.filter((w) => wordLang(w) === 'en').length;
  const ja = all.filter((w) => wordLang(w) === 'ja').length;
  const today = (state.stats[dateKeyOf(Date.now())] || {}).reviews || 0;
  const knownEntries = Object.entries(state.known || {}).map(([k, v]) => [k, knownWordObj(k, v)]);
  const wrongEntries = getWordEntries(false).filter(([, w]) => isWrongWord(w));

  const q = statsSearch.trim().toLowerCase();
  const source = statsSubTab === 'known' ? knownEntries : statsSubTab === 'wrong' ? wrongEntries : getWordEntries(false);
  const list = source.filter(([k, w]) => !q || k.includes(q) || (w.zh || '').toLowerCase().includes(q) || (w.reading || '').includes(q) || folderNameOf(w).toLowerCase().includes(q))
    .sort((a, b) => (b[1].knownAt || b[1].addedAt || 0) - (a[1].knownAt || a[1].addedAt || 0));

  appEl.innerHTML = `<div class="wrap">
    <div class="stat-grid">
      <div class="sbox"><div class="n">${today}</div><div class="l">今天已複習</div></div>
      <div class="sbox"><div class="n">${streak(state.stats)} 天</div><div class="l">連續學習</div></div>
      <div class="sbox"><div class="n">${en}</div><div class="l">🇺🇸 英文單字</div></div>
      <div class="sbox"><div class="n">${ja}</div><div class="l">🇯🇵 日文單字</div></div>
      <div class="sbox"><div class="n">${Object.keys(loadBlockCleared()).length} / ${(window.BLOCK_UNITS || []).length}</div><div class="l">🧱 積木文法通關</div></div>
      <div class="sbox"><div class="n">${loadGramMistakes().length}</div><div class="l">🔥 文法待加強</div></div>
    </div>
    <div class="sec-title"><span>🔍 全部單字搜尋</span><span class="muted">共 ${list.length} 個</span></div>
    <input type="search" class="search" id="stSearch" placeholder="搜尋單字、假名、中文、影片/遊戲…" value="${esc(statsSearch)}">
    <div class="filter-bar">
      <div class="seg" id="stSeg">
        <div class="seg-thumb"></div>
        <button data-val="all">學習中 (${all.length})</button>
        <button data-val="wrong">🔥 常錯 (${wrongEntries.length})</button>
        <button data-val="known">✅ 已學會 (${knownEntries.length})</button>
      </div>
    </div>
    ${statsSubTab === 'wrong' && wrongEntries.length ? `<div class="q-row primary" id="stPracticeWrong" style="margin-bottom:12px">
      <div class="q-ico">🔥</div>
      <div class="q-info"><div class="q-title">開始重練這 ${wrongEntries.length} 個常錯單字</div><div class="q-sub">滑「會了」自動移出，只留下還不會的</div></div>
      <span class="q-arrow">›</span>
    </div>` : ''}
    ${list.length ? list.map(([k, w]) => wordItemCard(k, w, statsSubTab === 'known')).join('') : '<div class="empty"><p>沒有符合的單字。</p></div>'}
  </div>`;

  bindSeg(document.getElementById('stSeg'), statsSubTab, (v) => { statsSubTab = v; renderStats(); });
  const spw = document.getElementById('stPracticeWrong');
  if (spw) spw.onclick = () => startWordPractice('wrong', { mode: 'basic', onlyWrong: true });
  const sb = document.getElementById('stSearch');
  sb.oninput = () => {
    statsSearch = sb.value;
    const pos = sb.selectionStart;
    renderStats();
    const n = document.getElementById('stSearch');
    n.focus(); n.setSelectionRange(pos, pos);
  };
  bindWordCardEvents();
}

// ---------------- 頁面 5：➕ 新增／貼上匯入單字（Quizlet 風格＋Gemini 自動排版）----------------
let impDraft = { folder: '✨ Gemini 練習', raw: '', items: [], from: 'home', fromFolder: '' };

function openImportWordsPage(opts = {}) {
  if (opts.folder) impDraft.folder = opts.folder;
  else if (!impDraft.folder) impDraft.folder = '✨ Gemini 練習';
  impDraft.from = opts.from || 'home';
  impDraft.fromFolder = opts.fromFolder || '';
  go(opts.from === 'home' ? 'home' : 'folders', 'importWords', opts);
}

function renderImportWords() {
  const existingFolders = getWordFolders().map((f) => f.name);
  const quickFolders = ['✨ Gemini 練習', ...existingFolders.filter((n) => n !== '✨ Gemini 練習')].slice(0, 8);
  const posOpts = ['', 'n.', 'v.', 'adj.', 'adv.', 'phr.', 'prep.', 'conj.'];

  const back = () => {
    if (impDraft.fromFolder) go('folders', 'folderDetail', { folder: impDraft.fromFolder });
    else if (impDraft.from === 'folders') go('folders', 'folderList', {});
    else go('home', 'home', {});
  };

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav">
      <button class="back-btn" id="impBack">← 返回</button>
      <span class="muted">Quizlet 風格建卡</span>
    </div>

    <h1 style="margin:4px 0 12px;font-size:21px;font-weight:800">➕ 新增／匯入單字卡</h1>

    <div class="wcard">
      <div style="font-size:12px;font-weight:800;color:#93c5fd;margin-bottom:6px">① 存進哪個資料夾？</div>
      <input type="text" class="imp-in" id="impFolder" value="${esc(impDraft.folder)}" placeholder="輸入新資料夾名稱，或點下方既有資料夾">
      <div class="imp-chips" id="impFolderChips">
        ${quickFolders.map((fn) => `<button type="button" class="imp-chip ${impDraft.folder === fn ? 'on' : ''}" data-fn="${esc(fn)}">📁 ${esc(fn)}</button>`).join('')}
      </div>
    </div>

    <div class="wcard" style="border-color:#2f4370;background:#161f33">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <span style="font-size:12px;font-weight:800;color:#93c5fd">② 貼上 Gemini 練習文字（自動排版成卡片）</span>
        <button type="button" class="sm-btn" id="impCopyPrompt" style="background:#1e3a8a;border-color:#3b82f6;color:#dbeafe">✨ 複製給 Gemini 的整理指令</button>
      </div>
      <textarea class="imp-ta" id="impRaw" placeholder="直接貼上 Gemini 回覆的表格、條列清單、多行單字解說，或 Quizlet 的 Tab 分隔文字…&#10;&#10;範例：&#10;1. desire (n.) — 渴望（原句：She has a strong desire to win.）&#10;2. 食べる（たべる）(v.)：吃&#10;或直接貼上 Markdown 表格 | 單字 | 詞性 | 中文 | 例句 |">${esc(impDraft.raw)}</textarea>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button type="button" class="sm-btn" id="impParseBtn" style="flex:1;padding:9px 12px;background:#2563eb;border-color:#2563eb;color:#fff;font-weight:800;font-size:13px">⚡ 自動解析排版成下方卡片</button>
        <button type="button" class="sm-btn" id="impClearRaw" style="padding:9px 12px">清空文字</button>
      </div>
      <div class="muted" style="font-size:11px;margin-top:6px">💡 貼上後會自動幫你拆出單字、詞性色票、讀音、中文與例句，也可以在下方自由微調！</div>
    </div>

    <div class="sec-title">
      <span id="impCardsTitle">🃏 單字卡預覽與編輯（共 ${impDraft.items.length} 張）</span>
      <button type="button" class="sm-btn" id="impAddBlank" style="background:#1e293b;border-color:#3b82f6;color:#93c5fd;font-weight:700">＋ 手動加一張</button>
    </div>

    <div id="impCardsWrap"></div>

    <div class="imp-save-bar">
      <button type="button" class="sheet-start" id="impSaveBtn"></button>
    </div>
  </div>`;

  const folderInput = document.getElementById('impFolder');
  const rawEl = document.getElementById('impRaw');
  const wrapEl = document.getElementById('impCardsWrap');
  const titleEl = document.getElementById('impCardsTitle');
  const saveBtn = document.getElementById('impSaveBtn');

  function updateSaveBar() {
    const validCnt = impDraft.items.filter((x) => (x.word || '').trim()).length;
    titleEl.textContent = `🃏 單字卡預覽與編輯（共 ${impDraft.items.length} 張）`;
    saveBtn.disabled = validCnt === 0;
    saveBtn.textContent = validCnt
      ? `💾 儲存這 ${validCnt} 張單字卡到「${impDraft.folder.trim() || '✨ Gemini 練習'}」`
      : '請先貼上文字解析，或點「＋ 手動加一張」';
  }

  function renderCards() {
    updateSaveBar();
    if (!impDraft.items.length) {
      wrapEl.innerHTML = `<div class="empty" style="padding:24px 12px">
        <div class="emoji" style="font-size:36px">🃏</div>
        <p>目前還沒有卡片。<br>把 Gemini 的練習內容貼到上方框框，就會立刻自動排成一張張可編輯的卡片，也可以點「＋ 手動加一張」自己建立！</p>
      </div>`;
      return;
    }

    wrapEl.innerHTML = impDraft.items.map((it, i) => {
      const pVal = it.pos || '';
      const hasCustomPos = pVal && !posOpts.includes(pVal);
      const readVal = it.lang === 'ja' ? (it.reading || '') : (it.phonetic || it.reading || '');
      return `<div class="imp-card" data-ci="${i}">
        <div class="imp-card-head">
          <span class="imp-num">#${i + 1}</span>
          <button type="button" class="sm-btn" data-langtog="${i}">${it.lang === 'ja' ? '🇯🇵 日文' : '🇺🇸 英文'}</button>
          <select class="imp-sel" data-pos="${i}">
            ${posOpts.map((p) => `<option value="${esc(p)}" ${pVal === p ? 'selected' : ''}>${p || '詞性（自動）'}</option>`).join('')}
            ${hasCustomPos ? `<option value="${esc(pVal)}" selected>${esc(pVal)}</option>` : ''}
          </select>
          <button type="button" class="sm-btn" data-del="${i}" style="margin-left:auto;color:#fca5a5;border-color:#5b2626">✕ 刪除</button>
        </div>
        <div class="imp-grid">
          <div>
            <div class="imp-lbl">單字 / 片語</div>
            <input type="text" class="imp-in" data-f="word" data-i="${i}" value="${esc(it.word || '')}" placeholder="例如 desire / 食べる">
          </div>
          <div>
            <div class="imp-lbl">中文意思</div>
            <input type="text" class="imp-in" data-f="zh" data-i="${i}" value="${esc(it.zh || '')}" placeholder="例如 渴望、欲望">
          </div>
        </div>
        <div class="imp-grid">
          <div>
            <div class="imp-lbl">${it.lang === 'ja' ? '假名讀音（選填）' : '音標（選填）'}</div>
            <input type="text" class="imp-in" data-f="read" data-i="${i}" value="${esc(readVal)}" placeholder="${it.lang === 'ja' ? '例如 たべる' : '例如 /dɪˈzaɪər/'}">
          </div>
          <div>
            <div class="imp-lbl">例句（選填）</div>
            <input type="text" class="imp-in" data-f="example_en" data-i="${i}" value="${esc(it.example_en || '')}" placeholder="例如 She has a strong desire to win.">
          </div>
        </div>
        <div>
          <div class="imp-lbl">例句中文翻譯 / 補充筆記（選填）</div>
          <input type="text" class="imp-in" data-f="example_zh" data-i="${i}" value="${esc(it.example_zh || '')}" placeholder="例如 她有強烈的求勝欲望。">
        </div>
      </div>`;
    }).join('');

    wrapEl.querySelectorAll('input[data-f]').forEach((inp) => {
      inp.oninput = () => {
        const idx = Number(inp.dataset.i);
        const f = inp.dataset.f;
        const item = impDraft.items[idx];
        if (!item) return;
        if (f === 'read') {
          if (item.lang === 'ja') item.reading = inp.value;
          else item.phonetic = inp.value;
        } else {
          item[f] = inp.value;
        }
        if (f === 'word') updateSaveBar();
      };
    });
    wrapEl.querySelectorAll('select[data-pos]').forEach((sel) => {
      sel.onchange = () => {
        const idx = Number(sel.dataset.pos);
        if (impDraft.items[idx]) impDraft.items[idx].pos = sel.value;
      };
    });
    wrapEl.querySelectorAll('[data-langtog]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.langtog);
        const item = impDraft.items[idx];
        if (!item) return;
        item.lang = item.lang === 'ja' ? 'en' : 'ja';
        renderCards();
      };
    });
    wrapEl.querySelectorAll('[data-del]').forEach((btn) => {
      btn.onclick = () => {
        impDraft.items.splice(Number(btn.dataset.del), 1);
        renderCards();
      };
    });
  }

  function runParse(isAutoPaste = false) {
    const raw = rawEl.value.trim();
    impDraft.raw = rawEl.value;
    if (!raw) {
      if (!isAutoPaste) showToast('請先在上方框框貼上文字喔！');
      return;
    }
    const parsed = typeof window.parsePastedVocab === 'function' ? window.parsePastedVocab(raw) : [];
    if (!parsed.length) {
      if (!isAutoPaste) showToast('沒有辨識到單字，請確認格式（例如「單字 - 中文」或表格）');
      return;
    }
    const existKeys = new Set(impDraft.items.map((x) => (x.word || '').trim().toLowerCase()).filter(Boolean));
    let added = 0;
    for (const c of parsed) {
      const k = c.word.trim().toLowerCase();
      if (!k || existKeys.has(k)) continue;
      existKeys.add(k);
      impDraft.items.push(c);
      added++;
    }
    renderCards();
    if (added > 0) {
      showToast(`✨ 已自動排版加入 ${added} 張單字卡！`);
      wrapEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      showToast('這些單字都已經在下方預覽清單裡了');
    }
  }

  document.getElementById('impBack').onclick = back;
  folderInput.oninput = () => {
    impDraft.folder = folderInput.value;
    appEl.querySelectorAll('#impFolderChips .imp-chip').forEach((c) => c.classList.toggle('on', c.dataset.fn === impDraft.folder.trim()));
    updateSaveBar();
  };
  appEl.querySelectorAll('#impFolderChips .imp-chip').forEach((chip) => {
    chip.onclick = () => {
      impDraft.folder = chip.dataset.fn;
      folderInput.value = impDraft.folder;
      appEl.querySelectorAll('#impFolderChips .imp-chip').forEach((c) => c.classList.toggle('on', c === chip));
      updateSaveBar();
    };
  });

  rawEl.oninput = () => { impDraft.raw = rawEl.value; };
  rawEl.onpaste = () => { setTimeout(() => runParse(true), 40); };
  document.getElementById('impParseBtn').onclick = () => runParse(false);
  document.getElementById('impClearRaw').onclick = () => { rawEl.value = ''; impDraft.raw = ''; rawEl.focus(); };

  document.getElementById('impCopyPrompt').onclick = () => {
    const prompt = window.GEMINI_IMPORT_PROMPT || '';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(prompt).then(
        () => showToast('✅ 已複製！貼給 Gemini 整理好再貼回來就能自動排版'),
        () => promptFallbackCopy(prompt),
      );
    } else {
      promptFallbackCopy(prompt);
    }
  };

  document.getElementById('impAddBlank').onclick = () => {
    impDraft.items.push({ word: '', lang: langFilter === 'ja' ? 'ja' : 'en', pos: '', reading: '', phonetic: '', zh: '', example_en: '', example_zh: '', explain_zh: '' });
    renderCards();
    const lastInp = wrapEl.querySelector(`.imp-card[data-ci="${impDraft.items.length - 1}"] input[data-f="word"]`);
    if (lastInp) lastInp.focus();
  };

  saveBtn.onclick = () => {
    const folderName = (impDraft.folder || '').trim() || '✨ Gemini 練習';
    const now = Date.now();
    let savedCnt = 0;
    for (const it of impDraft.items) {
      const word = (it.word || '').trim();
      if (!word) continue;
      const key = word.toLowerCase();
      const exList = it.example_en ? [{ text: it.example_en.trim(), zh: (it.example_zh || '').trim(), source: folderName, t: null }] : [];
      const existing = state.words[key];
      if (existing) {
        const mergedEx = mergeExampleLists(existing.examples || (existing.example_en ? [{ text: existing.example_en, zh: existing.example_zh || '', source: folderNameOf(existing), t: existing.t ?? null }] : []), exList);
        state.words[key] = {
          ...existing,
          pos: existing.pos || it.pos || '',
          reading: existing.reading || (it.lang === 'ja' ? (it.reading || '').trim() : ''),
          phonetic: existing.phonetic || (it.lang === 'en' ? (it.phonetic || '').trim() : ''),
          zh: (it.zh || '').trim() || existing.zh || '',
          example_en: existing.example_en || (it.example_en || '').trim(),
          example_zh: existing.example_zh || (it.example_zh || '').trim(),
          examples: mergedEx,
          updatedAt: now,
        };
      } else {
        state.words[key] = {
          word,
          lang: it.lang === 'ja' ? 'ja' : 'en',
          reading: it.lang === 'ja' ? (it.reading || '').trim() : '',
          phonetic: it.lang === 'en' ? (it.phonetic || '').trim() : '',
          pos: (it.pos || '').trim(),
          zh: (it.zh || '').trim(),
          explain_zh: (it.explain_zh || '').trim(),
          example_en: (it.example_en || '').trim(),
          example_zh: (it.example_zh || '').trim(),
          examples: exList,
          episodeId: null,
          episodeTitle: folderName,
          url: '',
          t: null,
          origin: 'manual',
          addedAt: now,
          updatedAt: now,
          srs: { box: 0, due: now, reviews: 0, lapses: 0 },
        };
      }
      if (state.deleted && state.deleted[key]) delete state.deleted[key];
      if (state.known && state.known[key]) delete state.known[key];
      savedCnt++;
    }
    if (!savedCnt) return showToast('請先填寫至少 1 個單字！');
    saveLocal();
    syncWithHub(true);
    impDraft.raw = '';
    impDraft.items = [];
    showToast(`✅ 已儲存 ${savedCnt} 張單字卡到「${folderName}」！`);
    go('folders', 'wordSet', { setId: `day:${folderName}|${dateKeyOf(now)}`, fromFolder: folderName });
  };

  renderCards();
}

// ---------------- 頁面 6：📖 原片全文輕鬆閱讀 ＋ 點句註解 ＋ 段落小測驗 ----------------
let readerShowZh = false;
let readerShowTime = true;
const dictCache = {};
const transCache = {};
let pQuiz = { folder: '', title: '', lang: 'en', queue: [], idx: 0, picked: null, rightCnt: 0, backParams: {} };

function getPassageForFolder(folderName) {
  const folderWords = getWordEntries(true).filter(([, w]) => folderNameOf(w) === folderName);
  const epIds = new Set(folderWords.map(([, w]) => w.episodeId).filter(Boolean));
  const eps = Object.values(state.episodes || {}).filter((ep) => ep && (ep.title === folderName || epIds.has(ep.id)));
  const firstEp = eps[0] || null;
  const firstWord = folderWords[0]?.[1] || null;
  const epId = firstEp?.id || firstWord?.episodeId || null;
  const epUrl = firstEp?.url || firstWord?.url || '';

  const byKey = new Map();
  const addLine = (text, t, zh, srcEpId, srcUrl) => {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean || clean.length < 2) return;
    const k = normSent(clean);
    if (!k) return;
    const prev = byKey.get(k);
    if (!prev) {
      byKey.set(k, {
        text: clean,
        t: t != null && !Number.isNaN(Number(t)) ? Number(t) : null,
        zh: String(zh || '').trim(),
        episodeId: srcEpId || epId,
        url: srcUrl || epUrl,
      });
    } else {
      if (!prev.zh && zh) prev.zh = String(zh).trim();
      if (prev.t == null && t != null && !Number.isNaN(Number(t))) prev.t = Number(t);
      if (!prev.episodeId && srcEpId) prev.episodeId = srcEpId;
      if (!prev.url && srcUrl) prev.url = srcUrl;
    }
  };

  for (const ep of eps) {
    for (const l of (ep.lines || [])) addLine(l.text, l.t, l.zh || '', ep.id, ep.url);
  }
  for (const [, w] of folderWords) {
    for (const sc of wordAllScenes(w)) {
      if (!sc.source || sc.source === folderName || (sc.episodeId && epIds.has(sc.episodeId))) {
        addLine(sc.text, sc.t, sc.zh, sc.episodeId || w.episodeId, sc.url || w.url);
      }
    }
  }

  const lines = [...byKey.values()].sort((a, b) => (a.t ?? Infinity) - (b.t ?? Infinity));
  const sampleText = lines.slice(0, 8).map((l) => l.text).join(' ');
  const lang = firstEp?.lang || (/[\u3040-\u30FF]/.test(sampleText) ? 'ja' : (firstWord ? wordLang(firstWord) : 'en'));
  return { folder: folderName, epId, epUrl, lang, hasFullTranscript: eps.length > 0, lines };
}

function findSavedWordObj(rawToken) {
  const clean = String(rawToken || '').trim().toLowerCase().replace(/^[^a-z0-9\u3040-\u30FF\u4E00-\u9FFF]+|[^a-z0-9\u3040-\u30FF\u4E00-\u9FFF']+$/g, '');
  if (!clean) return null;
  if (state.words[clean]) return { key: clean, w: state.words[clean], saved: true };
  if (state.known[clean]) return { key: clean, w: knownWordObj(clean, state.known[clean]), saved: true, known: true };
  // 英文簡易詞尾還原（復數/過去式/進行式）
  const stems = [
    clean.replace(/ies$/, 'y'),
    clean.replace(/es$/, ''),
    clean.replace(/s$/, ''),
    clean.replace(/ied$/, 'y'),
    clean.replace(/ed$/, ''),
    clean.replace(/ing$/, ''),
    clean.replace(/ing$/, 'e'),
  ];
  for (const st of stems) {
    if (st.length >= 2 && state.words[st]) return { key: st, w: state.words[st], saved: true };
  }
  return null;
}

function highlightSavedWordsHtml(text, lang) {
  if (lang === 'en') {
    return esc(text).replace(/\b([A-Za-z][A-Za-z'-]*)\b/g, (m) => (findSavedWordObj(m) ? `<span class="r-hl">${m}</span>` : m));
  }
  const jaWords = Object.values(state.words)
    .filter((w) => wordLang(w) === 'ja' && w.word && w.word.length >= 1)
    .map((w) => w.word)
    .sort((a, b) => b.length - a.length)
    .slice(0, 60);
  if (!jaWords.length) return esc(text);
  let html = esc(text);
  for (const w of jaWords) {
    const ew = esc(w);
    if (html.includes(ew) && !html.includes(`>${ew}<`)) {
      html = html.split(ew).join(`<span class="r-hl">${ew}</span>`);
    }
  }
  return html;
}

function tokenizeSentence(text, lang) {
  if (lang === 'ja') {
    try {
      if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        const seg = new Intl.Segmenter('ja', { granularity: 'word' });
        const out = [];
        for (const s of seg.segment(text)) {
          const t = s.segment.trim();
          if (t && s.isWordLike) out.push(t);
        }
        if (out.length) return out;
      }
    } catch (e) { /* fallback */ }
    return (text.match(/[\u4E00-\u9FFF\u3040-\u30FFa-zA-Z0-9]+/g) || []).filter(Boolean);
  }
  return (text.match(/[A-Za-z][A-Za-z'-]*/g) || []).filter(Boolean);
}

async function translateOnline(text, lang) {
  const ck = `${lang}:${text}`;
  if (transCache[ck]) return transCache[ck];
  const pair = lang === 'ja' ? 'ja|zh-TW' : 'en|zh-TW';
  const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${pair}`);
  if (!res.ok) throw new Error('翻譯服務暫時忙碌');
  const json = await res.json();
  const zh = (json?.responseData?.translatedText || '').trim();
  if (zh) transCache[ck] = zh;
  return zh;
}

async function lookupOnlineWord(word, lang) {
  const ck = `${lang}:${word.toLowerCase()}`;
  if (dictCache[ck]) return dictCache[ck];
  const info = { word, pos: '', phonetic: '', reading: '', zh: '', def_en: '' };
  const tasks = [
    translateOnline(word, lang).then((zh) => { info.zh = zh; }).catch(() => {}),
  ];
  if (lang === 'en') {
    tasks.push(
      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((arr) => {
          const first = Array.isArray(arr) ? arr[0] : null;
          if (!first) return;
          info.phonetic = first.phonetic || (first.phonetics || []).find((p) => p.text)?.text || '';
          const m = (first.meanings || [])[0];
          if (m) {
            const pm = { noun: 'n.', verb: 'v.', adjective: 'adj.', adverb: 'adv.', preposition: 'prep.', conjunction: 'conj.', pronoun: 'pron.' };
            info.pos = pm[m.partOfSpeech] || m.partOfSpeech || '';
            info.def_en = m.definitions?.[0]?.definition || '';
          }
        })
        .catch(() => {}),
    );
  }
  await Promise.all(tasks);
  dictCache[ck] = info;
  return info;
}

function matchedCoresForText(text, lang) {
  const out = [];
  for (const c of (window.CORE_CONCEPTS || [])) {
    if (lang && c.lang !== lang) continue;
    if ((c.patterns || []).some((re) => re.test(text))) out.push(c);
    if (out.length >= 3) break;
  }
  return out;
}

function saveSentenceZhToStore(folderName, sentObj, zh) {
  sentObj.zh = zh;
  const epKey = sentObj.episodeId || `custom:${folderName}`;
  if (state.episodes && state.episodes[epKey] && Array.isArray(state.episodes[epKey].lines)) {
    const k = normSent(sentObj.text);
    const hit = state.episodes[epKey].lines.find((l) => normSent(l.text) === k);
    if (hit) hit.zh = zh;
  }
  saveLocal();
}

function openSentenceInspector(sent, folderName, lang) {
  const tokens = tokenizeSentence(sent.text, lang);
  const grams = matchedGrammarsForText(sent.text, lang);
  const cores = matchedCoresForText(sent.text, lang);
  const link = sceneUrl(sent.episodeId, sent.url, sent.t);
  let activeTokIdx = null;
  let showCustomGram = false;

  sheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
      <span class="muted" style="font-size:12px">📖 句子解讀與收錄</span>
      <div style="display:flex;gap:6px">
        <button type="button" class="sm-btn" id="inspSpeak">🔊 唸這句</button>
        ${link ? `<button type="button" class="sm-btn" id="inspJump" style="color:#93c5fd;border-color:#2f4370">▶ 原片${sent.t != null ? ' ' + fmtTime(sent.t) : ''}</button>` : ''}
      </div>
    </div>

    <div style="font-size:17px;font-weight:800;line-height:1.65;color:#fff;margin-bottom:6px">${esc(sent.text)}</div>
    <div id="inspZhRow" style="margin-bottom:12px">
      ${sent.zh
        ? `<div style="font-size:14px;color:#93c5fd;line-height:1.5">${esc(sent.zh)}</div>`
        : `<button type="button" class="sm-btn" id="inspTransBtn">🌐 翻譯這句中文</button>`}
    </div>

    <div style="font-size:12px;font-weight:800;color:#93c5fd">① 點擊句子裡的單字看意思＆加進單字本</div>
    <div class="insp-tokens" id="inspTokens">
      ${tokens.map((tok, i) => `<button type="button" class="insp-tok ${findSavedWordObj(tok) ? 'saved' : ''}" data-itok="${i}">${esc(tok)}</button>`).join('')}
    </div>
    <div id="inspWordBox"></div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">
      <span style="font-size:12px;font-weight:800;color:#93c5fd">② 本句文法與核心用法解讀</span>
      <button type="button" class="sm-btn" id="inspAddCustomGram">＋ 自訂文法筆記</button>
    </div>
    <div id="inspGramList">
      ${grams.map((g, gi) => {
        const gKey = `${g.lang || lang}:${g.title.trim().toLowerCase()}`;
        const savedG = !!(state.grammars && state.grammars[gKey]);
        return `<div class="insp-gram">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <b style="font-size:14px;color:#eef1f7">📖 ${esc(g.title)}</b>
            <button type="button" class="sm-btn" data-saveg="${gi}" style="${savedG ? 'opacity:.7' : 'background:#1e3a8a;border-color:#3b82f6;color:#dbeafe'}">${savedG ? '✅ 已收錄' : '＋ 收進文法本'}</button>
          </div>
          ${g.formula ? `<div style="font-size:12px;color:#93c5fd;margin-top:4px;font-weight:700">${esc(g.formula)}</div>` : ''}
          <div style="font-size:13px;color:#cbd5e1;margin-top:4px;line-height:1.5">${esc(g.explain || '')}</div>
        </div>`;
      }).join('')}
      ${cores.map((c, ci) => {
        const gKey = `${c.lang}:${c.word.trim().toLowerCase()}`;
        const savedC = !!(state.grammars && state.grammars[gKey]);
        return `<div class="insp-gram">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <b style="font-size:14px;color:#86efac">💡 核心字：${esc(c.word)}</b>
            <button type="button" class="sm-btn" data-savec="${ci}" style="${savedC ? 'opacity:.7' : 'background:#1e3a8a;border-color:#3b82f6;color:#dbeafe'}">${savedC ? '✅ 已收錄' : '＋ 收進文法本'}</button>
          </div>
          <div style="font-size:13px;color:#cbd5e1;margin-top:4px;line-height:1.5">${esc(c.essence)} — ${esc(c.explain)}</div>
        </div>`;
      }).join('')}
      ${!grams.length && !cores.length ? `<div class="muted" style="font-size:13px;margin-top:6px">這句沒有命中內建進階句型，你可以點右上「＋ 自訂文法筆記」記錄重點，或複製給 Gemini 深入拆解。</div>` : ''}
    </div>
    <div id="inspCustomGramWrap"></div>

    <div style="display:flex;gap:8px;margin-top:14px">
      <button type="button" class="sm-btn" id="inspGemini" style="flex:1;padding:10px;background:#1e293b;border-color:#3b82f6;color:#dbeafe;font-weight:700">✨ 複製給 Gemini 深入拆解這句</button>
      <button type="button" class="sm-btn" id="inspClose" style="padding:10px 16px">關閉</button>
    </div>`;

  sheetEl.querySelector('#inspSpeak').onclick = () => speak(sent.text, lang);
  const jmp = sheetEl.querySelector('#inspJump');
  if (jmp) jmp.onclick = () => jumpToScene(link);
  sheetEl.querySelector('#inspClose').onclick = closeModeSheet;

  const tBtn = sheetEl.querySelector('#inspTransBtn');
  if (tBtn) {
    tBtn.onclick = async () => {
      tBtn.textContent = '🌐 翻譯中…';
      tBtn.disabled = true;
      try {
        const zh = await translateOnline(sent.text, lang);
        if (zh) {
          saveSentenceZhToStore(folderName, sent, zh);
          sheetEl.querySelector('#inspZhRow').innerHTML = `<div style="font-size:14px;color:#93c5fd;line-height:1.5">${esc(zh)}</div>`;
        } else {
          tBtn.textContent = '🌐 暫時無法翻譯，請改用下方 Gemini 拆解';
        }
      } catch (e) {
        tBtn.textContent = '🌐 翻譯失敗（離線中）';
      }
    };
  }

  // 點單字查詞＋加入單字本
  const wordBox = sheetEl.querySelector('#inspWordBox');
  sheetEl.querySelectorAll('[data-itok]').forEach((btn) => {
    btn.onclick = async () => {
      const idx = Number(btn.dataset.itok);
      activeTokIdx = idx;
      const tok = tokens[idx];
      sheetEl.querySelectorAll('[data-itok]').forEach((b, bi) => b.classList.toggle('on', bi === idx));
      speak(tok, lang);

      const hit = findSavedWordObj(tok);
      if (hit) {
        const w = hit.w;
        wordBox.innerHTML = `<div class="insp-card">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            ${w.pos ? `<span class="pos-chip ${posClassOf(w.pos)}">${esc(w.pos)}</span>` : ''}
            <b style="font-size:16px;color:#fff">${esc(w.word)}</b>
            ${w.reading || w.phonetic ? `<span class="muted">${esc(w.reading || w.phonetic)}</span>` : ''}
            <span class="unit-done" style="margin-left:auto">${hit.known ? '✅ 已學會' : '✅ 已在單字本'}</span>
          </div>
          <div style="font-size:14px;color:#e2e8f0;margin-top:5px">${esc(w.zh || '')}</div>
          ${w.explain_zh ? `<div class="muted" style="font-size:12px;margin-top:3px">${esc(w.explain_zh)}</div>` : ''}
        </div>`;
        return;
      }

      wordBox.innerHTML = `<div class="insp-card"><div class="muted">🔍 正在查詢「${esc(tok)}」的意思…</div></div>`;
      const info = await lookupOnlineWord(tok, lang);
      if (activeTokIdx !== idx) return;
      wordBox.innerHTML = `<div class="insp-card">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px">
          ${info.pos ? `<span class="pos-chip ${posClassOf(info.pos)}">${esc(info.pos)}</span>` : ''}
          <b style="font-size:16px;color:#fff">${esc(tok)}</b>
          ${info.phonetic ? `<span class="muted">${esc(info.phonetic)}</span>` : ''}
        </div>
        ${info.def_en ? `<div class="muted" style="font-size:12px;margin-bottom:6px">${esc(info.def_en)}</div>` : ''}
        <div style="display:flex;gap:6px;align-items:center">
          <input type="text" class="imp-in" id="inspWordZh" style="padding:7px 9px;font-size:13px" value="${esc(info.zh || '')}" placeholder="中文意思（可自行微調）">
          <button type="button" class="sm-btn" id="inspSaveWord" style="background:#2563eb;border-color:#2563eb;color:#fff;font-weight:800;padding:8px 12px;flex-shrink:0">＋ 加單字本</button>
        </div>
      </div>`;
      wordBox.querySelector('#inspSaveWord').onclick = () => {
        const zhVal = (wordBox.querySelector('#inspWordZh')?.value || '').trim();
        const key = tok.toLowerCase();
        const now = Date.now();
        state.words[key] = {
          word: tok,
          lang,
          reading: lang === 'ja' ? (info.reading || '') : '',
          phonetic: lang === 'en' ? (info.phonetic || '') : '',
          pos: info.pos || '',
          zh: zhVal || info.def_en || '（從原文收錄）',
          explain_zh: info.def_en ? `英文釋義：${info.def_en}` : `來自「${folderName}」原片全文閱讀`,
          example_en: sent.text,
          example_zh: sent.zh || '',
          examples: [{ text: sent.text, zh: sent.zh || '', source: folderName, episodeId: sent.episodeId || null, url: sent.url || '', t: sent.t ?? null }],
          episodeId: sent.episodeId || null,
          episodeTitle: folderName,
          url: sent.url || '',
          t: sent.t ?? null,
          origin: 'manual',
          addedAt: now,
          updatedAt: now,
          srs: { box: 0, due: now, reviews: 0, lapses: 0 },
        };
        if (state.deleted && state.deleted[key]) delete state.deleted[key];
        if (state.known && state.known[key]) delete state.known[key];
        saveLocal();
        syncWithHub(true);
        btn.classList.add('saved');
        showToast(`✅ 已將「${tok}」收進「${folderName}」單字本！`);
        wordBox.querySelector('#inspSaveWord').textContent = '✅ 已收錄';
        wordBox.querySelector('#inspSaveWord').disabled = true;
      };
    };
  });

  // 儲存比對到的文法／核心字到文法本
  const saveGramEntry = (title, formula, explain, btnEl) => {
    const key = `${lang}:${title.trim().toLowerCase()}`;
    state.grammars = state.grammars || {};
    const cur = state.grammars[key];
    const exObj = { text: sent.text, zh: sent.zh || '', source: folderName, episodeId: sent.episodeId || null, url: sent.url || '', t: sent.t ?? null };
    state.grammars[key] = cur
      ? { ...cur, examples: mergeExampleLists(cur.examples, [exObj]), addedAt: Date.now() }
      : {
        id: `custom:${key}`,
        lang,
        folder: `📖 ${folderName}`,
        level: '原片筆記',
        title: title.trim(),
        formula: (formula || '').trim(),
        explain: (explain || '').trim(),
        examples: [exObj],
        addedAt: Date.now(),
      };
    saveLocal();
    syncWithHub(true);
    if (btnEl) { btnEl.textContent = '✅ 已收錄'; btnEl.style.opacity = '0.7'; btnEl.disabled = true; }
    showToast(`✅ 已將文法「${title}」收進文法本！`);
  };

  sheetEl.querySelectorAll('[data-saveg]').forEach((b) => {
    b.onclick = () => {
      const g = grams[Number(b.dataset.saveg)];
      if (g) saveGramEntry(g.title, g.formula, g.explain, b);
    };
  });
  sheetEl.querySelectorAll('[data-savec]').forEach((b) => {
    b.onclick = () => {
      const c = cores[Number(b.dataset.savec)];
      if (c) saveGramEntry(`核心字：${c.word}`, c.essence, c.explain, b);
    };
  });

  // 自訂文法筆記
  const cgWrap = sheetEl.querySelector('#inspCustomGramWrap');
  sheetEl.querySelector('#inspAddCustomGram').onclick = () => {
    showCustomGram = !showCustomGram;
    if (!showCustomGram) { cgWrap.innerHTML = ''; return; }
    cgWrap.innerHTML = `<div class="insp-card">
      <div class="imp-lbl">文法標題（例：be going to / 現在完成式）</div>
      <input type="text" class="imp-in" id="cgTitle" style="margin-bottom:6px" placeholder="輸入文法重點名稱">
      <div class="imp-lbl">白話筆記（選填）</div>
      <input type="text" class="imp-in" id="cgNote" style="margin-bottom:8px" placeholder="這句為什麼這樣用？">
      <button type="button" class="sm-btn" id="cgSave" style="width:100%;padding:8px;background:#2563eb;border-color:#2563eb;color:#fff;font-weight:800">💾 存進我的文法本</button>
    </div>`;
    cgWrap.querySelector('#cgSave').onclick = () => {
      const t = (cgWrap.querySelector('#cgTitle').value || '').trim();
      const n = (cgWrap.querySelector('#cgNote').value || '').trim();
      if (!t) return showToast('請先輸入文法標題！');
      saveGramEntry(t, '', n || `取自原句：${sent.text}`, null);
      showCustomGram = false;
      cgWrap.innerHTML = '';
    };
  };

  // 一鍵複製給 Gemini 深入解讀這一句
  sheetEl.querySelector('#inspGemini').onclick = () => {
    const prompt = `我在看「${folderName}」時看到這一句：\n「${sent.text}」\n\n請用繁體中文幫我輕鬆拆解：\n1. 這句最自然的意思是什麼？\n2. 裡面有哪些值得記的單字或片語（附詞性與生活例句）？\n3. 用白話講解這句的文法重點！`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(prompt).then(
        () => showToast('✅ 已複製！直接貼給 Gemini 就能看深度拆解'),
        () => promptFallbackCopy(prompt),
      );
    } else {
      promptFallbackCopy(prompt);
    }
  };

  sheetMask.classList.add('open');
}

function openPasteTranscriptSheet(folderName, passage) {
  sheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <h2>📋 貼上／補充原片字幕全文</h2>
    <div class="muted" style="font-size:13px;line-height:1.5;margin-bottom:10px">
      可以把 YouTube 字幕逐字稿、歌詞、或任何想閱讀的文章貼到這裡，系統會自動排成清爽閱讀版（一行一句，點任何句子就能查字看文法＋做段落小測驗）。
    </div>
    <textarea class="imp-ta" id="ptRaw" placeholder="貼上英文或日文句子（每行一句，有時間戳像 0:36 也會自動辨識）…"></textarea>
    <div style="display:flex;gap:8px;margin-top:10px">
      <button type="button" class="sheet-start" id="ptSave" style="flex:1">💾 存進「${esc(folderName)}」全文</button>
      <button type="button" class="back-btn" id="ptCancel" style="border-radius:999px;padding:0 16px">取消</button>
    </div>`;

  sheetEl.querySelector('#ptCancel').onclick = closeModeSheet;
  sheetEl.querySelector('#ptSave').onclick = () => {
    const raw = (sheetEl.querySelector('#ptRaw').value || '').trim();
    if (!raw) return showToast('請先貼上文字喔！');
    const rawLines = raw.replace(/\r\n/g, '\n').split('\n');
    const parsed = [];
    let pendingT = null;
    for (const rl of rawLines) {
      const s = rl.trim();
      if (!s) continue;
      // 支援 YouTube 逐字稿獨立時間行 "0:36" 或 "1:05"
      const onlyTime = s.match(/^(\d{1,2}):(\d{2})$/);
      if (onlyTime) { pendingT = Number(onlyTime[1]) * 60 + Number(onlyTime[2]); continue; }
      const leadTime = s.match(/^\[?(\d{1,2}):(\d{2})\]?\s+(.+)$/);
      if (leadTime) {
        parsed.push({ t: Number(leadTime[1]) * 60 + Number(leadTime[2]), text: leadTime[3].trim(), zh: '' });
        pendingT = null;
      } else {
        parsed.push({ t: pendingT, text: s, zh: '' });
        pendingT = null;
      }
    }
    if (!parsed.length) return showToast('沒有讀到句子，請確認內容！');
    const epKey = passage.epId || `custom:${folderName}`;
    state.episodes = state.episodes || {};
    const cur = state.episodes[epKey] || { id: epKey, title: folderName, url: passage.epUrl || '', lang: passage.lang || 'en', lines: [] };
    const byKey = new Map((cur.lines || []).map((l) => [normSent(l.text), l]));
    let added = 0;
    for (const l of parsed) {
      const k = normSent(l.text);
      if (!k || byKey.has(k)) continue;
      byKey.set(k, l);
      added++;
    }
    state.episodes[epKey] = {
      ...cur,
      title: folderName,
      updatedAt: Date.now(),
      lines: [...byKey.values()].sort((a, b) => (a.t ?? Infinity) - (b.t ?? Infinity)).slice(0, 450),
    };
    saveLocal();
    syncWithHub(true);
    closeModeSheet();
    showToast(`✅ 已補充 ${added} 句原文到「${folderName}」！`);
    renderPassageReader();
  };
  sheetMask.classList.add('open');
}

function renderPassageReader() {
  const fn = nav.params.folder;
  if (!fn) return go('folders', 'folderList', {});
  const passage = getPassageForFolder(fn);

  const back = () => {
    if (nav.params.fromSetId) go('folders', 'wordSet', { setId: nav.params.fromSetId, fromFolder: nav.params.fromFolder || fn });
    else go('folders', 'folderDetail', { folder: fn });
  };

  appEl.innerHTML = `<div class="wrap">
    <div class="sub-nav">
      <button class="back-btn" id="prBack">← 返回</button>
      <button type="button" class="sm-btn" id="prPasteBtn">📋 貼上／補充原文</button>
    </div>

    <h1 style="margin:4px 0 4px;font-size:20px;font-weight:800">📖 ${esc(fn)}</h1>
    <div class="muted" style="margin-bottom:12px">共 ${passage.lines.length} 句原文 · 輕鬆閱讀，想了解某句再點它看單字與文法註解</div>

    ${passage.lines.length ? `
      <div class="set-actions" style="margin:0 0 12px">
        <button class="action-tile" id="prStartQuiz" style="border-color:#3b82f6;background:#1a2748">
          <div class="a-ico">✍️</div>
          <div><div class="a-name">用這份段落做小測驗</div><div class="a-desc">直接從這部影片的原句挖空出題（單字＋文法實戰）</div></div>
        </button>
      </div>
      <div class="reader-bar">
        <button type="button" class="sm-btn" id="prTogZh" style="${readerShowZh ? 'background:#1d3566;border-color:#3b82f6;color:#fff' : ''}">${readerShowZh ? '👁️ 已顯示中譯' : '👁️ 顯示中譯'}</button>
        <button type="button" class="sm-btn" id="prTogTime" style="${readerShowTime ? 'background:#1d3566;border-color:#3b82f6;color:#fff' : ''}">${readerShowTime ? '⏱ 顯示時間' : '⏱ 隱藏時間'}</button>
        <span class="muted" style="font-size:11px;margin-left:auto">虛線字＝已收錄單字 · 點整句看解讀</span>
      </div>
      <div class="reader-paper">
        ${passage.lines.map((l, i) => {
          const hasGram = matchedGrammarsForText(l.text, passage.lang).length > 0 || matchedCoresForText(l.text, passage.lang).length > 0;
          return `<div class="r-line" data-rline="${i}">
            ${readerShowTime ? `<span class="r-time">${l.t != null ? fmtTime(l.t) : `#${i + 1}`}</span>` : ''}
            <div class="r-body">
              <div class="r-text">${highlightSavedWordsHtml(l.text, passage.lang)}</div>
              ${readerShowZh && l.zh ? `<div class="r-zh">${esc(l.zh)}</div>` : ''}
            </div>
            ${hasGram ? '<span class="r-mark" title="含文法或核心字解讀">📖</span>' : ''}
          </div>`;
        }).join('')}
      </div>
    ` : `<div class="empty">
      <div class="emoji">📖</div>
      <h2>還沒有這份資料夾的原句全文</h2>
      <p>點右上「📋 貼上／補充原文」即可馬上貼入歌詞／字幕閱讀，或在電腦 Chrome 外掛同步後自動帶入影片完整字幕！</p>
    </div>`}
  </div>`;

  document.getElementById('prBack').onclick = back;
  document.getElementById('prPasteBtn').onclick = () => openPasteTranscriptSheet(fn, passage);
  const sq = document.getElementById('prStartQuiz');
  if (sq) sq.onclick = () => startPassageQuiz(fn, passage, nav.params);
  const tz = document.getElementById('prTogZh');
  if (tz) tz.onclick = () => { readerShowZh = !readerShowZh; renderPassageReader(); };
  const tt = document.getElementById('prTogTime');
  if (tt) tt.onclick = () => { readerShowTime = !readerShowTime; renderPassageReader(); };

  appEl.querySelectorAll('[data-rline]').forEach((el) => {
    el.onclick = () => {
      const sent = passage.lines[Number(el.dataset.rline)];
      if (sent) openSentenceInspector(sent, fn, passage.lang);
    };
  });
}

function startPassageQuiz(folderName, passage, backParams = {}) {
  const lines = (passage.lines || []).filter((l) => l.text && l.text.length >= 8);
  if (!lines.length) return showToast('目前句子太少，先補充幾句原文再來測驗吧！');

  const lang = passage.lang || 'en';
  const stopEn = new Set(['that', 'this', 'with', 'from', 'they', 'them', 'your', 'have', 'been', 'were', 'what', 'when', 'where', 'there', 'their', 'about', 'would', 'could', 'should', 'into', 'just', 'like', 'know', 'then', 'than', 'very', 'some', 'more', 'only']);
  // 收集干擾選項池
  const poolWords = [];
  const seenPool = new Set();
  const pushPool = (w) => {
    const clean = String(w || '').trim();
    const k = clean.toLowerCase();
    if (!clean || clean.length < 2 || seenPool.has(k)) return;
    seenPool.add(k);
    poolWords.push(clean);
  };
  for (const [, w] of getWordEntries(false)) {
    if (wordLang(w) === lang) pushPool(w.word);
  }
  for (const l of lines) {
    for (const t of tokenizeSentence(l.text, lang)) {
      if (lang === 'en' && (t.length < 4 || stopEn.has(t.toLowerCase()))) continue;
      pushPool(t);
    }
  }
  if (lang === 'en') ['take', 'make', 'get', 'put', 'turn', 'keep', 'because', 'although', 'ready', 'quietly', 'decision', 'moment'].forEach(pushPool);
  else ['食べる', '見る', '行く', '分かる', '待つ', '忘れる', '信じる'].forEach(pushPool);

  const questions = [];
  const usedSent = new Set();

  for (const l of shuffle(lines)) {
    if (questions.length >= 8) break;
    const sk = normSent(l.text);
    if (usedSent.has(sk)) continue;

    // 優先從這句找已收錄單字或高頻核心字來挖空
    const toks = tokenizeSentence(l.text, lang);
    let target = null;
    let qKind = '單字情境挖空';
    let explain = '';
    let targetWordObj = null;

    // 1. 優先命中核心字（文法／語感題）
    const cores = matchedCoresForText(l.text, lang);
    if (cores.length && questions.length % 2 === 1) {
      const c = cores[0];
      for (const re of (c.patterns || [])) {
        const m = l.text.match(re);
        if (m && m[0] && m[0].length >= 2) {
          target = m[0];
          qKind = `文法／核心語感（${c.word}）`;
          explain = `💡 ${c.word} 核心畫面：${c.essence}。${c.explain}`;
          break;
        }
      }
    }

    // 2. 否則挑這句裡的已收錄單字或關鍵實詞
    if (!target) {
      const savedInLine = toks.find((t) => findSavedWordObj(t));
      if (savedInLine) {
        target = savedInLine;
        const hit = findSavedWordObj(savedInLine);
        targetWordObj = hit?.w || null;
        explain = targetWordObj ? `${targetWordObj.word} ＝ ${targetWordObj.zh}${targetWordObj.explain_zh ? `（${targetWordObj.explain_zh}）` : ''}` : `這句原文用到了「${target}」。`;
      } else {
        const candidates = toks.filter((t) => (lang === 'en' ? t.length >= 4 && !stopEn.has(t.toLowerCase()) : t.length >= 2));
        if (candidates.length) {
          target = candidates[Math.floor(Math.random() * candidates.length)];
          explain = `原句完整說法：「${l.text}」${l.zh ? `（${l.zh}）` : ''}`;
        }
      }
    }

    if (!target) continue;
    const blanked = l.text.replace(target, '_____');
    if (blanked === l.text) continue;

    const dist = shuffle(poolWords.filter((w) => w.toLowerCase() !== target.toLowerCase())).slice(0, 3);
    if (dist.length < 3) continue;

    usedSent.add(sk);
    questions.push({
      kind: qKind,
      blanked,
      fullSent: l.text,
      zh: l.zh || (targetWordObj ? `提示：中文意思接近「${targetWordObj.zh}」` : '根據原片上下文選出最適合的詞'),
      answer: target,
      wordKey: target.toLowerCase(),
      explain,
      episodeId: l.episodeId,
      url: l.url,
      t: l.t,
      opts: shuffle([{ text: target, correct: true }, ...dist.map((d) => ({ text: d, correct: false }))]),
    });
  }

  if (!questions.length) return showToast('這份段落目前句子不夠完整，無法出題，可以多補充幾句喔！');

  pQuiz = { folder: folderName, title: folderName, lang, queue: questions, idx: 0, picked: null, rightCnt: 0, backParams };
  go('folders', 'passageQuiz', { folder: folderName });
}

function renderPassageQuiz() {
  const back = () => go('folders', 'passageReader', { folder: pQuiz.folder, ...(pQuiz.backParams || {}) });
  if (!pQuiz.queue.length || pQuiz.idx >= pQuiz.queue.length) {
    appEl.innerHTML = `<div class="wrap">
      <div class="prac-head"><button class="back-btn" id="pqBack">✕</button><span class="p-title">段落小測驗完成</span><span></span></div>
      <div class="empty">
        <div class="emoji">🏆</div>
        <h2>段落小測驗完成！</h2>
        <p>答對 ${pQuiz.rightCnt} / ${pQuiz.queue.length} 題 · 在真實原句裡練習最有記憶點！</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn-pri" id="pqAgain">🔁 重新抽題再測</button>
          <button class="btn-pri" style="background:#273045" id="pqReturn">回到原文閱讀</button>
        </div>
      </div>
    </div>`;
    document.getElementById('pqBack').onclick = back;
    document.getElementById('pqReturn').onclick = back;
    document.getElementById('pqAgain').onclick = () => startPassageQuiz(pQuiz.folder, getPassageForFolder(pQuiz.folder), pQuiz.backParams);
    return;
  }

  const q = pQuiz.queue[pQuiz.idx];
  const pct = Math.round((pQuiz.idx / Math.max(1, pQuiz.queue.length)) * 100);
  const keys = ['A', 'B', 'C', 'D'];
  const link = sceneUrl(q.episodeId, q.url, q.t);
  const alreadySaved = !!findSavedWordObj(q.answer);

  appEl.innerHTML = `<div class="quiz-wrap">
    <div class="prac-head"><button class="back-btn" id="pqBack">✕</button><span class="p-title">段落小測驗 ${pQuiz.idx + 1} / ${pQuiz.queue.length}</span><span></span></div>
    <div class="prog"><div style="width:${pct}%"></div></div>
    <div class="quiz-q">
      <span class="badge ${pQuiz.lang === 'ja' ? 'ja' : ''}">${esc(q.kind)}</span>
      <div class="q-main" style="font-size:19px;line-height:1.55;margin-top:8px">${esc(q.blanked)}</div>
      <div class="phonetic" style="margin-top:6px">${esc(q.zh)}</div>
    </div>
    <div class="quiz-opts">
      ${q.opts.map((o, i) => {
        let cls = 'quiz-opt';
        if (pQuiz.picked !== null) { if (o.correct) cls += ' correct'; else if (i === pQuiz.picked) cls += ' wrong'; }
        return `<button class="${cls}" data-pqi="${i}" ${pQuiz.picked !== null ? 'disabled' : ''}><span class="opt-k">${keys[i]}</span><span>${esc(o.text)}</span></button>`;
      }).join('')}
    </div>
    ${pQuiz.picked !== null ? `<div class="quiz-fb">
      <div><b>${q.opts[pQuiz.picked]?.correct ? '✅ 答對了！' : '❌ 答錯了：'}</b> <span style="color:#86efac">${esc(q.fullSent)}</span></div>
      <div style="margin-top:4px">${esc(q.explain)}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button type="button" class="sm-btn" id="pqSpeak">🔊 再唸一次</button>
        ${link ? `<button type="button" class="sm-btn" id="pqJump" style="color:#93c5fd">▶ 看原片${q.t != null ? ' ' + fmtTime(q.t) : ''}</button>` : ''}
        ${!alreadySaved ? `<button type="button" class="sm-btn" id="pqAddWord" style="background:#1e3a8a;border-color:#3b82f6;color:#dbeafe">＋ 把「${esc(q.answer)}」收進單字本</button>` : ''}
      </div>
      <button class="quiz-next" id="pqNext">下一題 →</button>
    </div>` : ''}
  </div>`;

  document.getElementById('pqBack').onclick = back;
  appEl.querySelectorAll('[data-pqi]').forEach((b) => {
    b.onclick = () => {
      const i = Number(b.dataset.pqi);
      pQuiz.picked = i;
      const ok = q.opts[i]?.correct;
      if (ok) pQuiz.rightCnt++;
      const hit = findSavedWordObj(q.answer);
      if (hit && state.words[hit.key]) recordReview(hit.key, ok ? 2 : 0);
      speak(q.fullSent, pQuiz.lang);
      renderPassageQuiz();
    };
  });
  const sp = document.getElementById('pqSpeak');
  if (sp) sp.onclick = () => speak(q.fullSent, pQuiz.lang);
  const jp = document.getElementById('pqJump');
  if (jp) jp.onclick = () => jumpToScene(link);
  const aw = document.getElementById('pqAddWord');
  if (aw) {
    aw.onclick = async () => {
      aw.textContent = '查詢中…';
      aw.disabled = true;
      const info = await lookupOnlineWord(q.answer, pQuiz.lang);
      const key = q.answer.toLowerCase();
      const now = Date.now();
      state.words[key] = {
        word: q.answer, lang: pQuiz.lang, reading: info.reading || '', phonetic: info.phonetic || '',
        pos: info.pos || '', zh: info.zh || info.def_en || '（段落測驗收錄）',
        explain_zh: info.def_en || `來自「${pQuiz.folder}」段落測驗`,
        example_en: q.fullSent, example_zh: q.zh || '',
        examples: [{ text: q.fullSent, zh: q.zh || '', source: pQuiz.folder, episodeId: q.episodeId || null, url: q.url || '', t: q.t ?? null }],
        episodeId: q.episodeId || null, episodeTitle: pQuiz.folder, url: q.url || '', t: q.t ?? null,
        origin: 'manual', addedAt: now, updatedAt: now, srs: { box: 0, due: now, reviews: 0, lapses: 0 },
      };
      saveLocal(); syncWithHub(true);
      aw.textContent = '✅ 已收進單字本';
      showToast(`✅ 已收錄「${q.answer}」！`);
    };
  }
  const pn = document.getElementById('pqNext');
  if (pn) pn.onclick = () => { pQuiz.idx++; pQuiz.picked = null; renderPassageQuiz(); };
}

// ---------------- 路由與啟動 ----------------
function go(tab, page, params = {}) {
  stopCarouselTimer();
  nav = { tab, page, params };
  saveNavState();
  document.querySelectorAll('#tabbar button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
  render();
  appEl.scrollTop = 0;
}

function render() {
  stopCarouselTimer();
  switch (nav.page) {
    case 'home': return renderHome();
    case 'folderList': return renderFolderList();
    case 'folderDetail': return renderFolderDetail();
    case 'wordSet': return renderWordSet();
    case 'wordPractice': return renderWordPractice();
    case 'wordQuiz': return renderWordQuiz();
    case 'grammarFolders': return renderGrammarFolders();
    case 'grammarFolderDetail': return renderGrammarFolderDetail();
    case 'grammarSet': return renderGrammarSet();
    case 'grammarQuiz': return renderGrammarQuiz();
    case 'blockList': return renderBlockList();
    case 'blockUnit': return renderBlockUnit();
    case 'blockQuiz': return renderBlockQuiz();
    case 'gramMistakes': return renderGramMistakes();
    case 'coreList': return renderCoreList();
    case 'coreDetail': return renderCoreDetail();
    case 'importWords': return renderImportWords();
    case 'passageReader': return renderPassageReader();
    case 'passageQuiz': return renderPassageQuiz();
    case 'stats': return renderStats();
    default: return renderHome();
  }
}

document.querySelectorAll('#tabbar button').forEach((b) => {
  b.onclick = () => {
    const t = b.dataset.tab;
    if (t === 'home') go('home', 'home');
    else if (t === 'folders') go('folders', 'folderList');
    else if (t === 'grammar') go('grammar', 'blockList');
    else go('stats', 'stats');
  };
});

bindSeg(document.getElementById('langSeg'), langFilter, (val) => {
  langFilter = val;
  render();
});

window.addEventListener('resize', () => {
  document.querySelectorAll('.seg').forEach((s) => updateSegThumb(s, true));
});

syncBtn.onclick = () => syncWithHub(false);
if (cloudBtn) cloudBtn.onclick = () => openCloudSheet();

if ('serviceWorker' in navigator) {
  let swRefreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (swRefreshing) return;
    swRefreshing = true;
    location.reload();
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
    reg.update().catch(() => {});
  }).catch(() => {});
}

// 從原影片按「返回」跳回來時，自動還原剛才停住的頁面與捲動位置
function restoreNavIfReturning() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(NAV_STATE_KEY) || 'null');
    if (!saved || !saved.nav) return;
    if (saved.nav.page === 'wordPractice' && saved.pracSetId) {
      startWordPractice(saved.pracSetId, { resume: true });
      return;
    }
    if (saved.nav.page !== 'wordQuiz' && saved.nav.page !== 'grammarQuiz' && saved.nav.page !== 'passageQuiz') {
      nav = saved.nav;
      document.querySelectorAll('#tabbar button').forEach((b) => b.classList.toggle('on', b.dataset.tab === nav.tab));
      render();
      if (saved.scrollTop) requestAnimationFrame(() => { appEl.scrollTop = saved.scrollTop; });
      return;
    }
  } catch (e) { /* ignore */ }
  render();
}

restoreNavIfReturning();
syncWithHub(false);
