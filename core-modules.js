// 核心語感擴充模組：🧩 萬用語塊、🌱 高頻字根字首、🎭 語氣＆弦外之音副詞、🔊 美劇聽力連音 8 大規則
// 自動合併至 window.CORE_CONCEPTS，與影片／遊戲實戰句雙向串聯並支援直覺測驗
(function () {
  const iconSvg = (emoji, label, accent = '#60a5fa') =>
    `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="14" width="188" height="68" rx="14" fill="#151d30" stroke="${accent}" stroke-opacity=".55" stroke-width="2"/>
      <text x="52" y="57" text-anchor="middle" font-size="28">${emoji}</text>
      <text x="132" y="54" text-anchor="middle" fill="#eef1f7" font-size="14" font-weight="800">${label}</text>
    </svg>`;

  const EXTRA = [
    // ==================== 🧩 萬用語塊／句型骨架 ====================
    {
      id: 'chunk:en:no-wonder',
      lang: 'en', cat: 'chunk', word: 'No wonder ...',
      essence: '難怪…！（恍然大悟）',
      explain: '知道某個原因後，突然明白為什麼會這樣。前面常接「難怪！」，口語直接講 No wonder! 也可以單獨用。',
      patterns: [/\bno\s+wonder\b/i],
      svg: iconSvg('💡', '難怪如此！', '#fbbf24'),
      usages: [
        { phrase: "No wonder you're tired.", zh: '難怪你這麼累。', why: 'No wonder + 完整句子，不需要加 that。', example: "You stayed up all night? No wonder you're tired.", exZh: '你熬夜一整晚？難怪你這麼累。' },
        { phrase: 'No wonder!', zh: '難怪嘛！', why: '聽完對方解釋後直接回應兩個字超自然。', example: 'Oh, it was broken. No wonder!', exZh: '喔原來它壞了，難怪！' },
      ],
      quizzes: [
        { q: '「難怪這間店總是大排長龍！」___ this shop always has a long line!', zh: '表達恍然大悟「難怪」。', opts: ['No wonder', 'What if', 'Might as well', 'It depends'], ans: 0, explain: 'No wonder + 句子 ＝ 難怪…。' },
      ],
    },
    {
      id: 'chunk:en:what-if',
      lang: 'en', cat: 'chunk', word: 'What if ...?',
      essence: '要是…怎麼辦？／如果…呢？',
      explain: '美劇和遊戲裡提出假設、擔心最壞情況、或提出點子時最高頻的開場！',
      patterns: [/\bwhat\s+if\b/i],
      svg: iconSvg('❓', '要是…怎麼辦', '#60a5fa'),
      usages: [
        { phrase: 'What if we fail?', zh: '要是我們失敗了怎麼辦？', why: '用來表達擔心的假設。', example: 'What if we miss the last train?', exZh: '要是我們錯過末班車怎麼辦？' },
        { phrase: 'What if we try this?', zh: '如果我們試試這個呢？', why: '也可以用來溫和提出建議。', example: 'What if we go tomorrow instead?', exZh: '我們改明天去怎麼樣？' },
      ],
      quizzes: [
        { q: '「要是明天突然下雨怎麼辦？」___ it rains tomorrow?', zh: '提出假設與擔心。', opts: ['What if', 'No wonder', 'Turns out', 'Even if'], ans: 0, explain: 'What if + 句子？＝ 要是…怎麼辦？' },
      ],
    },
    {
      id: 'chunk:en:it-turns-out',
      lang: 'en', cat: 'chunk', word: 'It turns out ...',
      essence: '結果竟然是…／原來…',
      explain: '講故事、劇情反轉時必用！表示「本來以為不是這樣，結果最後發現竟然是…」。',
      patterns: [/\b(it\s+)?turn(s|ed)?\s+out\b/i],
      svg: iconSvg('🔄', '劇情反轉：原來', '#4ade80'),
      usages: [
        { phrase: 'It turns out he was right.', zh: '結果他竟然是對的。', why: '講出最後揭曉的真相。', example: 'It turns out we live on the same street.', exZh: '原來我們住在同一條街上。' },
        { phrase: 'As it turns out, ...', zh: '結果證明…', why: '放在句首當轉折開場。', example: "As it turns out, I didn't need a ticket.", exZh: '結果根本不需要門票。' },
      ],
      quizzes: [
        { q: '「結果那個人竟然是我們新老闆！」It ___ he is our new boss!', zh: '表達「結果原來是」。', opts: ['turns out', 'depends on', 'makes sense', 'runs out'], ans: 0, explain: 'It turns out (that)... ＝ 結果竟然是…。' },
      ],
    },
    {
      id: 'chunk:en:might-as-well',
      lang: 'en', cat: 'chunk', word: 'might as well + V',
      essence: '乾脆就…好了（反正都這樣了）',
      explain: '當「既然已經這樣，不如順便／乾脆做某事吧」，帶有一點無奈或順理成章的語氣。',
      patterns: [/\bmight\s+as\s+well\b/i],
      svg: iconSvg('🤷', '反正都…乾脆', '#f9a8d4'),
      usages: [
        { phrase: 'We might as well walk.', zh: '我們乾脆用走的吧。', why: '公車等不到，乾脆走路。', example: "Since we're already here, we might as well stay.", exZh: '既然都來了，乾脆留久一點吧。' },
        { phrase: 'You might as well try.', zh: '你不如試試看吧。', why: '反正沒損失，試試無妨。', example: "It's free, so you might as well try it.", exZh: '免費的，乾脆試試看。' },
      ],
      quizzes: [
        { q: '「既然已經醒了，乾脆起來吧」Since I\'m awake, I ___ get up.', zh: '表達「乾脆就…」。', opts: ['might as well', 'no wonder', 'used to', 'am about to'], ans: 0, explain: 'might as well + 原形動詞 ＝ 乾脆就…。' },
      ],
    },
    {
      id: 'chunk:en:not-sure-if',
      lang: 'en', cat: 'chunk', word: "I'm not sure if ...",
      essence: '我不確定是不是…（委婉保留）',
      explain: '老外不想把話說死、或想委婉拒絕時最常套的開場骨架！比直接說 I don\'t know 禮貌很多。',
      patterns: [/\bnot\s+sure\s+(if|whether)\b/i],
      svg: iconSvg('🤔', '我不確定是否', '#60a5fa'),
      usages: [
        { phrase: "I'm not sure if I can make it.", zh: '我不確定我能不能趕到。', why: '委婉說可能沒辦法去。', example: "I'm not sure if this is the right way.", exZh: '我不確定這是不是對的路。' },
        { phrase: "I'm not sure what to do.", zh: '我不知道該怎麼辦。', why: '也可以接 what / how / where。', example: "I'm not sure how this works.", exZh: '我不確定這個怎麼操作。' },
      ],
      quizzes: [
        { q: '「我不確定他今天會不會來」I\'m not sure ___ he\'s coming today.', zh: '表達「是否」。', opts: ['if', 'that', 'what', 'who'], ans: 0, explain: "I'm not sure if / whether + 句子 ＝ 我不確定是否…。" },
      ],
    },
    {
      id: 'chunk:en:depends-on',
      lang: 'en', cat: 'chunk', word: 'It depends (on ...)',
      essence: '看情況／要看…而定',
      explain: '聊天被問到「你喜歡嗎？」「要花多久？」時，不想直接答是或否，一句 It depends! 超萬用。',
      patterns: [/\b(it\s+)?depends(\s+on)?\b/i],
      svg: iconSvg('⚖️', '看情況而定', '#4ade80'),
      usages: [
        { phrase: 'It depends!', zh: '看情況囉！', why: '單獨一句就能回答各種問題。', example: 'Do you like spicy food? — It depends.', exZh: '你喜歡吃辣嗎？— 看情況。' },
        { phrase: 'It depends on the weather.', zh: '要看天氣而定。', why: '後面加 on + 名詞／wh 子句。', example: 'It depends on how much time we have.', exZh: '要看我們還有多少時間。' },
      ],
      quizzes: [
        { q: '「這要看你的決定」It depends ___ your decision.', zh: 'depend 固定搭配哪個介系詞？', opts: ['on', 'in', 'to', 'at'], ans: 0, explain: 'depend on（依靠／取決於）固定搭配 on。' },
      ],
    },
    {
      id: 'chunk:ja:tte-koto',
      lang: 'ja', cat: 'chunk', word: '〜ってこと？',
      essence: '意思是說…？（口語確認）',
      explain: '「〜ということ？」的口語版！聽完對方講一長串，用來總結確認「所以你的意思是…？」。動漫和遊戲對話每集必出現！',
      patterns: [/(ってこと|ということ)/],
      svg: iconSvg('💬', '意思是說…？', '#f9a8d4'),
      usages: [
        { phrase: 'つまり、無理ってこと？', zh: '也就是說，沒辦法囉？', why: '用來總結對方的話。', example: 'え、もう終わりってこと？', exZh: '咦，意思是已經結束了嗎？' },
        { phrase: 'そういうこと！', zh: '就是這麼回事！', why: '對方猜對時這樣回應。', example: 'そう、まさにそういうこと。', exZh: '對，正是那樣沒錯。' },
      ],
      quizzes: [
        { q: '「咦，意思是今天放假嗎？」え、今日は休み___？', zh: '口語確認「意思是…？」。', opts: ['ってこと', 'わけじゃない', 'はずだ', 'ながら'], ans: 0, explain: '〜ってこと？是日劇動漫確認對方意思最高頻句型。' },
      ],
    },
    {
      id: 'chunk:ja:kamoshirenai',
      lang: 'ja', cat: 'chunk', word: '〜かもしれない / かも',
      essence: '說不定…／搞不好…',
      explain: '表達約 50% 的推測！口語裡常直接縮短成兩個字「〜かも」（例如 雨かも＝搞不好會下雨）。',
      patterns: [/(かもしれない|かもしれません|かもね|かもよ|かもな)/],
      svg: iconSvg('🎲', '說不定／搞不好', '#60a5fa'),
      usages: [
        { phrase: 'そうかもしれないね。', zh: '說不定真的是那樣耶。', why: '溫和附和對方的推測。', example: '遅れるかもしれないから先に食べて。', exZh: '我可能會遲到，你先吃。' },
        { phrase: 'あ、忘れたかも！', zh: '啊，搞不好我忘記了！', why: '口語只留「かも」超自然。', example: 'ちょっと高いかも。', exZh: '好像有點貴耶。' },
      ],
      quizzes: [
        { q: '「搞不好會下雨耶」雨が降る___。', zh: '表達「說不定／可能」。', opts: ['かもしれない', 'わけじゃない', 'てみる', 'ながら'], ans: 0, explain: '〜かもしれない（口語 〜かも）表示「說不定、也許」。' },
      ],
    },
    {
      id: 'chunk:ja:wakejanai',
      lang: 'ja', cat: 'chunk', word: '〜わけじゃない',
      essence: '並不是…（委婉澄清）',
      explain: '「並不是討厭你啦」「並不是不想去，只是…」用來澄清誤會、避免講太絕對的超實用骨架！',
      patterns: [/(わけじゃない|わけではない|わけじゃな)/],
      svg: iconSvg('🙅', '並不是那樣', '#fbbf24'),
      usages: [
        { phrase: '嫌いなわけじゃないよ。', zh: '我並不是討厭啦。', why: '澄清對方誤會。', example: '行きたくないわけじゃないけど、時間がないんだ。', exZh: '並不是不想去，只是沒時間。' },
        { phrase: '怒ってるわけじゃない。', zh: '我並不是在生氣。', why: '語氣柔和地否定。', example: '誰でもできるわけじゃない。', exZh: '並不是誰都做得到的。' },
      ],
      quizzes: [
        { q: '「我並不是討厭這道菜喔」嫌いな___よ。', zh: '表達「並不是…」。', opts: ['わけじゃない', 'かもしれない', 'ってこと', 'てしまう'], ans: 0, explain: '〜わけじゃない ＝ 並不是…（否定全部或澄清誤解）。' },
      ],
    },

    // ==================== 🌱 高頻字根字首（英文的部首）====================
    {
      id: 'root:en:port',
      lang: 'en', cat: 'root', word: '字根 port',
      essence: '搬運、攜帶（carry）',
      explain: '像中文的「提手旁」！只要長單字裡有 port，十之八九跟「搬運、帶著走」有關，搭配不同字首一次記 5 個字！',
      patterns: [/\b(import|export|transport|support|portable|report|airport)\w*\b/i],
      svg: iconSvg('📦', 'port ＝ 搬運', '#4ade80'),
      usages: [
        { phrase: 'import / export', zh: '進口／出口', why: 'im(進)＋port(運)＝運進來；ex(出)＋port(運)＝運出去。', example: 'Taiwan exports many chips.', exZh: '台灣出口很多晶片。' },
        { phrase: 'transport', zh: '運輸／交通工具', why: 'trans(跨越)＋port(搬運)＝跨地點搬運。', example: 'Public transport is convenient here.', exZh: '這裡的大眾運輸很方便。' },
        { phrase: 'support', zh: '支持／支撐', why: 'sup(在下面)＋port(扛著)＝在底下幫你扛住。', example: 'Thank you for your support!', exZh: '謝謝你的支持！' },
        { phrase: 'portable', zh: '可攜帶的', why: 'port(攜帶)＋able(可以)＝可以帶著走的。', example: 'I bought a portable charger.', exZh: '我買了一個行動電源。' },
      ],
      quizzes: [
        { q: '「ex(往外) + port(搬運)」組成的 export 是什麼意思？', zh: '用字首＋字根直接推導。', opts: ['出口', '進口', '支持', '報告'], ans: 0, explain: 'ex-(往外) + port(運) ＝ 往外運＝出口。' },
      ],
    },
    {
      id: 'root:en:spect',
      lang: 'en', cat: 'root', word: '字根 spect / spic',
      essence: '看（look / see）',
      explain: '像中文的「目字旁」！看到 spect 就聯想到「眼睛看」，不管是尊敬、期待還是觀點，全部都是「怎麼看」！',
      patterns: [/\b(respect|expect|inspect|perspective|suspect|aspect|spectacular)\w*\b/i],
      svg: iconSvg('👁️', 'spect ＝ 看', '#60a5fa'),
      usages: [
        { phrase: 'respect', zh: '尊敬', why: 're(一再回頭)＋spect(看)＝忍不住再三仰望→尊敬。', example: 'I really respect your work.', exZh: '我非常尊敬你的作品。' },
        { phrase: 'expect', zh: '期待／預料', why: 'ex(往外)＋spect(張望)＝伸長脖子往外看→期待。', example: "I didn't expect to see you here!", exZh: '我沒想到會在這裡遇到你！' },
        { phrase: 'suspect', zh: '懷疑／嫌犯', why: 'sus(從底下偷偷)＋spect(看)＝暗中盯著看→懷疑。', example: 'I suspect he is lying.', exZh: '我懷疑他在說謊。' },
        { phrase: 'perspective', zh: '觀點／視角', why: 'per(穿透)＋spect(看)＝看透事情的角度。', example: 'Look at it from my perspective.', exZh: '從我的角度看看這件事。' },
      ],
      quizzes: [
        { q: '「re(一再回頭) + spect(看)」代表什麼意思？', zh: '令人忍不住回頭仰望。', opts: ['尊敬 (respect)', '檢查 (inspect)', '懷疑 (suspect)', '期待 (expect)'], ans: 0, explain: 'respect ＝ re(再) + spect(看) ＝ 尊敬。' },
      ],
    },
    {
      id: 'root:en:re-pre-un',
      lang: 'en', cat: 'root', word: '字首 re- / pre- / un-',
      essence: '再一次(re) ／ 預先(pre) ／ 相反(un)',
      explain: '這三個是英文出現率最高的「前綴開關」，認識這 3 個立刻讓你的單字量直接翻倍！',
      patterns: [/\b(replay|return|review|rebuild|preview|prepare|predict|unfair|unlock|unknown|unable)\w*\b/i],
      svg: iconSvg('🔑', 're / pre / un', '#fbbf24'),
      usages: [
        { phrase: 're-（再一次／回到原點）', zh: 'replay 重播 / return 返回 / rebuild 重建', why: '把動作再做一遍或退回原位。', example: 'Can we replay this level?', exZh: '我們可以重玩這關嗎？' },
        { phrase: 'pre-（在…之前）', zh: 'preview 預覽 / prepare 準備 / predict 預測', why: '事情發生之前先做。', example: 'Watch the preview first.', exZh: '先看一下預告片。' },
        { phrase: 'un-（相反／打開）', zh: 'unlock 解鎖 / unfair 不公平 / unknown 未知', why: '把後面的意思反轉過來。', example: 'You unlocked a new skill!', exZh: '你解鎖了一個新技能！' },
      ],
      quizzes: [
        { q: '遊戲裡常見的「unlock」加上字首 un- 後意思是？', zh: 'lock 是鎖上，un- 代表反轉。', opts: ['解鎖', '重鎖', '預先鎖上', '永遠鎖上'], ans: 0, explain: 'un- 代表「反轉／解除」，unlock ＝ 解鎖。' },
      ],
    },
    {
      id: 'root:en:dict-struct',
      lang: 'en', cat: 'root', word: '字根 dict / struct',
      essence: 'dict＝說（speak）｜ struct＝建造（build）',
      explain: '兩個在日常、新聞和遊戲裡超常撞見的字根！看到 dict 想到「說」，看到 struct 想到「蓋房子／結構」。',
      patterns: [/\b(predict|dictionary|contradict|verdict|structure|construct|destroy|instruction)\w*\b/i],
      svg: iconSvg('🏗️', '說 dict / 建 struct', '#f9a8d4'),
      usages: [
        { phrase: 'predict', zh: '預測', why: 'pre(預先)＋dict(說)＝事情發生前先說出來。', example: 'Nobody can predict the future.', exZh: '沒人能預測未來。' },
        { phrase: 'dictionary', zh: '字典', why: '收集所有「說的話」的書。', example: 'Look it up in the dictionary.', exZh: '查一下字典。' },
        { phrase: 'construct / destroy', zh: '建造／摧毀', why: 'con(一起)＋struct(蓋)＝建造；de(向下拆)＋stroy＝摧毀。', example: 'They destroyed the enemy base.', exZh: '他們摧毀了敵方基地。' },
        { phrase: 'instruction', zh: '說明書／指示', why: 'in(放進腦裡)＋struct(建立)＝一步步教你建立觀念。', example: 'Follow the instructions carefully.', exZh: '仔細照著說明做。' },
      ],
      quizzes: [
        { q: '「pre(預先) + dict(說)」組成的 predict 是什麼意思？', zh: '事先說出來。', opts: ['預測', '建造', '摧毀', '翻譯'], ans: 0, explain: 'predict ＝ pre(先) + dict(說) ＝ 預測。' },
      ],
    },

    // ==================== 🎭 語氣＆弦外之音副詞 ====================
    {
      id: 'tone:en:actually-honestly',
      lang: 'en', cat: 'tone', word: 'actually / honestly',
      essence: '其實…（溫和反駁）｜ 老實說…（說真話）',
      explain: '美劇角色要「糾正對方」或「吐露真心話」前的緩衝墊！聽懂這兩個字，馬上就能抓到對方話裡的轉折。',
      patterns: [/\b(actually|honestly|basically|literally)\b/i],
      svg: iconSvg('🎭', '美劇語氣緩衝詞', '#f9a8d4'),
      usages: [
        { phrase: 'Actually, ...', zh: '其實…（事實跟你想的不一樣）', why: '比直接說 No! 溫和十倍的禮貌反駁。', example: "Actually, I'm not from here.", exZh: '其實我不是本地人。' },
        { phrase: 'Honestly, ...', zh: '老實說…', why: '接下來要講心裡真正想法（常帶點吐槽）。', example: "Honestly, I have no idea.", exZh: '老實說，我完全沒頭緒。' },
        { phrase: 'Basically, ...', zh: '簡單來說／基本上…', why: '準備用一句話總結複雜的事。', example: 'Basically, we need more time.', exZh: '簡單說，我們需要更多時間。' },
        { phrase: 'Literally', zh: '字面上地／真的誇張到…', why: '年輕人口語常拿來加強語氣（＝真的超…）。', example: "I'm literally starving!", exZh: '我真的快餓死了！' },
      ],
      quizzes: [
        { q: '想禮貌地糾正對方「其實我叫 Ken，不是 Ben」，句首最常用？', zh: '溫和轉折與更正。', opts: ['Actually,', 'Literally,', 'Finally,', 'Suddenly,'], ans: 0, explain: 'Actually 是英文最自然的「其實…（更正對方）」開場。' },
      ],
    },
    {
      id: 'tone:en:kindof-anyway',
      lang: 'en', cat: 'tone', word: 'kind of / anyway',
      essence: '有點…（柔化語氣）｜ 總之／不管怎樣（拉回話題）',
      explain: '英文口語的潤滑劑！kind of（常唸成 kinda）讓形容詞不那麼刺耳；anyway 幫你瞬間結束岔題、拉回重點。',
      patterns: [/\b(kind\s+of|kinda|sort\s+of|anyway|anyways)\b/i],
      svg: iconSvg('💬', '柔化與轉場神器', '#60a5fa'),
      usages: [
        { phrase: 'kind of (kinda)', zh: '有點…／算是吧', why: '不想講太直接時加在前面。', example: "I'm kind of busy right now.", exZh: '我現在有點忙耶。' },
        { phrase: 'Anyway, ...', zh: '總之…／話說回來…', why: '聊偏了要切回正題，或準備告辭時必用。', example: 'Anyway, I should get going.', exZh: '總之，我該走了。' },
      ],
      quizzes: [
        { q: '想把聊歪的話題拉回正題「總之，我們繼續吧」，句首用？', zh: '切換／收尾話題神器。', opts: ['Anyway,', 'Kind of,', 'Hardly,', 'Rarely,'], ans: 0, explain: 'Anyway 用來「不管怎樣、總之」拉回主題。' },
      ],
    },
    {
      id: 'tone:ja:yappari-sasugani',
      lang: 'ja', cat: 'tone', word: 'やっぱり / さすがに',
      essence: '果然還是… ｜ 畢竟／不愧是…',
      explain: '日劇和動漫每集出現 10 次以上的靈魂副詞！懂了它們，角色內心的糾結跟佩服瞬間全懂。',
      patterns: [/(やっぱり|やはり|やっぱ|さすがに|流石に)/],
      svg: iconSvg('✨', '果然 / 畢竟不愧', '#fbbf24'),
      usages: [
        { phrase: 'やっぱり（口語：やっぱ）', zh: '果然／想來想去還是…', why: '① 跟你猜的一樣 ② 猶豫後還是回到原決定。', example: 'やっぱり君だったんだね！', exZh: '果然是你啊！' },
        { phrase: 'さすがに', zh: '畢竟…／再怎麼說也…／不愧是', why: '① 讚嘆「不愧是」② 覺得太超過「再怎麼說也太…」。', example: 'さすがにこれは無理だよ。', exZh: '再怎麼說這也太勉強了吧。' },
      ],
      quizzes: [
        { q: '「果然還是拉麵最好吃了！」___ラーメンが一番美味しい！', zh: '表達「果然／還是」。', opts: ['やっぱり', 'せっかく', 'とりあえず', '一応'], ans: 0, explain: 'やっぱり（口語 やっぱ）＝ 果然、想來想去還是。' },
      ],
    },
    {
      id: 'tone:ja:sekkaku-toriaezu',
      lang: 'ja', cat: 'tone', word: 'せっかく / とりあえず / 一応',
      essence: '好不容易 ｜ 總之先 ｜ 姑且／以防萬一',
      explain: '這三個副詞幾乎無法用單一中文字直譯，卻是日本人天天掛在嘴邊的「生活語感三寶」！',
      patterns: [/(せっかく|折角|とりあえず|取り敢えず|一応|いちおう)/],
      svg: iconSvg('🇯🇵', '日文語感三寶', '#4ade80'),
      usages: [
        { phrase: 'せっかく', zh: '好不容易／難得', why: '強調機會或心意很珍貴，別浪費了（或浪費了好可惜）。', example: 'せっかく来たから楽しもう！', exZh: '難得都來了就好好玩吧！' },
        { phrase: 'とりあえず', zh: '總之先…', why: '先做第一步再說（去居酒屋第一句必說「とりあえず生ビール」）。', example: 'とりあえずやってみよう。', exZh: '總之先試試看吧。' },
        { phrase: '一応（いちおう）', zh: '姑且／以防萬一／算是', why: '保留餘地，怕出錯先做個保險。', example: '一応、傘を持っていくね。', exZh: '以防萬一，我還是帶把傘吧。' },
      ],
      quizzes: [
        { q: '「總之先試試看吧！」___やってみよう！', zh: '先做第一步再說。', opts: ['とりあえず', 'せっかく', 'さすがに', 'やっぱり'], ans: 0, explain: 'とりあえず ＝ 總之先…。' },
      ],
    },

    // ==================== 🔊 美劇聽力「連音＆弱讀」核心規則 ====================
    {
      id: 'listen:en:gonna-wanna-gotta',
      lang: 'en', cat: 'listen', word: 'gonna / wanna / gotta / kinda',
      essence: '美劇 4 大口語縮音（聽起來像 1 個字）',
      explain: '不是你單字不會，是老外把 2~3 個字黏成 1 個音！看美劇只要聽到這 4 個音，腦袋直接自動還原。',
      patterns: [/\b(gonna|wanna|gotta|kinda|sorta|dunno|lemme|gimme)\b/i],
      svg: iconSvg('🔊', '縮音四天王', '#60a5fa'),
      usages: [
        { phrase: 'going to → gonna', zh: '打算／將要', why: '把 ing to 整個糊成 na。', example: "I'm gonna be late.", exZh: '我要遲到了。' },
        { phrase: 'want to → wanna', zh: '想要', why: 't 省掉，直接唸 wanna。', example: 'Do you wanna grab coffee?', exZh: '你想去買杯咖啡嗎？' },
        { phrase: 'have got to → gotta', zh: '必須／得要', why: '表示「非做不可」超常用。', example: 'I gotta go now!', exZh: '我現在得走了！' },
        { phrase: "don't know → dunno / give me → gimme", zh: '不知道／給我', why: '語速快時母音全部連在一起。', example: 'I dunno, gimme a second.', exZh: '我不知道，給我一秒。' },
      ],
      quizzes: [
        { q: '美劇裡聽到「I gotta run!」其實是哪一句的縮音？', zh: '聽力還原練習。', opts: ['I have got to run（我得趕快走了）', 'I got a run', 'I go to run', 'I going to run'], ans: 0, explain: 'gotta ＝ (have) got to，意思是「必須、得要」。' },
      ],
    },
    {
      id: 'listen:en:didja-whatcha',
      lang: 'en', cat: 'listen', word: 'd/t + you → 變音連讀',
      essence: 'did you → didja ｜ what are you → whatcha',
      explain: '英文的 d 或 t 碰到後面的 y (you / your)，嘴型會自然滑成「ㄐ / ㄑ」的音！這就是為什麼你聽不懂老外問句開頭。',
      patterns: [/\b(did\s+you|would\s+you|could\s+you|what\s+are\s+you|don't\s+you|got\s+you)\b/i],
      svg: iconSvg('👂', 'd/t + you 變音', '#4ade80'),
      usages: [
        { phrase: 'did you → didja / would you → wouldja', zh: '你剛剛有…嗎／你願意…嗎', why: 'd + y 連唸變成類似「ㄐ」的音。', example: 'Did you see that?', exZh: '你剛剛看到那個了嗎？' },
        { phrase: 'what are you → whatcha / got you → gotcha', zh: '你在幹嘛／抓到你了（懂了）', why: 't + y 連唸變成類似「ㄑ」的音。', example: 'Whatcha doing? / Gotcha!', exZh: '你在幹嘛？／懂了（抓到了）！' },
        { phrase: "don't you → doncha", zh: '你難道不…嗎', why: 't + you 變音。', example: "Don't you remember me?", exZh: '你不記得我了嗎？' },
      ],
      quizzes: [
        { q: '聽到老外說「Gotcha!」，原本是哪兩個字連在一起？', zh: 't + you 變音。', opts: ['Got you（懂了／抓到你了）', 'Go to', 'Got a', 'Good job'], ans: 0, explain: 'Got you → Gotcha! 常用來表示「了解！收到！」或「抓到你了！」。' },
      ],
    },
    {
      id: 'listen:en:linking-flap-h',
      lang: 'en', cat: 'listen', word: '子音連母音 / 彈舌 T / 省略 H',
      essence: '美式口語聽起來「糊成一串」的 3 大秘密',
      explain: '老外講話不是字跟字分開斷句，而是把前一個字的字尾黏到下一個字的字首！知道這 3 條規則，耳朵馬上開竅。',
      patterns: [/\b(pick\s+it\s+up|check\s+it\s+out|tell\s+him|ask\s+her|water|better|bottle|kind\s+of|out\s+of)\b/i],
      svg: iconSvg('🌊', '連音與弱讀規則', '#fbbf24'),
      usages: [
        { phrase: '子音＋母音連讀（check it out → che-ki-dout）', zh: '前字字尾黏到後字字首', why: '英文不會刻意停頓，會像水流一樣接過去。', example: 'Hey, check it out!', exZh: '嘿，快來看看這個！' },
        { phrase: 'Flap T 彈舌音（water → wader / better → bedder）', zh: '夾在兩個母音中間的 t 唸得像輕輕的 d', why: '美式英文為了省力，t 不爆破而輕彈一下。', example: 'Can I get a bottle of water?', exZh: '可以給我一瓶水嗎？' },
        { phrase: 'H 省略（tell him → tell-im / ask her → ask-er）', zh: '句中非重音的 him / her / his 常把 h 吞掉', why: '聽起來像一個字，不要被騙了！', example: 'Just tell him the truth.', exZh: '直接告訴他真相吧。' },
      ],
      quizzes: [
        { q: '美劇裡聽到「tell-im」其實是哪兩個字？', zh: '句中非重音的 h 省略規則。', opts: ['tell him', 'tell them', 'tell me', 'tell time'], ans: 0, explain: '美式口語常把代名詞 him / her 開頭的 h 省略並與前面動詞連讀。' },
      ],
    },
  ];

  window.CORE_CONCEPTS = (Array.isArray(window.CORE_CONCEPTS) ? window.CORE_CONCEPTS : []).concat(EXTRA);
})();
