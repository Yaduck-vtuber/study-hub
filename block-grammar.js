// 🧱 色塊積木基礎文法（實戰地雷與直覺比喻版 · 3 階段 / 9 單元 U1~U9）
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
    oneLiner: '名詞是畫面裡的主角與道具；對話裡提過的物品，第二次要用代名詞（單數 it／複數 them）替換，避免一直重複唸全名！',
    trap: '💣 不可數名詞地雷：information（資訊）、advice（建議）、equipment（裝備）天生不能數，絕對不能加 s，也不能說 an information！（❌ two informations → ✅ some information）',
    formula: [
      { text: 'a key（單數）', pos: 'n' }, { text: '➔', pos: 'sep' }, { text: 'it', pos: 'n' },
      { text: '｜', pos: 'sep' },
      { text: 'two reports（複數）', pos: 'n' }, { text: '➔', pos: 'sep' }, { text: 'them', pos: 'n' },
    ],
    lines: [
      {
        zh: '我寫完兩份報告，並把它們寄給你了。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'finished', pos: 'v', zh: '完成了' },
          { w: 'two', pos: 'func', zh: '兩份' },
          { w: 'reports', pos: 'n', zh: '報告（複數名詞）' },
          { w: 'and', pos: 'func', zh: '並且' },
          { w: 'sent', pos: 'v', zh: '寄出' },
          { w: 'them', pos: 'n', zh: '它們（代替 two reports）' },
        ],
      },
      {
        zh: '我需要更多關於這個任務的資訊。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'need', pos: 'v', zh: '需要' },
          { w: 'more', pos: 'adj', zh: '更多的' },
          { w: 'information', pos: 'n', zh: '資訊（不可數名詞，絕不加 s！）' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'choice',
        prompt: 'I finished two reports and sent ___ to my boss.',
        zh: '代名詞替換：用什麼替換前面的「two reports（兩份報告）」？',
        opts: ['them', 'it', 'they', 'him'],
        ans: 0,
        speakText: 'I finished two reports and sent them to my boss.',
        explain: 'two reports 是複數且放在動詞 sent 後面當受詞，所以用 them（它們），不能用單數 it！',
      },
      {
        type: 'choice',
        prompt: 'We need more ___ before we start the mission.',
        zh: '不可數名詞地雷：哪一個寫法才正確？',
        opts: ['information', 'informations', 'an information', 'many informations'],
        ans: 0,
        speakText: 'We need more information before we start the mission.',
        explain: 'information（資訊）在英文是不可數名詞，永遠不加 -s，也不能加 a / an！',
      },
      {
        type: 'build',
        prompt: '點擊積木拼出：「我找到鑰匙並留著它。」',
        zh: '單數 the key 第二次用 it 替換。',
        blocks: [{ w: 'I', pos: 'n' }, { w: 'found', pos: 'v' }, { w: 'the', pos: 'func' }, { w: 'key', pos: 'n' }, { w: 'and', pos: 'func' }, { w: 'kept', pos: 'v' }, { w: 'it.', pos: 'n' }],
        explain: 'the key 是單數道具，後面用 it 取代最自然。',
      },
    ],
  },
  {
    id: 'U2', stage: '階段一：認識積木（詞性篇）', title: '動詞心臟',
    oneLiner: '一句話只能有一顆心臟！描述狀態的「be 動詞（am/is/are）」與描述動作的「一般動詞（check/like/go）」絕對不能同時擠在同一句！',
    trap: '💣 雙心臟怪物地雷：中文常想說「我有檢查」而誤寫成 ❌ I am check / ❌ He is like it！有一般動詞就直接用，不要多塞 am / is / are！',
    formula: [
      { text: '狀態心臟', pos: 'func' }, { text: 'I', pos: 'n' }, { text: 'am', pos: 'v' }, { text: 'ready', pos: 'adj' },
      { text: '｜', pos: 'sep' },
      { text: '動作心臟', pos: 'func' }, { text: 'I', pos: 'n' }, { text: 'check', pos: 'v' }, { text: 'it', pos: 'n' },
    ],
    lines: [
      {
        zh: '我每天早上都會檢查信箱。（只有一顆動作心臟 check）',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'check', pos: 'v', zh: '檢查（唯一心臟，不可加 am！）' },
          { w: 'my', pos: 'func', zh: '我的' },
          { w: 'email', pos: 'n', zh: '信箱' },
        ],
      },
      {
        zh: '我現在準備好了。（ready 是形容詞，用 be 動詞當心臟）',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'am', pos: 'v', zh: '處於（狀態心臟）' },
          { w: 'ready', pos: 'adj', zh: '準備好的（形容詞）' },
          { w: 'now', pos: 'adv', zh: '現在' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'pick',
        prompt: '抓出「兩顆心臟的怪物」！請點掉多出來的那顆心臟：',
        zh: '原意：我檢查了地圖。（這句塞了 am 和 check 兩顆心臟！）',
        tokens: [{ w: 'I', pos: 'n' }, { w: 'am', pos: 'v' }, { w: 'check', pos: 'v' }, { w: 'the', pos: 'func' }, { w: 'map.', pos: 'n' }],
        ansIndex: 1,
        speakText: 'I check the map.',
        explain: 'check 已經是動作心臟了！把多餘的 am 刪掉，正確是 I check the map.',
      },
      {
        type: 'choice',
        prompt: '下面哪一句「沒有」犯下雙心臟怪物的錯誤？',
        zh: '記住：be 動詞與原形一般動詞不能直接並排。',
        opts: ['He likes this game.', 'He is like this game.', 'I am agree with you.', 'She is go home now.'],
        ans: 0,
        speakText: 'He likes this game.',
        explain: 'like / agree / go 全是一般動詞，前面不可硬加 is 或 am！正確是 He likes this game.',
      },
      {
        type: 'build',
        prompt: '點擊積木拼出正確句子：「我同意你的看法。」',
        zh: 'agree 本身就是動詞心臟，別找 am 幫忙！',
        blocks: [{ w: 'I', pos: 'n' }, { w: 'agree', pos: 'v' }, { w: 'with', pos: 'func' }, { w: 'you.', pos: 'n' }],
        explain: 'agree 是動詞，直接說 I agree with you.（不是 I am agree！）。',
      },
    ],
  },
  {
    id: 'U3', stage: '階段一：認識積木（詞性篇）', title: '形容詞 & 副詞',
    oneLiner: '形容詞是 ⏸️ 靜止畫面（描述主角或道具的長相／狀態）；副詞是 ▶️ 播放畫面（描述動作進行的過程，常加 -ly）。',
    trap: '💣 動態誤用靜態地雷：描述「做某事的過程」一定要用副詞！❌ He runs quick. / ❌ Speak quiet! 都是把靜止畫面拿去當播放畫面用！',
    formula: [
      { text: '⏸️ 靜止', pos: 'func' }, { text: 'a', pos: 'func' }, { text: 'quick（形）', pos: 'adj' }, { text: 'car', pos: 'n' },
      { text: '｜', pos: 'sep' },
      { text: '▶️ 播放', pos: 'func' }, { text: 'runs（動）', pos: 'v' }, { text: 'quickly（副）', pos: 'adv' },
    ],
    lines: [
      {
        zh: '這是一間安靜的房間。（⏸️ 靜止畫面描述 room）',
        tokens: [
          { w: 'This', pos: 'n', zh: '這' },
          { w: 'is', pos: 'v', zh: '是' },
          { w: 'a', pos: 'func', zh: '一間' },
          { w: 'quiet', pos: 'adj', zh: '安靜的（⏸️ 形容詞）' },
          { w: 'room', pos: 'n', zh: '房間' },
        ],
      },
      {
        zh: '她迅速地解開了謎題。（▶️ 播放畫面描述 solved）',
        tokens: [
          { w: 'She', pos: 'n', zh: '她' },
          { w: 'solved', pos: 'v', zh: '解開了（動作）' },
          { w: 'the', pos: 'func', zh: '這個' },
          { w: 'puzzle', pos: 'n', zh: '謎題' },
          { w: 'quickly', pos: 'adv', zh: '迅速地（▶️ 副詞 -ly）' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'choice',
        prompt: 'Please close the door ___. The baby is sleeping.',
        zh: '▶️ 播放畫面：描述「關門的動作過程」，該選哪個？',
        opts: ['quietly', 'quiet', 'quieter', 'quietness'],
        ans: 0,
        speakText: 'Please close the door quietly.',
        explain: '修飾「關門（close）」這個動態過程，必須用副詞 quietly（輕輕地／安靜地）！',
      },
      {
        type: 'choice',
        prompt: 'He answered every question ___.',
        zh: '▶️ 播放畫面：描述「回答的過程很流暢／清楚」。',
        opts: ['clearly', 'clear', 'cleared', 'clarity'],
        ans: 0,
        speakText: 'He answered every question clearly.',
        explain: '修飾動作 answered（回答）要用副詞 clearly（清楚地），不能誤用靜態形容詞 clear。',
      },
      {
        type: 'choice',
        prompt: 'Watch out! That is a ___ road.',
        zh: '⏸️ 靜止畫面：描述「這條路（名詞）」本身的狀態。',
        opts: ['dangerous', 'dangerously', 'danger', 'dangers'],
        ans: 0,
        speakText: 'Watch out! That is a dangerous road.',
        explain: '修飾名詞 road（路）是靜止畫面，要用形容詞 dangerous。',
      },
    ],
  },
  {
    id: 'U4', stage: '階段一：認識積木（詞性篇）', title: '介系詞 & 連接詞',
    oneLiner: '介系詞是「雙面膠」！有些動詞本身碰不到目標，一定要靠介系詞黏起來（例如 search for、wait for、listen to）；連接詞則是黏合句子的膠水。',
    trap: '💣 漏貼雙面膠地雷：中文「聽音樂、等朋友、找鑰匙」都直接接目標，但英文少了雙面膠就錯！（❌ listen music / ❌ wait you / ❌ search the key）',
    formula: [
      { text: 'search（動）', pos: 'v' }, { text: 'for（雙面膠）', pos: 'func' }, { text: 'the key（目標）', pos: 'n' },
      { text: '｜', pos: 'sep' },
      { text: 'listen', pos: 'v' }, { text: 'to', pos: 'func' }, { text: 'music', pos: 'n' },
    ],
    lines: [
      {
        zh: '我們正在尋找隱藏的鑰匙。（search + for 固定搭檔）',
        tokens: [
          { w: 'We', pos: 'n', zh: '我們' },
          { w: 'are', pos: 'v', zh: '正在' },
          { w: 'searching', pos: 'v', zh: '尋找' },
          { w: 'for', pos: 'func', zh: '為了（雙面膠介系詞！）' },
          { w: 'the', pos: 'func', zh: '這把' },
          { w: 'key', pos: 'n', zh: '鑰匙' },
        ],
      },
      {
        zh: '我正在聽音樂並且等我的朋友。',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'listen', pos: 'v', zh: '聽' },
          { w: 'to', pos: 'func', zh: '朝向（listen 必配 to）' },
          { w: 'music', pos: 'n', zh: '音樂' },
          { w: 'and', pos: 'func', zh: '並且（連接詞）' },
          { w: 'wait', pos: 'v', zh: '等待' },
          { w: 'for', pos: 'func', zh: '等待對象必配 for' },
          { w: 'him', pos: 'n', zh: '他' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'choice',
        prompt: 'We need to search ___ the missing clue.',
        zh: '固定搭檔雙面膠：search 要靠哪張雙面膠黏住目標？',
        opts: ['for', 'to', 'at', 'with'],
        ans: 0,
        speakText: 'We need to search for the missing clue.',
        explain: 'search for（尋找…）是超常見固定語塊，別漏掉 for！',
      },
      {
        type: 'choice',
        prompt: 'Please listen ___ me carefully!',
        zh: '固定搭檔雙面膠：listen 一定要配哪個介系詞？',
        opts: ['to', 'for', 'on', 'in'],
        ans: 0,
        speakText: 'Please listen to me carefully!',
        explain: 'listen（傾聽）是不及物動詞，必須靠 to 指向對象 → listen to me。',
      },
      {
        type: 'choice',
        prompt: "Don't leave! Wait ___ me!",
        zh: '固定搭檔雙面膠：「等我一下！」wait 後面要黏什麼？',
        opts: ['for', 'to', 'at', 'of'],
        ans: 0,
        speakText: "Don't leave! Wait for me!",
        explain: 'wait for + 人／事 ＝ 等待某人或某事。',
      },
    ],
  },

  // ==================== 階段二：拼出骨架（句型篇）====================
  {
    id: 'U5', stage: '階段二：拼出骨架（句型篇）', title: '基本動作句（SV / SVO）',
    oneLiner: '英文是直球對決！順序必須是「誰 ➔ 做什麼 ➔ 對誰」，台灣人習慣放前面的「時間、地點」在英文裡一律擺最後！',
    trap: '💣 中式語序地雷：千萬別照中文直譯說 ❌ I yesterday played the game. 或 ❌ I at home ate dinner.！核心動作講完，最後再補地點跟時間！',
    formula: [
      { text: '誰 (S)', pos: 'n' }, { text: '➔', pos: 'sep' },
      { text: '做什麼 (V)', pos: 'v' }, { text: '➔', pos: 'sep' },
      { text: '對誰 (O)', pos: 'n' }, { text: '➔', pos: 'sep' },
      { text: '地點 / 時間', pos: 'adv' },
    ],
    lines: [
      {
        zh: '我昨天玩了這款遊戲。（時間 yesterday 放最後！）',
        tokens: [
          { w: 'I', pos: 'n', zh: '我（誰）' },
          { w: 'played', pos: 'v', zh: '玩了（做什麼）' },
          { w: 'this', pos: 'func', zh: '這款' },
          { w: 'game', pos: 'n', zh: '遊戲（對什麼）' },
          { w: 'yesterday', pos: 'adv', zh: '昨天（時間壓軸放最後！）' },
        ],
      },
      {
        zh: '我每天晚上在家看美劇。（先地點 at home，再時間 every night）',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'watch', pos: 'v', zh: '看' },
          { w: 'shows', pos: 'n', zh: '影集' },
          { w: 'at home', pos: 'func', zh: '在家（地點）' },
          { w: 'every night', pos: 'adv', zh: '每晚（時間放最後）' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'build',
        prompt: '修正中式語序！拼出：「我昨天玩了這款遊戲。」',
        zh: '別把 yesterday 塞在「我」後面，時間要放最後！',
        blocks: [{ w: 'I', pos: 'n' }, { w: 'played', pos: 'v' }, { w: 'this', pos: 'func' }, { w: 'game', pos: 'n' }, { w: 'yesterday.', pos: 'adv' }],
        explain: '英文直球順序：誰 (I) → 做什麼 (played) → 什麼 (this game) → 時間 (yesterday)。',
      },
      {
        type: 'build',
        prompt: '修正中式語序！拼出：「她每天早上喝咖啡。」',
        zh: '把時間 every morning 放在句尾。',
        blocks: [{ w: 'She', pos: 'n' }, { w: 'drinks', pos: 'v' }, { w: 'coffee', pos: 'n' }, { w: 'every', pos: 'func' }, { w: 'morning.', pos: 'adv' }],
        explain: 'She drinks coffee every morning.（不是 She every morning drinks coffee！）。',
      },
      {
        type: 'choice',
        prompt: '「我昨晚在車站遇到他」哪一句語序最道地？',
        zh: '順序：誰 + 動詞 + 對象 + 地點 + 時間。',
        opts: ['I met him at the station last night.', 'I last night met him at the station.', 'I at the station met him last night.', 'I met at the station him last night.'],
        ans: 0,
        speakText: 'I met him at the station last night.',
        explain: '核心先打直球 I met him，最後再依序補上地點 at the station 與時間 last night！',
      },
    ],
  },
  {
    id: 'U6', stage: '階段二：拼出骨架（句型篇）', title: '狀態描述句（SVC）',
    oneLiner: '這是「等號（＝）」句型！用 be 動詞把主角跟狀態畫上等號（The machine ＝ broken），重點是單數配 is、複數配 are！',
    trap: '💣 單複數配錯地雷：I 配 am、單數（He / She / It / The machine）配 is、複數（You / We / They / The machines）一定要配 are！',
    formula: [
      { text: '單數主角', pos: 'n' }, { text: '＝ is', pos: 'v' }, { text: 'broken（狀態）', pos: 'adj' },
      { text: '｜', pos: 'sep' },
      { text: '複數主角', pos: 'n' }, { text: '＝ are', pos: 'v' }, { text: 'ready', pos: 'adj' },
    ],
    lines: [
      {
        zh: '這台機器壞掉了。（The machine ＝ broken）',
        tokens: [
          { w: 'The', pos: 'func', zh: '這台' },
          { w: 'machine', pos: 'n', zh: '機器（單數）' },
          { w: 'is', pos: 'v', zh: '＝（單數配 is）' },
          { w: 'broken', pos: 'adj', zh: '壞掉的（狀態）' },
        ],
      },
      {
        zh: '這些門全部都鎖住了。（These doors ＝ locked）',
        tokens: [
          { w: 'These', pos: 'func', zh: '這些' },
          { w: 'doors', pos: 'n', zh: '門（複數加 s）' },
          { w: 'are', pos: 'v', zh: '＝（複數配 are）' },
          { w: 'locked', pos: 'adj', zh: '鎖住的（狀態）' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'choice',
        prompt: 'The machine ___ broken. We need to fix it.',
        zh: '等號（＝）句型：單數 The machine 該配哪個 be 動詞？',
        opts: ['is', 'are', 'am', 'be'],
        ans: 0,
        speakText: 'The machine is broken.',
        explain: 'The machine 是單數，等號動詞用 is → The machine is broken.',
      },
      {
        type: 'choice',
        prompt: 'You and Tom ___ very good teammates!',
        zh: '單複數搭配：You and Tom 是兩個人（複數）！',
        opts: ['are', 'is', 'am', 'was'],
        ans: 0,
        speakText: 'You and Tom are very good teammates!',
        explain: '兩個人合起來是複數，等號動詞必須用 are！',
      },
      {
        type: 'choice',
        prompt: 'They ___ tired after the long boss fight.',
        zh: '代名詞 They（他們）配哪個等號動詞？',
        opts: ['are', 'is', 'am', 'be'],
        ans: 0,
        speakText: 'They are tired after the long boss fight.',
        explain: 'They 是複數代名詞，固定搭配 are（過去式則用 were）。',
      },
    ],
  },
  {
    id: 'U7', stage: '階段二：拼出骨架（句型篇）', title: '否定句 & 疑問句',
    oneLiner: '說「不」或「發問」時，必須呼叫替身（do / does / did）出來扛時態和單複數，後面的動詞本尊一律「打回原形」！',
    trap: '💣 忘記拔掉 ed / s 地雷：已經呼叫了 did 或 doesn\'t，動詞本尊卻忘記變回原形！（❌ Did you played? / ❌ He doesn\'t likes it.）',
    formula: [
      { text: 'Did（替身扛過去）', pos: 'func' }, { text: 'you', pos: 'n' }, { text: 'play（打回原形！）', pos: 'v' },
      { text: '｜', pos: 'sep' },
      { text: 'He', pos: 'n' }, { text: "doesn't（替身扛 s）", pos: 'func' }, { text: 'like（原形！）', pos: 'v' },
    ],
    lines: [
      {
        zh: '你昨天有看那集嗎？（did 扛了過去式，watch 變回原形）',
        tokens: [
          { w: 'Did', pos: 'func', zh: '替身（負責表示過去）' },
          { w: 'you', pos: 'n', zh: '你' },
          { w: 'watch', pos: 'v', zh: '看（打回原形，絕不加 ed！）' },
          { w: 'it', pos: 'n', zh: '它' },
        ],
      },
      {
        zh: '他不喜歡吃辣。（doesn\'t 扛了三單 s，like 變回原形）',
        tokens: [
          { w: 'He', pos: 'n', zh: '他' },
          { w: "doesn't", pos: 'func', zh: '不（替身已帶 s）' },
          { w: 'like', pos: 'v', zh: '喜歡（打回原形，絕不加 s！）' },
          { w: 'spicy food', pos: 'n', zh: '辣的食物' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'pick',
        prompt: '找出這句話裡「沒拔掉過去式 -ed 的錯誤心臟」：',
        zh: '替身 Did 已經扛了過去式，誰忘了打回原形？',
        tokens: [{ w: 'Did', pos: 'func' }, { w: 'you', pos: 'n' }, { w: 'played', pos: 'v' }, { w: 'this', pos: 'func' }, { w: 'game?', pos: 'n' }],
        ansIndex: 2,
        speakText: 'Did you play this game?',
        explain: 'Did 已經代表過去式了，played 必須拔掉 -ed 打回原形 play → Did you play this game?',
      },
      {
        type: 'pick',
        prompt: '找出這句話裡「沒拔掉 -s 的錯誤心臟」：',
        zh: '替身 doesn\'t 已經扛了第三人稱單數，誰忘了變回原形？',
        tokens: [{ w: 'He', pos: 'n' }, { w: "doesn't", pos: 'func' }, { w: 'likes', pos: 'v' }, { w: 'coffee.', pos: 'n' }],
        ansIndex: 2,
        speakText: "He doesn't like coffee.",
        explain: "doesn't 已經把 s 搶走了！likes 必須拔掉 s → He doesn't like coffee.",
      },
      {
        type: 'choice',
        prompt: '「你昨晚有看到他嗎？」哪一句才是正確的？',
        zh: '呼叫替身 Did，動詞本尊打回原形！',
        opts: ['Did you see him last night?', 'Did you saw him last night?', 'Do you saw him last night?', 'Did you seeing him last night?'],
        ans: 0,
        speakText: 'Did you see him last night?',
        explain: 'Did 已經表示過去，後面用原形 see（不是 saw！）。',
      },
    ],
  },

  // ==================== 階段三：動態對話（時態語氣）====================
  {
    id: 'U8', stage: '階段三：動態對話（時態語氣）', title: '三大基礎時態',
    oneLiner: '時間一改變，動詞心臟的形狀就要跟著變！先抓句尾的「時間關鍵字」（昨天 yesterday／每天 every day／明天 tomorrow），再換上對應形狀的心臟。',
    trap: '💣 忘記變心臟地雷：中文「我昨天看電影」的「看」字不變，但英文看到 yesterday / last night / ago，心臟一定要切換成過去式！',
    formula: [
      { text: 'yesterday', pos: 'adv' }, { text: '➔', pos: 'sep' }, { text: 'watched（過去）', pos: 'v' },
      { text: '｜', pos: 'sep' },
      { text: 'tomorrow', pos: 'adv' }, { text: '➔', pos: 'sep' }, { text: 'will watch（未來）', pos: 'v' },
    ],
    lines: [
      {
        zh: '我昨天看了那部電影。（關鍵字 yesterday ➔ 過去式 watched）',
        tokens: [
          { w: 'I', pos: 'n', zh: '我' },
          { w: 'watched', pos: 'v', zh: '看了（過去式心臟）' },
          { w: 'that', pos: 'func', zh: '那部' },
          { w: 'movie', pos: 'n', zh: '電影' },
          { w: 'yesterday', pos: 'adv', zh: '昨天（時間關鍵字）' },
        ],
      },
      {
        zh: '我們明天會去買新裝備。（關鍵字 tomorrow ➔ 未來 will buy）',
        tokens: [
          { w: 'We', pos: 'n', zh: '我們' },
          { w: 'will', pos: 'func', zh: '將會（未來助動詞）' },
          { w: 'buy', pos: 'v', zh: '買（原形）' },
          { w: 'new gear', pos: 'n', zh: '新裝備' },
          { w: 'tomorrow', pos: 'adv', zh: '明天（時間關鍵字）' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'choice',
        prompt: 'I ___ a great show yesterday.',
        zh: '看時間關鍵字「yesterday（昨天）」選對心臟！',
        opts: ['watched', 'watch', 'will watch', 'watching'],
        ans: 0,
        speakText: 'I watched a great show yesterday.',
        explain: 'yesterday 代表已經過去的時間，心臟要換成過去式 watched。',
      },
      {
        type: 'choice',
        prompt: 'We ___ the final boss tomorrow night.',
        zh: '看時間關鍵字「tomorrow night（明晚）」選對心臟！',
        opts: ['will fight', 'fought', 'fighting', 'fights'],
        ans: 0,
        speakText: 'We will fight the final boss tomorrow night.',
        explain: 'tomorrow night 是未來時間，要用 will + 原形動詞 fight。',
      },
      {
        type: 'choice',
        prompt: 'She ___ to Tokyo two years ago.',
        zh: '看時間關鍵字「two years ago（兩年前）」選不規則過去式！',
        opts: ['went', 'go', 'goes', 'will go'],
        ans: 0,
        speakText: 'She went to Tokyo two years ago.',
        explain: 'ago 表示「…之前（過去）」，go 的過去式是不規則變化 went！',
      },
    ],
  },
  {
    id: 'U9', stage: '階段三：動態對話（時態語氣）', title: '進行式 & 常用助動詞',
    oneLiner: '助動詞（can / must / should / will）是「態度面具」，戴上面具後，後面的動詞必須徹底卸妝（變回原形）！表達「此刻正在做」則用 be + V-ing。',
    trap: '💣 面具後忘記卸妝地雷：戴上 can / must / should 後，絕不能多加 to、s 或 ed！（❌ He can swims. / ❌ We must to go. → ✅ He can swim. / ✅ We must go.）',
    formula: [
      { text: '態度面具', pos: 'func' }, { text: 'can / must', pos: 'func' }, { text: '＋', pos: 'sep' }, { text: '卸妝原形動詞', pos: 'v' },
      { text: '｜', pos: 'sep' },
      { text: '正在做', pos: 'func' }, { text: 'is / are', pos: 'v' }, { text: 'V-ing', pos: 'v' },
    ],
    lines: [
      {
        zh: '他會說日文。（戴上 can 面具，speak 卸妝變原形，不加 s！）',
        tokens: [
          { w: 'He', pos: 'n', zh: '他' },
          { w: 'can', pos: 'func', zh: '能夠（態度面具）' },
          { w: 'speak', pos: 'v', zh: '說（卸妝原形，不加 s！）' },
          { w: 'Japanese', pos: 'n', zh: '日文' },
        ],
      },
      {
        zh: '快看！魔王正在過來了！（be + V-ing 進行式）',
        tokens: [
          { w: 'Look!', pos: 'v', zh: '快看！' },
          { w: 'He', pos: 'n', zh: '他' },
          { w: 'is', pos: 'v', zh: '正在' },
          { w: 'coming', pos: 'v', zh: '過來（V-ing）' },
          { w: 'now', pos: 'adv', zh: '現在' },
        ],
      },
    ],
    quizzes: [
      {
        type: 'pick',
        prompt: '檢查面具後的動詞！請點出「忘了卸妝變原形」的錯字：',
        zh: '戴上態度面具 can 後，動詞本尊不能留著 s！',
        tokens: [{ w: 'She', pos: 'n' }, { w: 'can', pos: 'func' }, { w: 'speaks', pos: 'v' }, { w: 'English', pos: 'n' }, { w: 'well.', pos: 'adv' }],
        ansIndex: 2,
        speakText: 'She can speak English well.',
        explain: '助動詞面具 can 後面必須接原形動詞 speak，把多餘的 s 卸掉！',
      },
      {
        type: 'choice',
        prompt: 'It is getting dark. We must ___ now!',
        zh: '戴上態度面具 must（必須），後面要接哪一個？',
        opts: ['leave', 'to leave', 'leaving', 'left'],
        ans: 0,
        speakText: 'It is getting dark. We must leave now!',
        explain: '助動詞 must 後面直接接卸妝原形 leave，不要多加 to 或變化！',
      },
      {
        type: 'choice',
        prompt: 'Shh! Be quiet! The boss ___ right now.',
        zh: '看到「right now（此刻正在）」，要用進行式！',
        opts: ['is coming', 'can coming', 'come', 'came'],
        ans: 0,
        speakText: 'Shh! Be quiet! The boss is coming right now.',
        explain: '表達此刻正在發生，用進行式 be + V-ing → is coming。',
      },
    ],
  },
];
