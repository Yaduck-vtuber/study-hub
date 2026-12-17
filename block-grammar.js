// 🧱 色塊積木基礎文法（3 階段 / 9 單元 U1~U9）
// 統一詞性色票：n=🟦名詞/代名詞, v=🟥動詞, adj=🟩形容詞, adv=🟧副詞, func=⬜介系詞/功能詞
window.POS_META = {
  n: { label: '名詞 / 代名詞', short: '名', color: '#3b82f6' },
  v: { label: '動詞', short: '動', color: '#ef4444' },
  adj: { label: '形容詞', short: '形', color: '#22c55e' },
  adv: { label: '副詞', short: '副', color: '#f59e0b' },
  func: { label: '介系詞 / 功能詞', short: '功能', color: '#94a3b8' },
};

window.BLOCK_UNITS = [
  // ==================== 階段一：認識積木（詞性篇）====================
  {
    id: 'U1', stage: '階段一：認識積木（詞性篇）', title: '名詞 & 代名詞',
    oneLiner: '名詞就是畫面裡的「主角、NPC、道具」；代名詞（I, you, he, it）用來代替剛提過的人事物，避免一直重複名字。',
    formula: [
      { text: 'a / the', pos: 'func' }, { text: 'key（道具名詞）', pos: 'n' },
      { text: '｜', pos: 'sep' },
      { text: 'He（代名詞）', pos: 'n' }, { text: 'is', pos: 'v' }, { text: 'a', pos: 'func' }, { text: 'hero（人）', pos: 'n' },
    ],
    lines: [
      {
        zh: '我找到了一把鑰匙。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我（代名詞）' },
          { w: 'found', pos: 'v', zh: '找到（find 的過去式）' },
          { w: 'a', pos: 'func', zh: '一把（冠詞）' },
          { w: 'key', pos: 'n', zh: '鑰匙（名詞）' },
        ],
      },
      {
        zh: '他是我們的英雄。',
        tokens: [
          { w: 'He', pos: 'n', zh: '他（代名詞）' },
          { w: 'is', pos: 'v', zh: '是（be 動詞）' },
          { w: 'our', pos: 'func', zh: '我們的' },
          { w: 'hero', pos: 'n', zh: '英雄（名詞）' },
        ],
      },
    ],
    quizzes: [
      { type: 'pick', prompt: '請點出這句話裡的「道具名詞」：', zh: '她拿著一把劍。', tokens: [{ w: 'She', pos: 'n' }, { w: 'holds', pos: 'v' }, { w: 'a', pos: 'func' }, { w: 'sword', pos: 'n' }], ansIndex: 3, explain: 'sword（劍）是畫面裡的具體道具名詞；She 是代名詞。' },
      { type: 'build', prompt: '點擊積木拼出：「他是一位英雄。」', zh: '代名詞放開頭，後面配 be 動詞與名詞。', blocks: [{ w: 'He', pos: 'n' }, { w: 'is', pos: 'v' }, { w: 'a', pos: 'func' }, { w: 'hero.', pos: 'n' }], explain: '英文順序是「誰 (He) + 是 (is) + 一位英雄 (a hero)」。' },
      { type: 'build', prompt: '點擊積木拼出：「它是一張地圖。」', zh: '用代名詞 It 開頭。', blocks: [{ w: 'It', pos: 'n' }, { w: 'is', pos: 'v' }, { w: 'a', pos: 'func' }, { w: 'map.', pos: 'n' }], explain: 'It is a map. ＝ 它是一張地圖。' },
    ],
  },
  {
    id: 'U2', stage: '階段一：認識積木（詞性篇）', title: '動詞（be 動詞 vs. 一般動詞）',
    oneLiner: '動詞是句子的心臟！每個英文句子都要有一顆心臟：描述「是什麼／在哪」用 be 動詞（am/is/are），描述「做什麼動作」用一般動詞，兩者不能直接疊在一起。',
    formula: [
      { text: 'I', pos: 'n' }, { text: 'am（be動詞）', pos: 'v' }, { text: 'ready', pos: 'adj' },
      { text: '｜', pos: 'sep' },
      { text: 'I', pos: 'n' }, { text: 'found（一般動詞）', pos: 'v' }, { text: 'it', pos: 'n' },
    ],
    lines: [
      {
        zh: '我準備好了。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'am', pos: 'v', zh: '是／處於（be 動詞）' },
          { w: 'ready', pos: 'adj', zh: '準備好的（形容詞）' },
        ],
      },
      {
        zh: '我們打開了那扇門。',
        tokens: [
          { w: 'We', pos: 'n', zh: '我們' },
          { w: 'opened', pos: 'v', zh: '打開（一般動詞）' },
          { w: 'the', pos: 'func', zh: '那扇' },
          { w: 'door', pos: 'n', zh: '門' },
        ],
      },
    ],
    quizzes: [
      { type: 'pick', prompt: '請點出這句話裡的「動詞（心臟）」：', zh: '這隻貓睡著了。', tokens: [{ w: 'The', pos: 'func' }, { w: 'cat', pos: 'n' }, { w: 'sleeps', pos: 'v' }, { w: 'quietly', pos: 'adv' }], ansIndex: 2, explain: 'sleeps（睡覺）是負責動作的動詞。' },
      { type: 'build', prompt: '點擊積木拼出：「我準備好了。」', zh: 'ready 是形容詞，需要 be 動詞當心臟！', blocks: [{ w: 'I', pos: 'n' }, { w: 'am', pos: 'v' }, { w: 'ready.', pos: 'adj' }], explain: '形容詞不能當動詞，必須補上 be 動詞 am → I am ready.' },
      { type: 'build', prompt: '點擊積木拼出：「我需要幫忙。」', zh: '一般動詞 need 直接當心臟，不要多加 am！', blocks: [{ w: 'I', pos: 'n' }, { w: 'need', pos: 'v' }, { w: 'help.', pos: 'n' }], explain: 'need 已經是一般動詞，直接說 I need help.，不需要 am。' },
    ],
  },
  {
    id: 'U3', stage: '階段一：認識積木（詞性篇）', title: '形容詞 & 副詞',
    oneLiner: '形容詞（🟩）幫「名詞」加屬性濾鏡（通常放名詞前面）；副詞（🟧）幫「動作」加特效（通常放動詞後面或句尾）。',
    formula: [
      { text: 'a', pos: 'func' }, { text: 'dark（形容詞）', pos: 'adj' }, { text: 'room（名詞）', pos: 'n' },
      { text: '｜', pos: 'sep' },
      { text: 'Run（動詞）', pos: 'v' }, { text: 'fast（副詞）', pos: 'adv' },
    ],
    lines: [
      {
        zh: '這是一間黑暗的房間。',
        tokens: [
          { w: 'It', pos: 'n', zh: '它' },
          { w: 'is', pos: 'v', zh: '是' },
          { w: 'a', pos: 'func', zh: '一間' },
          { w: 'dark', pos: 'adj', zh: '黑暗的（形容詞，修飾 room）' },
          { w: 'room', pos: 'n', zh: '房間' },
        ],
      },
      {
        zh: '她跑得非常快！',
        tokens: [
          { w: 'She', pos: 'n', zh: '她' },
          { w: 'runs', pos: 'v', zh: '跑（動詞）' },
          { w: 'really', pos: 'adv', zh: '非常（副詞）' },
          { w: 'fast', pos: 'adv', zh: '快地（副詞，修飾 runs）' },
        ],
      },
    ],
    quizzes: [
      { type: 'pick', prompt: '請點出幫「動作」加特效的「副詞」：', zh: '請輕聲說話。', tokens: [{ w: 'Please', pos: 'func' }, { w: 'speak', pos: 'v' }, { w: 'softly', pos: 'adv' }], ansIndex: 2, explain: 'softly（輕聲地）修飾動作 speak，-ly 結尾大多是副詞。' },
      { type: 'build', prompt: '點擊積木拼出：「一扇秘密的門。」', zh: '形容詞放在名詞前面。', blocks: [{ w: 'a', pos: 'func' }, { w: 'secret', pos: 'adj' }, { w: 'door', pos: 'n' }], explain: '形容詞 secret 修飾名詞 door，放在它前面。' },
      { type: 'build', prompt: '點擊積木拼出：「他安靜地走路。」', zh: '副詞放在動作後面。', blocks: [{ w: 'He', pos: 'n' }, { w: 'walks', pos: 'v' }, { w: 'quietly.', pos: 'adv' }], explain: 'He walks quietly. ＝ 主詞 + 動詞 + 副詞。' },
    ],
  },
  {
    id: 'U4', stage: '階段一：認識積木（詞性篇）', title: '介系詞 & 連接詞',
    oneLiner: '介系詞（in, on, at）像標示時間／空間座標的圖釘；連接詞（and, but, because）是把兩個短句黏起來的膠水。',
    formula: [
      { text: 'in（圖釘）', pos: 'func' }, { text: 'the box', pos: 'n' },
      { text: '｜', pos: 'sep' },
      { text: 'Wait', pos: 'v' }, { text: 'and（膠水）', pos: 'func' }, { text: 'see', pos: 'v' },
    ],
    lines: [
      {
        zh: '鑰匙在盒子裡面。',
        tokens: [
          { w: 'The', pos: 'func', zh: '這把' },
          { w: 'key', pos: 'n', zh: '鑰匙' },
          { w: 'is', pos: 'v', zh: '在' },
          { w: 'in', pos: 'func', zh: '在…裡面（介系詞）' },
          { w: 'the', pos: 'func', zh: '這個' },
          { w: 'box', pos: 'n', zh: '盒子' },
        ],
      },
      {
        zh: '我很累，但是我很開心。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'am', pos: 'v', zh: '是' },
          { w: 'tired', pos: 'adj', zh: '累的' },
          { w: 'but', pos: 'func', zh: '但是（連接詞）' },
          { w: 'happy', pos: 'adj', zh: '開心的' },
        ],
      },
    ],
    quizzes: [
      { type: 'pick', prompt: '請點出把兩件事黏起來的「連接詞（膠水）」：', zh: '等著看吧。', tokens: [{ w: 'Wait', pos: 'v' }, { w: 'and', pos: 'func' }, { w: 'see', pos: 'v' }], ansIndex: 1, explain: 'and 連接兩個動作 Wait 與 see。' },
      { type: 'build', prompt: '點擊積木拼出：「它在桌子上。」', zh: '接觸表面用介系詞 on。', blocks: [{ w: 'It', pos: 'n' }, { w: 'is', pos: 'v' }, { w: 'on', pos: 'func' }, { w: 'the', pos: 'func' }, { w: 'table.', pos: 'n' }], explain: '介系詞 on 表示「貼在表面上」。' },
      { type: 'build', prompt: '點擊積木拼出：「我很累但很開心。」', zh: '用 but 轉折連接兩個形容詞。', blocks: [{ w: 'I', pos: 'n' }, { w: 'am', pos: 'v' }, { w: 'tired', pos: 'adj' }, { w: 'but', pos: 'func' }, { w: 'happy.', pos: 'adj' }], explain: 'but 用來連接相反語氣的內容。' },
    ],
  },

  // ==================== 階段二：拼出骨架（句型篇）====================
  {
    id: 'U5', stage: '階段二：拼出骨架（句型篇）', title: '基本動作句（SV / SVO）',
    oneLiner: '英文最核心的排隊順序就是「誰 (S) ＋ 做什麼 (V) ＋ 對誰或什麼東西 (O)」。看長句先抓出這三塊，意思就懂八成！',
    formula: [
      { text: '誰 (S)', pos: 'n' }, { text: '＋', pos: 'sep' },
      { text: '做什麼 (V)', pos: 'v' }, { text: '＋', pos: 'sep' },
      { text: '對象／物品 (O)', pos: 'n' },
    ],
    lines: [
      {
        zh: '我需要一瓶藥水。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我（主詞 S）' },
          { w: 'need', pos: 'v', zh: '需要（動詞 V）' },
          { w: 'a', pos: 'func', zh: '一瓶' },
          { w: 'potion', pos: 'n', zh: '藥水（受詞 O）' },
        ],
      },
      {
        zh: '她救了她的朋友。',
        tokens: [
          { w: 'She', pos: 'n', zh: '她（S）' },
          { w: 'saved', pos: 'v', zh: '救了（V）' },
          { w: 'her', pos: 'func', zh: '她的' },
          { w: 'friend', pos: 'n', zh: '朋友（O）' },
        ],
      },
    ],
    quizzes: [
      { type: 'build', prompt: '點擊積木拼出：「我需要一瓶藥水。」', zh: '順序：誰 + 做什麼 + 東西。', blocks: [{ w: 'I', pos: 'n' }, { w: 'need', pos: 'v' }, { w: 'a', pos: 'func' }, { w: 'potion.', pos: 'n' }], explain: '標準 SVO 動作句：I (S) + need (V) + a potion (O)。' },
      { type: 'build', prompt: '點擊積木拼出：「他喜歡這款遊戲。」', zh: '第三人稱單數動詞加 s。', blocks: [{ w: 'He', pos: 'n' }, { w: 'likes', pos: 'v' }, { w: 'this', pos: 'func' }, { w: 'game.', pos: 'n' }], explain: 'He (S) + likes (V) + this game (O)。' },
      { type: 'pick', prompt: '請點出這句話的「動作對象（受詞 O）」：', zh: '我們找到了寶藏。', tokens: [{ w: 'We', pos: 'n' }, { w: 'found', pos: 'v' }, { w: 'the', pos: 'func' }, { w: 'treasure', pos: 'n' }], ansIndex: 3, explain: 'treasure（寶藏）是 found（找到）的對象受詞。' },
    ],
  },
  {
    id: 'U6', stage: '階段二：拼出骨架（句型篇）', title: '狀態描述句（SVC）',
    oneLiner: '用來形容主角「現在是什麼狀態」！中間放 be 動詞或感官動詞（look 看起來、sound 聽起來、feel 感覺），後面直接接形容詞。',
    formula: [
      { text: '主角 (S)', pos: 'n' }, { text: '＋', pos: 'sep' },
      { text: 'be / look / feel (V)', pos: 'v' }, { text: '＋', pos: 'sep' },
      { text: '狀態形容詞 (C)', pos: 'adj' },
    ],
    lines: [
      {
        zh: '這個魔王看起來很生氣。',
        tokens: [
          { w: 'The', pos: 'func', zh: '這個' },
          { w: 'boss', pos: 'n', zh: '魔王（S）' },
          { w: 'looks', pos: 'v', zh: '看起來（感官動詞）' },
          { w: 'angry', pos: 'adj', zh: '生氣的（狀態形容詞）' },
        ],
      },
      {
        zh: '那個計畫聽起來很棒！',
        tokens: [
          { w: 'That', pos: 'func', zh: '那個' },
          { w: 'plan', pos: 'n', zh: '計畫（S）' },
          { w: 'sounds', pos: 'v', zh: '聽起來（感官動詞）' },
          { w: 'great', pos: 'adj', zh: '很棒的（狀態形容詞）' },
        ],
      },
    ],
    quizzes: [
      { type: 'build', prompt: '點擊積木拼出：「魔王看起來很生氣。」', zh: '感官動詞 looks 後面接形容詞。', blocks: [{ w: 'The', pos: 'func' }, { w: 'boss', pos: 'n' }, { w: 'looks', pos: 'v' }, { w: 'angry.', pos: 'adj' }], explain: 'The boss (S) + looks (V) + angry (C)。' },
      { type: 'build', prompt: '點擊積木拼出：「這聽起來很棒。」', zh: '美劇高頻回應句！', blocks: [{ w: 'That', pos: 'n' }, { w: 'sounds', pos: 'v' }, { w: 'great.', pos: 'adj' }], explain: 'That sounds great! 是同意別人提議最自然的講法。' },
      { type: 'pick', prompt: '請點出描述主角狀態的「形容詞」：', zh: '這道門很重。', tokens: [{ w: 'This', pos: 'func' }, { w: 'door', pos: 'n' }, { w: 'feels', pos: 'v' }, { w: 'heavy', pos: 'adj' }], ansIndex: 3, explain: 'heavy（重的）是補充說明 door 狀態的形容詞。' },
    ],
  },
  {
    id: 'U7', stage: '階段二：拼出骨架（句型篇）', title: '否定句 & 疑問句',
    oneLiner: '對話最常用「不要／沒有」跟「發問」！一般動詞要找助動詞 do / don\'t 幫忙；be 動詞則是直接移到前面就能發問。',
    formula: [
      { text: "Don't（別…）", pos: 'func' }, { text: '原形動詞', pos: 'v' },
      { text: '｜', pos: 'sep' },
      { text: 'Where（5W1H）', pos: 'func' }, { text: 'are', pos: 'v' }, { text: 'you?', pos: 'n' },
    ],
    lines: [
      {
        zh: '別動！',
        tokens: [
          { w: "Don't", pos: 'func', zh: '不要（否定祈使）' },
          { w: 'move', pos: 'v', zh: '移動（原形動詞）' },
        ],
      },
      {
        zh: '你在哪裡？',
        tokens: [
          { w: 'Where', pos: 'func', zh: '在哪裡（疑問詞）' },
          { w: 'are', pos: 'v', zh: '在（be 動詞移到主詞前）' },
          { w: 'you', pos: 'n', zh: '你' },
        ],
      },
    ],
    quizzes: [
      { type: 'build', prompt: '點擊積木拼出：「別擔心。」', zh: 'Don\'t + 原形動詞。', blocks: [{ w: "Don't", pos: 'func' }, { w: 'worry.', pos: 'v' }], explain: "否定祈使句：Don't + 原形動詞。" },
      { type: 'build', prompt: '點擊積木拼出：「你在哪裡？」', zh: '疑問詞 Where 放最前面，be 動詞緊跟在後。', blocks: [{ w: 'Where', pos: 'func' }, { w: 'are', pos: 'v' }, { w: 'you?', pos: 'n' }], explain: 'Where are you? 是問句標準順序。' },
      { type: 'build', prompt: '點擊積木拼出：「我不知道。」', zh: '一般動詞 know 需要 don\'t 幫忙否定。', blocks: [{ w: 'I', pos: 'n' }, { w: "don't", pos: 'func' }, { w: 'know.', pos: 'v' }], explain: "一般動詞否定用 don't + 原形動詞 → I don't know." },
    ],
  },

  // ==================== 階段三：動態對話（時態語氣）====================
  {
    id: 'U8', stage: '階段三：動態對話（時態語氣）', title: '三大基礎時態（現在／過去／未來）',
    oneLiner: '中文靠「昨天、明天」表達時間，英文還要同步改變「動詞的樣子」：現在用原形、過去加 -ed（或不規則）、未來加 will！',
    formula: [
      { text: '過去', pos: 'func' }, { text: 'played', pos: 'v' },
      { text: '→', pos: 'sep' },
      { text: '現在', pos: 'func' }, { text: 'play', pos: 'v' },
      { text: '→', pos: 'sep' },
      { text: '未來', pos: 'func' }, { text: 'will play', pos: 'v' },
    ],
    lines: [
      {
        zh: '我昨天玩了它。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'played', pos: 'v', zh: '玩了（過去式 -ed）' },
          { w: 'it', pos: 'n', zh: '它' },
          { w: 'yesterday', pos: 'adv', zh: '昨天（時間副詞）' },
        ],
      },
      {
        zh: '我明天會回來。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'will', pos: 'func', zh: '將會（未來助動詞）' },
          { w: 'return', pos: 'v', zh: '回來（原形動詞）' },
          { w: 'tomorrow', pos: 'adv', zh: '明天' },
        ],
      },
    ],
    quizzes: [
      { type: 'build', prompt: '點擊積木拼出：「我昨天玩了它。」', zh: '時間放最後，動詞用過去式 played。', blocks: [{ w: 'I', pos: 'n' }, { w: 'played', pos: 'v' }, { w: 'it', pos: 'n' }, { w: 'yesterday.', pos: 'adv' }], explain: '英文習慣把時間副詞 yesterday 放在句尾。' },
      { type: 'build', prompt: '點擊積木拼出：「我會找到你的。」', zh: '未來式 will + 原形動詞。', blocks: [{ w: 'I', pos: 'n' }, { w: 'will', pos: 'func' }, { w: 'find', pos: 'v' }, { w: 'you.', pos: 'n' }], explain: 'will 後面一律接原形動詞 find。' },
      { type: 'pick', prompt: '請點出代表「過去已經發生」的動詞：', zh: '我們昨天贏了比賽。', tokens: [{ w: 'We', pos: 'n' }, { w: 'won', pos: 'v' }, { w: 'the', pos: 'func' }, { w: 'match', pos: 'n' }], ansIndex: 1, explain: 'won 是 win 的過去式，表示已經贏了。' },
    ],
  },
  {
    id: 'U9', stage: '階段三：動態對話（時態語氣）', title: '進行式 & 常用助動詞',
    oneLiner: '「正在做」用 be + V-ing；想加上語氣（能 can、必須 must、應該 should），就把助動詞插在原形動詞前面！',
    formula: [
      { text: 'He', pos: 'n' }, { text: 'is coming（正在）', pos: 'v' },
      { text: '｜', pos: 'sep' },
      { text: 'We', pos: 'n' }, { text: 'must（必須）', pos: 'func' }, { text: 'go', pos: 'v' },
    ],
    lines: [
      {
        zh: '他正在過來！',
        tokens: [
          { w: 'He', pos: 'n', zh: '他' },
          { w: 'is', pos: 'v', zh: '正在（be 動詞）' },
          { w: 'coming', pos: 'v', zh: '過來（V-ing）' },
        ],
      },
      {
        zh: '我們現在必須走了。',
        tokens: [
          { w: 'We', pos: 'n', zh: '我們' },
          { w: 'must', pos: 'func', zh: '必須（語氣助動詞）' },
          { w: 'go', pos: 'v', zh: '走（原形動詞）' },
          { w: 'now', pos: 'adv', zh: '現在' },
        ],
      },
    ],
    quizzes: [
      { type: 'build', prompt: '點擊積木拼出：「他正在過來！」', zh: '現在進行式：主詞 + is + V-ing。', blocks: [{ w: 'He', pos: 'n' }, { w: 'is', pos: 'v' }, { w: 'coming!', pos: 'v' }], explain: 'be 動詞 + V-ing 表示此刻正在發生的動作。' },
      { type: 'build', prompt: '點擊積木拼出：「我們現在必須走了。」', zh: '助動詞 must 後面接原形動詞 go。', blocks: [{ w: 'We', pos: 'n' }, { w: 'must', pos: 'func' }, { w: 'go', pos: 'v' }, { w: 'now.', pos: 'adv' }], explain: '助動詞 (can / must / should / will) 後面一律接原形動詞！' },
      { type: 'build', prompt: '點擊積木拼出：「我可以幫你。」', zh: '用助動詞 can 表達「能夠」。', blocks: [{ w: 'I', pos: 'n' }, { w: 'can', pos: 'func' }, { w: 'help', pos: 'v' }, { w: 'you.', pos: 'n' }], explain: 'I can help you. ＝ 主詞 + 助動詞 can + 原形動詞 + 受詞。' },
    ],
  },
];
