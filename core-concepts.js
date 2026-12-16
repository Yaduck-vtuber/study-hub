// 核心字圖像概念庫（Core Image Concepts）：12 個英文高頻萬用動詞＆介系詞 ＋ 8 個日文核心動詞／複合動詞
// 每個概念附專屬 SVG 向量示意圖、衍生片語畫面解說、影片實戰句比對規則、直覺測驗題
window.CORE_CONCEPTS = [
  // ==================== 英文核心動詞 (7) ====================
  {
    id: 'core:en:take',
    lang: 'en',
    cat: 'verb',
    word: 'take',
    essence: '從外部 → 拿到自己範圍內',
    explain: '不管主體是人、時間還是物體，只要把「外面的東西」納進「自己的範圍／身體／掌控裡」，老外都用 take。',
    patterns: [/\b(take|takes|took|taken|taking)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="68" cy="48" r="34" fill="#1d2c4d" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 4"/>
      <circle cx="54" cy="36" r="8" stroke="#eef1f7" stroke-width="2"/>
      <path d="M54 44v18M44 52h20M54 62l-8 12M54 62l8 12" stroke="#eef1f7" stroke-width="2" stroke-linecap="round"/>
      <circle cx="176" cy="48" r="14" fill="#2563eb" fill-opacity=".28" stroke="#60a5fa" stroke-width="2"/>
      <text x="176" y="52" text-anchor="middle" fill="#93c5fd" font-size="11" font-weight="700">外</text>
      <path d="M158 48H96" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
      <path d="M104 41l-9 7 9 7" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="82" y="52" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">內</text>
    </svg>`,
    usages: [
      { phrase: 'take medicine', zh: '吃藥', why: '把外面的藥「納進」身體內部。', example: 'Remember to take your medicine.', exZh: '記得吃藥。' },
      { phrase: 'take a bus / taxi', zh: '搭公車／計程車', why: '選中這台車並納入自己的移動工具。', example: "Let's take a taxi home.", exZh: '我們搭計程車回家吧。' },
      { phrase: 'take 10 minutes', zh: '花費 10 分鐘', why: '這件事把 10 分鐘「佔用進來」。', example: 'It takes 10 minutes on foot.', exZh: '走路要花 10 分鐘。' },
      { phrase: 'take off', zh: '起飛／脫掉／請假', why: 'take（拿住）＋ off（脫離表面）→ 脫離地面、脫離身體、脫離工作。', example: 'The plane took off on time.', exZh: '飛機準時起飛了。' },
    ],
    quizzes: [
      { q: '「吃藥」英文為什麼說 ___ medicine？', zh: '提示：把外部的藥納進身體裡。', opts: ['take', 'make', 'put', 'run'], ans: 0, explain: 'take 的核心畫面是「從外部拿到內部」，所以吃藥用 take medicine。' },
      { q: 'The plane will take ___ in 5 minutes.（飛機 5 分鐘後起飛）', zh: '提示：脫離地面表面。', opts: ['off', 'in', 'on', 'with'], ans: 0, explain: 'off 代表「脫離接觸面」，飛機離開跑道就是 take off。' },
    ],
  },
  {
    id: 'core:en:get',
    lang: 'en',
    cat: 'verb',
    word: 'get',
    essence: '從「沒有」→ 變成「有／到達某狀態」',
    explain: 'get 的核心不是動作本身，而是「狀態的改變」：原本沒有→拿到；原本不在那→到達；原本不冷→變冷。',
    patterns: [/\b(get|gets|got|gotten|getting)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="28" width="58" height="40" rx="12" fill="#1e2436" stroke="#64748b" stroke-width="2"/>
      <text x="47" y="52" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="700">狀態 A</text>
      <path d="M84 48h48" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
      <path d="M124 41l9 7-9 7" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="142" y="28" width="60" height="40" rx="12" fill="#1d3658" stroke="#4ade80" stroke-width="2"/>
      <text x="172" y="52" text-anchor="middle" fill="#86efac" font-size="12" font-weight="700">狀態 B</text>
    </svg>`,
    usages: [
      { phrase: 'get tired / get dark', zh: '變累／天黑了', why: '狀態從「不累」變成「累」。', example: "It's getting dark outside.", exZh: '外面天快黑了。' },
      { phrase: 'get home', zh: '到家', why: '位置狀態變成「在家」。', example: 'Text me when you get home.', exZh: '到家傳訊息給我。' },
      { phrase: 'I get it!', zh: '我懂了！', why: '腦袋從「不懂」變成「拿到這個意思」。', example: 'Oh, now I get it!', exZh: '喔，我現在懂了！' },
      { phrase: 'get over it', zh: '熬過去／釋懷', why: 'get（進入狀態）＋ over（跨越障礙）→ 跨過傷痛。', example: "You'll get over it soon.", exZh: '你很快就會走過去的。' },
    ],
    quizzes: [
      { q: '「天慢慢變冷了」最道地的說法是 It is ___ cold.', zh: '提示：狀態從不冷變成冷。', opts: ['getting', 'making', 'putting', 'taking'], ans: 0, explain: '表示「逐漸變成某種狀態」，口語最常用 get + 形容詞。' },
      { q: '「我懂你的意思了」老外常說 I ___ it.', zh: '提示：從不懂變成拿到這個概念。', opts: ['get', 'do', 'put', 'keep'], ans: 0, explain: 'I get it! 是美劇最高頻口語之一，代表「我懂了」。' },
    ],
  },
  {
    id: 'core:en:make',
    lang: 'en',
    cat: 'verb',
    word: 'make',
    essence: '從無到有 → 造出結果／促成',
    explain: 'make 強調「原本不存在，經由你的動作產生了新結果」（造出蛋糕、造出決定、讓別人開心）。',
    patterns: [/\b(make|makes|made|making)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="48" cy="48" r="16" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="48" y="52" text-anchor="middle" fill="#94a3b8" font-size="11">無</text>
      <path d="M74 48h54" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 41l9 7-9 7" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="168,24 176,40 194,42 181,54 184,72 168,63 152,72 155,54 142,42 160,40" fill="#fbbf24" fill-opacity=".25" stroke="#fbbf24" stroke-width="2"/>
    </svg>`,
    usages: [
      { phrase: 'make a decision', zh: '做決定', why: '原本沒決定，造出一個決定。', example: 'We need to make a decision.', exZh: '我們得做個決定。' },
      { phrase: 'make sense', zh: '有道理／說得通', why: '這句話「產生了合理的意思」。', example: 'That makes total sense!', exZh: '那完全說得通！' },
      { phrase: 'make it', zh: '成功做到／趕得上', why: '把這件事「造出來＝成功達成」。', example: 'We finally made it!', exZh: '我們終於做到了！' },
      { phrase: 'make me happy', zh: '讓我開心', why: '促成「我開心」這個結果。', example: 'This song makes me happy.', exZh: '這首歌讓我很開心。' },
    ],
    quizzes: [
      { q: '「那很有道理」英文常說 That ___ sense.', zh: '提示：產生出合理的意義。', opts: ['makes', 'takes', 'does', 'gets'], ans: 0, explain: 'make sense 是美劇超高頻片語，意為「有道理、合理」。' },
      { q: '「我們終於成功撐過來了！」We ___ it!', zh: '提示：成功達成某件事。', opts: ['made', 'put', 'kept', 'ran'], ans: 0, explain: 'make it 有「成功做到、及時趕到」的意思。' },
    ],
  },
  {
    id: 'core:en:put',
    lang: 'en',
    cat: 'verb',
    word: 'put',
    essence: '穩穩放進某個位置／狀態',
    explain: 'put 就像「手把東西放到定點停住」：不只放實體物品，也可以把人放進某種處境、把話放進嘴裡。',
    patterns: [/\b(put|puts|putting)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="92" y="16" width="36" height="24" rx="6" fill="#2563eb" fill-opacity=".35" stroke="#60a5fa" stroke-width="2"/>
      <path d="M110 44v22" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
      <path d="M103 58l7 9 7-9" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="48" y1="74" x2="172" y2="74" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    usages: [
      { phrase: 'put on', zh: '穿上／戴上', why: '把衣服「放到」身體表面（on）。', example: 'Put on your jacket.', exZh: '穿上你的外套。' },
      { phrase: 'put off', zh: '延期／推遲', why: '把時間「放離」現在（off＝離開）。', example: "Don't put it off until tomorrow.", exZh: '別拖到明天。' },
      { phrase: 'put up with', zh: '忍受', why: '把討厭的事先「架高放著」跟它共處。', example: "I can't put up with this noise.", exZh: '我受不了這噪音。' },
      { phrase: 'How do I put this?', zh: '我該怎麼說呢？', why: '該怎麼把想法「擺放成」句子。', example: 'How should I put this nicely?', exZh: '我該怎麼委婉地說呢？' },
    ],
    quizzes: [
      { q: '「穿上外套」是 ___ on your coat.', zh: '提示：把外套放到身體表面。', opts: ['put', 'take', 'turn', 'run'], ans: 0, explain: 'put（放）＋ on（表面）＝ 穿上／戴上。' },
      { q: '「不要把工作拖延到下週」Don\'t put it ___ until next week.', zh: '提示：放離原本的時間點。', opts: ['off', 'in', 'up', 'by'], ans: 0, explain: 'put off 表示「延期、拖延」。' },
    ],
  },
  {
    id: 'core:en:turn',
    lang: 'en',
    cat: 'verb',
    word: 'turn',
    essence: '旋轉 → 改變方向或性質',
    explain: 'turn 的畫面是「轉動旋鈕／轉彎」：方向轉了、狀態翻轉了（變紅、開關電器、結果竟然變成…）。',
    patterns: [/\b(turn|turns|turned|turning)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M62 66A42 42 0 1 1 154 66" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
      <path d="M148 56l7 11 10-7" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="110" cy="52" r="10" fill="#2563eb" fill-opacity=".35" stroke="#93c5fd" stroke-width="2"/>
    </svg>`,
    usages: [
      { phrase: 'turn on / turn off', zh: '打開／關掉電器', why: '以前電器都要「轉動旋鈕」來開關。', example: 'Please turn off the lights.', exZh: '請關燈。' },
      { phrase: 'turn out', zh: '結果竟然是…', why: '事情轉了一圈「顯露出來（out）」。', example: 'It turned out to be true.', exZh: '結果那竟然是真的。' },
      { phrase: 'turn down', zh: '調小聲／拒絕', why: '旋鈕往下轉（調小），或把提案壓下去（拒絕）。', example: 'He turned down the offer.', exZh: '他拒絕了那個提議。' },
      { phrase: 'turn into', zh: '變成…', why: '徹底翻轉進入另一個形態。', example: 'The frog turned into a prince.', exZh: '青蛙變成了王子。' },
    ],
    quizzes: [
      { q: '「結果一切都很順利」Everything turned ___ fine.', zh: '提示：結果最後顯露「出來」。', opts: ['out', 'in', 'off', 'by'], ans: 0, explain: 'turn out 是美劇超常見句型，表示「結果原來是…」。' },
      { q: '「把音量調小／拒絕邀請」都是 turn ___.', zh: '提示：往下壓低。', opts: ['down', 'up', 'into', 'over'], ans: 0, explain: 'turn down 既可指「調小音量」，也常指「婉拒」。' },
    ],
  },
  {
    id: 'core:en:keep',
    lang: 'en',
    cat: 'verb',
    word: 'keep',
    essence: '維持不變 → 繼續留住狀態',
    explain: 'keep 就像「雙手護著火苗不讓它熄滅」：保持原樣、繼續做下去、替人保管。',
    patterns: [/\b(keep|keeps|kept|keeping)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="34" width="128" height="28" rx="14" fill="#143a2b" stroke="#4ade80" stroke-width="2"/>
      <path d="M68 48h84" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
      <path d="M144 41l9 7-9 7" stroke="#86efac" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    usages: [
      { phrase: 'keep going', zh: '繼續加油／別停', why: '維持「往前走」的狀態。', example: "Don't give up, keep going!", exZh: '別放棄，繼續往前！' },
      { phrase: 'keep a secret', zh: '保守秘密', why: '把秘密「留住」不外洩。', example: 'Can you keep a secret?', exZh: '你能保守秘密嗎？' },
      { phrase: 'keep in touch', zh: '保持聯絡', why: '維持彼此有接觸（touch）的狀態。', example: "Let's keep in touch!", exZh: '我們保持聯絡！' },
      { phrase: 'keep up with', zh: '跟上進度', why: '維持在同樣高度（up）一起前進。', example: "It's hard to keep up with him.", exZh: '很難跟上他的步調。' },
    ],
    quizzes: [
      { q: '「繼續努力別停下！」___ going!', zh: '提示：維持某個動作繼續下去。', opts: ['Keep', 'Take', 'Put', 'Break'], ans: 0, explain: 'keep + V-ing 表示「持續做某事」。' },
      { q: '「保持聯絡」英文是 keep ___ touch.', zh: '提示：維持在聯絡的狀態裡。', opts: ['in', 'off', 'out', 'down'], ans: 0, explain: 'keep in touch 是日常道別必背片語。' },
    ],
  },
  {
    id: 'core:en:run',
    lang: 'en',
    cat: 'verb',
    word: 'run',
    essence: '順暢連續移動 → 運作／耗盡',
    explain: 'run 不只是「人用跑的」！水流、機器運轉、公司經營、時間流逝，只要是「連續順暢在跑」，全部用 run。',
    patterns: [/\b(run|runs|ran|running)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 58c24-26 50-26 74 0s50 26 74-10" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
      <path d="M174 44l12 2-3 12" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    usages: [
      { phrase: 'run out of', zh: '用光了', why: '裡面的東西一直流「跑光出來（out）」。', example: "We're running out of time!", exZh: '我們沒時間了！' },
      { phrase: 'run into', zh: '巧遇／撞見', why: '走著走著直接「撞進（into）」某人。', example: 'I ran into an old friend.', exZh: '我巧遇一位老朋友。' },
      { phrase: 'run a shop', zh: '經營一家店', why: '讓這家店順暢「運轉」下去。', example: 'She runs a small cafe.', exZh: '她經營一家小咖啡廳。' },
      { phrase: 'My nose is running', zh: '我在流鼻水', why: '鼻水連續不斷往下流。', example: 'My nose is running today.', exZh: '我今天一直流鼻水。' },
    ],
    quizzes: [
      { q: '「我手機快沒電／我們沒時間了」We are running ___ of time!', zh: '提示：跑光「出去」了。', opts: ['out', 'in', 'on', 'over'], ans: 0, explain: 'run out of 是遊戲和美劇超高頻片語，意為「耗盡、用光」。' },
      { q: '「我在路上巧遇她」I ran ___ her on the street.', zh: '提示：走著走著撞進去。', opts: ['into', 'off', 'up', 'down'], ans: 0, explain: 'run into + 人 表示「偶然遇見」。' },
    ],
  },

  // ==================== 英文核心介系詞 (5) ====================
  {
    id: 'core:en:up',
    lang: 'en',
    cat: 'prep',
    word: 'up',
    essence: '向上 ↑ ／ 做到滿、徹底完成',
    explain: 'up 除了「往上」，在片語裡最常表示「裝滿到頂點＝徹底做完」（eat up 吃光、clean up 清乾淨、give up 徹底放棄）。',
    patterns: [/\b(wake|give|pick|look|make|clean|eat|grow|show|end|cheer|hurry|mess|break)\s+up\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="66" y1="22" x2="154" y2="22" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M110 76V30" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
      <path d="M98 42l12-14 12 14" stroke="#4ade80" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="110" y="16" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">頂點／完成</text>
    </svg>`,
    usages: [
      { phrase: 'eat up / drink up', zh: '吃光光／喝光', why: '把食物吃到「徹底結束」。', example: 'Eat up your dinner!', exZh: '把晚餐吃光光！' },
      { phrase: 'show up', zh: '現身／露面', why: '從看不見的地方「冒上來」出現。', example: "He didn't show up today.", exZh: '他今天沒出現。' },
      { phrase: 'end up', zh: '最後竟然變成…', why: '一路走到終點頂端。', example: 'We ended up staying home.', exZh: '我們最後還是待在家。' },
      { phrase: 'cheer up', zh: '振作起來', why: '把低落的心情「拉上去」。', example: 'Cheer up! It will be okay.', exZh: '打起精神！會沒事的。' },
    ],
    quizzes: [
      { q: '「打起精神來！」Cheer ___!', zh: '提示：把情緒往上拉。', opts: ['up', 'off', 'out', 'over'], ans: 0, explain: 'cheer up 是把低落心情往上提，意為「振作」。' },
      { q: '「他沒有現身」He didn\'t show ___.', zh: '提示：從視野外冒上來。', opts: ['up', 'down', 'off', 'away'], ans: 0, explain: 'show up 表示「出現、露面」。' },
    ],
  },
  {
    id: 'core:en:out',
    lang: 'en',
    cat: 'prep',
    word: 'out',
    essence: '從內部 → 到外部（顯露／結束）',
    explain: 'out 就像「從盒子裡走出來」：藏著的秘密曝光（find out）、想出答案（figure out）、東西用完（sold out）。',
    patterns: [/\b(find|figure|work|hang|check|watch|look|come|turn|run|sell|pass|freak)\s+out\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="24" width="58" height="48" rx="10" fill="#1d263d" stroke="#60a5fa" stroke-width="2"/>
      <path d="M84 48h78" stroke="#f9a8d4" stroke-width="3" stroke-linecap="round"/>
      <path d="M153 40l10 8-10 8" stroke="#f9a8d4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="176" cy="48" r="8" fill="#f9a8d4"/>
    </svg>`,
    usages: [
      { phrase: 'figure out', zh: '想通／弄清楚', why: '從一團迷霧裡把答案「抓出來」。', example: "I'll figure it out.", exZh: '我會想辦法的。' },
      { phrase: 'find out', zh: '發現真相／查明', why: '把藏在裡面的真相「找出來」。', example: 'Wait until she finds out.', exZh: '等她發現真相就知道了。' },
      { phrase: 'hang out', zh: '出去玩／鬼混', why: '走出家門在外面晃。', example: 'Want to hang out later?', exZh: '等一下要出去晃晃嗎？' },
      { phrase: 'watch out', zh: '小心！', why: '把注意力往外面看清危險。', example: 'Watch out! A car is coming!', exZh: '小心！有車來了！' },
    ],
    quizzes: [
      { q: '「我會把這題弄清楚的」I will figure it ___.', zh: '提示：把答案從迷霧中抓出來。', opts: ['out', 'in', 'on', 'down'], ans: 0, explain: 'figure out 是美劇前 10 名常用片語，意為「想通、搞懂」。' },
      { q: '「週末一起出去晃晃吧」Let\'s hang ___ this weekend.', zh: '提示：出門在外面聚。', opts: ['out', 'off', 'over', 'by'], ans: 0, explain: 'hang out 表示「跟朋友出門閒晃、聚聚」。' },
    ],
  },
  {
    id: 'core:en:on',
    lang: 'en',
    cat: 'prep',
    word: 'on',
    essence: '緊緊接觸表面 → 運作／持續中',
    explain: 'on 的核心是「貼在表面、接通接觸點」：電器接通電源（on）、衣服貼在身上（put on）、動作持續接下去（hold on / go on）。',
    patterns: [/\b(hold|go|carry|keep|come|count|depend|put|turn|try)\s+on\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="42" y1="64" x2="178" y2="64" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
      <circle cx="110" cy="48" r="15" fill="#2563eb" fill-opacity=".35" stroke="#60a5fa" stroke-width="3"/>
      <circle cx="110" cy="64" r="4" fill="#4ade80"/>
    </svg>`,
    usages: [
      { phrase: 'Hold on!', zh: '等一下！／抓緊！', why: '手「緊緊抓在接觸面上」別放開。', example: 'Hold on a second!', exZh: '等我一秒！' },
      { phrase: 'Go on', zh: '繼續說／繼續做', why: '沿著這條軌道「持續接下去」。', example: "Go on, I'm listening.", exZh: '你繼續說，我在聽。' },
      { phrase: 'count on', zh: '依靠／指望', why: '把信任「壓在某人身上」。', example: 'You can count on me.', exZh: '你可以信賴我。' },
      { phrase: 'What is going on?', zh: '發生什麼事了？', why: '現在有什麼事正在「進行運作中」。', example: "Hey, what's going on here?", exZh: '嘿，這裡發生什麼事了？' },
    ],
    quizzes: [
      { q: '「等一下！」美劇最常聽到的是 Hold ___!', zh: '提示：先抓住停在這裡。', opts: ['on', 'off', 'out', 'away'], ans: 0, explain: 'Hold on! 可指「稍等一下」或「抓緊」。' },
      { q: '「你可以指望我」You can count ___ me.', zh: '提示：把信任放在對方身上。', opts: ['on', 'off', 'out', 'down'], ans: 0, explain: 'count on + 人 ＝ 依靠、信賴某人。' },
    ],
  },
  {
    id: 'core:en:off',
    lang: 'en',
    cat: 'prep',
    word: 'off',
    essence: '脫離接觸表面 → 斷開／離開',
    explain: 'off 是 on 的完全相反！只要原本貼著的東西「分開了」：電器斷電、飛機離地、打折減價（20% off）、休假離開工作。',
    patterns: [/\b(take|turn|put|cut|get|show|pay|call|cool|back)\s+off\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="42" y1="72" x2="178" y2="72" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="132" cy="30" r="14" fill="#7f1d1d" fill-opacity=".45" stroke="#f87171" stroke-width="2.5"/>
      <path d="M84 62l34-22" stroke="#f87171" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 4"/>
      <path d="M108 38l11 1-4 11" stroke="#f87171" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    usages: [
      { phrase: 'call off', zh: '取消', why: '打電話把原本的活動「切斷脫離」。', example: 'They called off the meeting.', exZh: '他們取消了會議。' },
      { phrase: 'pay off', zh: '還清／得到回報', why: '把債務付到「完全脫離」，努力終於有回報。', example: 'All your hard work paid off!', exZh: '你所有的努力都得到回報了！' },
      { phrase: 'show off', zh: '炫耀', why: '把自己「特別獨立出來」給大家看。', example: "He's just showing off.", exZh: '他只是在愛現啦。' },
      { phrase: 'day off', zh: '休假日', why: '「脫離」上班的那一天。', example: 'I have a day off tomorrow.', exZh: '我明天放假。' },
    ],
    quizzes: [
      { q: '「你的努力終於有回報了！」Your hard work finally paid ___.', zh: '提示：還清、結清帶來回報。', opts: ['off', 'on', 'in', 'to'], ans: 0, explain: 'pay off 有「還清債務」和「努力獲得回報」的意思。' },
      { q: '「他們取消了比賽」They called ___ the game.', zh: '提示：切斷脫離原定計畫。', opts: ['off', 'on', 'up', 'in'], ans: 0, explain: 'call off ＝ 取消活動或計畫。' },
    ],
  },
  {
    id: 'core:en:over',
    lang: 'en',
    cat: 'prep',
    word: 'over',
    essence: '劃弧線跨越過去 → 結束／翻轉／重複',
    explain: 'over 的畫面是一道彩虹弧線「從這頭跨到那頭」：跨完就結束（game over）、跨過難關（get over）、從頭再看一遍（go over）。',
    patterns: [/\b(game\s+over|get\s+over|go\s+over|take\s+over|think\s+over|come\s+over|all\s+over)\b/i],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="92" y="52" width="36" height="24" rx="6" fill="#252d40" stroke="#64748b" stroke-width="2"/>
      <path d="M44 68Q110 8 174 62" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
      <path d="M164 60l11 3-3-11" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    usages: [
      { phrase: 'come over', zh: '過來（我家）坐坐', why: '跨越這段距離來到我這邊。', example: 'Come over to my place tonight.', exZh: '今晚來我家玩吧。' },
      { phrase: 'take over', zh: '接管／接手', why: '跨過去把控制權拿過來。', example: "I'll take over from here.", exZh: '接下來交給我接手。' },
      { phrase: 'go over', zh: '複習／檢查一遍', why: '從頭到尾再掃過一遍。', example: "Let's go over the plan again.", exZh: '我們把計畫再順一遍。' },
      { phrase: 'It is over', zh: '結束了', why: '整段弧線已經畫到終點。', example: "It's finally over.", exZh: '終於結束了。' },
    ],
    quizzes: [
      { q: '「接下來我來接手！」I\'ll take ___ from here.', zh: '提示：跨過去接管主導權。', opts: ['over', 'off', 'down', 'out'], ans: 0, explain: 'take over 表示「接管、接手」。' },
      { q: '「有空來我家玩！」Come ___ sometime!', zh: '提示：跨越距離來到這邊。', opts: ['over', 'off', 'out', 'away'], ans: 0, explain: 'come over 是美劇最常邀朋友來家裡玩的說法。' },
    ],
  },

  // ==================== 日文核心動詞／複合動詞 (8) ====================
  {
    id: 'core:ja:komu',
    lang: 'ja',
    cat: 'ja-verb',
    word: '〜込む（こむ）',
    essence: '往內部深入 → 進入／徹底沉浸',
    explain: '接在動詞ます形後面！畫面是「從外面鑽進裡面深處」：跳進去（飛び込む）、完全記進腦袋（覚え込む）、深深低落（落ち込む）。',
    patterns: [/(込む|込んで|込んだ|込み|こむ|こんで|こんだ)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M116 20h52v56h-52" stroke="#f9a8d4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 48h92" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M128 40l11 8-11 8" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="150" y="52" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">深處</text>
    </svg>`,
    usages: [
      { phrase: '落ち込む（おちこむ）', zh: '沮喪／心情低落', why: '心情往谷底深處「掉進去」。', example: 'そんなに落ち込まないで。', exZh: '別那麼沮喪嘛。' },
      { phrase: '飛び込む（とびこむ）', zh: '跳進去／衝進去', why: '跳起來直接鑽進裡面。', example: 'プールに飛び込んだ。', exZh: '跳進了游泳池。' },
      { phrase: '思い込む（おもいこむ）', zh: '深信不疑／誤以為', why: '把想法深深塞進腦袋裡認定。', example: 'そうだと思い込んでいた。', exZh: '我一直深信就是那樣。' },
      { phrase: '申し込む（もうしこむ）', zh: '報名／申請', why: '把自己的名字遞進名單內部。', example: 'イベントに申し込んだ。', exZh: '我報名了活動。' },
    ],
    quizzes: [
      { q: '「別那麼沮喪」そんなに落ち___ないで。', zh: '提示：心情往深處掉進去。', opts: ['込ま', '出さ', '切ら', '直さ'], ans: 0, explain: '落ち込む（おちこむ）＝ 心情掉進谷底＝沮喪。' },
      { q: '看到「〜込む」結尾的複合動詞，核心畫面通常是？', zh: '例如 飛び込む、持ち込む。', opts: ['往內部進入／深入狀態', '往外面跑出來', '重新再做一次', '做到一半放棄'], ans: 0, explain: '〜込む 的核心畫面就是「由外往內深入」。' },
    ],
  },
  {
    id: 'core:ja:dasu',
    lang: 'ja',
    cat: 'ja-verb',
    word: '〜出す（だす）',
    essence: '從內部冒出來 → 取出／突然開始',
    explain: '和 〜込む 剛好相反！畫面是「本來藏在裡面，突然冒到外面」：想起來（思い出す）、突然下起雨（降り出す）、找出來（見つけ出す）。',
    patterns: [/(出す|出して|出した|出し|だす|だして|だした)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="24" width="54" height="48" rx="10" fill="#2c1d38" stroke="#f9a8d4" stroke-width="2"/>
      <path d="M84 48h84" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M158 40l11 8-11 8" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    usages: [
      { phrase: '思い出す（おもいだす）', zh: '想起來', why: '把記憶從腦海深處「拉出來」。', example: 'あっ、名前を思い出した！', exZh: '啊，我想起名字了！' },
      { phrase: '降り出す（ふりだす）', zh: '突然下起雨來', why: '原本沒雨，雨滴突然冒出來開始下。', example: '急に雨が降り出した。', exZh: '突然下起雨來了。' },
      { phrase: '飛び出す（とびだす）', zh: '衝出來／跳出來', why: '從裡面猛地跳到外面。', example: '部屋から飛び出した。', exZh: '從房間衝了出來。' },
      { phrase: '笑い出す（わらいだす）', zh: '突然笑出來', why: '忍著的笑意突然冒出來。', example: 'みんな急に笑い出した。', exZh: '大家突然大笑出來。' },
    ],
    quizzes: [
      { q: '「啊，我想起來了！」あっ、思い___た！', zh: '提示：從記憶裡拉出來。', opts: ['出し', '込ん', '切っ', '直し'], ans: 0, explain: '思い出す（おもいだす）＝ 把記憶拉出來＝想起來。' },
      { q: '「突然下起雨來了」急に雨が降り___た。', zh: '提示：突然開始發生。', opts: ['出し', '込ん', '終わっ', '直し'], ans: 0, explain: '動詞ます形 + 出す 常表示「突然開始…」。' },
    ],
  },
  {
    id: 'core:ja:kiru',
    lang: 'ja',
    cat: 'ja-verb',
    word: '〜切る（きる）',
    essence: '一刀切到底 → 徹底完成到極限',
    explain: '「切る」原本是切斷，接在動詞後面代表「做到 100% 徹底、一滴不剩」：全部吃完（食べ切る）、累到極點（疲れ切る）、完全相信（信じ切る）。',
    patterns: [/(切る|切って|切った|切れ|きる|きって|きった)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="38" width="132" height="20" rx="10" fill="#1e2436" stroke="#64748b" stroke-width="2"/>
      <rect x="44" y="38" width="132" height="20" rx="10" fill="#2563eb" fill-opacity=".65"/>
      <text x="110" y="52" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">100% 徹底完成</text>
    </svg>`,
    usages: [
      { phrase: '食べ切る（たべきる）', zh: '全部吃完', why: '吃到一點不剩（100%）。', example: '大きすぎて食べ切れない！', exZh: '太大份了吃不完！' },
      { phrase: '疲れ切る（つかれきる）', zh: '累癱了', why: '累到極限、能量歸零。', example: '今日はもう疲れ切ったよ。', exZh: '今天已經累到不行了。' },
      { phrase: '言い切る（いいきる）', zh: '斷言／把話說死', why: '語氣斬釘截鐵不留餘地。', example: '絶対に勝つと言い切った。', exZh: '他斷言絕對會贏。' },
      { phrase: '使い切る（つかいきる）', zh: '全部用光', why: '把錢或體力徹底花完。', example: 'MPを使い切ってしまった。', exZh: '把 MP 全部用光了。' },
    ],
    quizzes: [
      { q: '「太大份了吃不完」多すぎて食べ___ない。', zh: '提示：沒辦法 100% 吃完。', opts: ['切れ', '込め', '出せ', '直せ'], ans: 0, explain: '食べ切れない ＝ 沒辦法徹底吃完。' },
      { q: '「把 MP 全部用光了」MPを使い___た。', zh: '提示：用到一滴不剩。', opts: ['切っ', '込ん', '直し', '出し'], ans: 0, explain: '使い切る ＝ 徹底用完。' },
    ],
  },
  {
    id: 'core:ja:naosu',
    lang: 'ja',
    cat: 'ja-verb',
    word: '〜直す（なおす）',
    essence: '修正歸位 → 重新再做一次',
    explain: '「直す」是修理，接在動詞後面就是「覺得剛才不夠好，重新再做一遍讓它更好」：重寫（書き直す）、重想（考え直す）、重新檢視（見直す）。',
    patterns: [/(直す|直して|直した|直し|なおす|なおして|なおした)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M148 48a38 38 0 1 1-11-27" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M138 12l2 12-12-1" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="110" y="52" text-anchor="middle" fill="#86efac" font-size="12" font-weight="700">重來一次</text>
    </svg>`,
    usages: [
      { phrase: 'やり直す（やりなおす）', zh: '重來／重新做', why: '從頭再做一遍。', example: '最初からやり直そう！', exZh: '從頭再來一次吧！' },
      { phrase: '考え直す（かんがえなおす）', zh: '重新考慮', why: '再仔細想過一遍。', example: 'もう一度考え直して。', exZh: '請再重新考慮一次。' },
      { phrase: '聞き直す（ききなおす）', zh: '再問一次／重聽', why: '沒聽清楚再問一遍。', example: '聞こえなくて聞き直した。', exZh: '沒聽清楚所以又問了一次。' },
      { phrase: '見直す（みなおす）', zh: '重新審視／刮目相看', why: '重新看過一遍而改變評價。', example: '君のこと、見直したよ！', exZh: '我對你刮目相看了！' },
    ],
    quizzes: [
      { q: '「從頭再來一次吧！」最初からやり___そう！', zh: '提示：重新再做一次。', opts: ['直', '込', '出', '切'], ans: 0, explain: 'やり直す ＝ 重新來過（動漫和遊戲超常見！）。' },
      { q: '「我對你刮目相看了！」君のこと、見___たよ！', zh: '提示：重新看過而改觀。', opts: ['直し', '出し', '切っ', '込ん'], ans: 0, explain: '見直す 有「重新檢查」和「對人刮目相看」兩層意思。' },
    ],
  },
  {
    id: 'core:ja:kakeru',
    lang: 'ja',
    cat: 'ja-verb',
    word: 'かける',
    essence: '從上方／外部 → 掛上去、施加作用',
    explain: '日文超級萬用動詞！只要把東西「掛上去」或對別人「施加某種作用」都用 かける：戴眼鏡、打電話、搭話、淋醬汁、花時間。',
    patterns: [/(かける|かけて|かけた|かけま|掛ける|掛けて)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="68" x2="160" y2="68" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
      <path d="M74 26c18 0 24 42 36 42s18-42 36-42" stroke="#f9a8d4" stroke-width="3.5" stroke-linecap="round"/>
      <text x="110" y="24" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">覆蓋／掛上作用</text>
    </svg>`,
    usages: [
      { phrase: '電話をかける', zh: '打電話', why: '把通話連線「接掛」到對方那邊。', example: 'あとで電話をかけるね。', exZh: '晚點打電話給你喔。' },
      { phrase: '声をかける', zh: '打招呼／搭話', why: '把聲音「拋過去」施加給對方。', example: '困っていたら声をかけて。', exZh: '有困難就叫我一聲。' },
      { phrase: '眼鏡をかける', zh: '戴眼鏡', why: '把眼鏡「掛在」鼻樑和耳朵上。', example: '彼は眼鏡をかけている。', exZh: '他戴著眼鏡。' },
      { phrase: '迷惑をかける', zh: '添麻煩', why: '把麻煩「加諸在」別人身上。', example: 'ご迷惑をかけてすみません。', exZh: '造成困擾真抱歉。' },
    ],
    quizzes: [
      { q: '「造成你的困擾很抱歉」迷惑を___てすみません。', zh: '提示：把麻煩施加在對方身上。', opts: ['かけ', 'とり', 'つき', 'だし'], ans: 0, explain: '迷惑をかける 是日劇職場與日常最高頻禮貌用語。' },
      { q: '「向對方搭話／出聲提醒」声を___.', zh: '提示：把聲音拋向對方。', opts: ['かける', 'とる', 'きる', 'こむ'], ans: 0, explain: '声をかける ＝ 主動打招呼、搭話。' },
    ],
  },
  {
    id: 'core:ja:toru',
    lang: 'ja',
    cat: 'ja-verb',
    word: 'とる（取る／撮る）',
    essence: '伸手取得 → 就像英文的 take',
    explain: '日文的 とる 跟英文 take 幾乎是雙胞胎！拿東西、拍照（把畫面取進來）、聯絡（取得聯繫）、吃飯／睡覺（攝取休息）。',
    patterns: [/(取る|取って|取った|撮る|撮って|とる|とって)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="156" cy="48" r="14" fill="#2563eb" fill-opacity=".3" stroke="#60a5fa" stroke-width="2"/>
      <path d="M138 48H72" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M82 40l-11 8 11 8" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="52" y="52" text-anchor="middle" fill="#eef1f7" font-size="12" font-weight="700">手</text>
    </svg>`,
    usages: [
      { phrase: '写真を撮る（とる）', zh: '拍照', why: '把眼前的畫面「取進」相機裡。', example: '一緒に写真を撮ろう！', exZh: '一起拍照吧！' },
      { phrase: '連絡を取る', zh: '取得聯絡', why: '把雙方的聯繫「拿住接通」。', example: 'すぐ連絡を取ってみる。', exZh: '我馬上試著聯絡看看。' },
      { phrase: '休みを取る', zh: '請假', why: '把休假時間「拿下來」給自己。', example: '来週、休みを取ります。', exZh: '我下週要請假。' },
      { phrase: '年を取る', zh: '變老／長歲數', why: '歲數一年一年「拿進來」累積。', example: '年を取るのが早いなあ。', exZh: '老得真快啊。' },
    ],
    quizzes: [
      { q: '「請假」日文最常說 休みを___.', zh: '提示：像英文 take a day off。', opts: ['取る', '掛ける', '付く', '出す'], ans: 0, explain: '休みを取る ＝ 請假、拿休假。' },
      { q: '「取得聯絡」連絡を___.', zh: '提示：把聯繫拿到手。', opts: ['取る', '切る', '直す', '込む'], ans: 0, explain: '連絡を取る ＝ 聯繫、取得聯絡。' },
    ],
  },
  {
    id: 'core:ja:tsuku',
    lang: 'ja',
    cat: 'ja-verb',
    word: 'つく（付く／着く）',
    essence: '碰觸黏上去 → 到達／附著／亮起',
    explain: '就像英文的 on！只要兩樣東西「碰觸貼合在一起」：到達車站（着く）、燈亮起（電気がつく）、注意到（気がつく＝心念貼到那件事上）。',
    patterns: [/(気がつ|気付|着い|着く|付い|付く|ついた|つく)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="84" cy="48" r="18" fill="#1d2c4d" stroke="#60a5fa" stroke-width="2.5"/>
      <circle cx="120" cy="48" r="18" fill="#4a2139" stroke="#f9a8d4" stroke-width="2.5"/>
      <circle cx="102" cy="48" r="4" fill="#fbbf24"/>
    </svg>`,
    usages: [
      { phrase: '気がつく（きがつく）', zh: '注意到／察覺', why: '注意力剛好「碰觸」到那件事。', example: '全然気がつかなかった！', exZh: '我完全沒注意到！' },
      { phrase: '駅に着く', zh: '抵達車站', why: '人跟車站「接觸到了」。', example: 'もうすぐ駅に着くよ。', exZh: '快到車站了喔。' },
      { phrase: '嘘をつく', zh: '說謊', why: '吐出貼上去的假話。', example: '嘘をつかないで！', exZh: '不要說謊！' },
      { phrase: '電気がつく', zh: '燈亮了', why: '電流接通貼合，燈亮起來。', example: 'あ、電気がついた。', exZh: '啊，燈亮了。' },
    ],
    quizzes: [
      { q: '「我完全沒注意到！」全然気が___なかった！', zh: '提示：注意力碰觸到。', opts: ['つか', 'かけ', 'とら', 'ださ'], ans: 0, explain: '気がつく ＝ 注意到、察覺到（動漫超高頻！）。' },
      { q: '「不要說謊！」嘘を___ないで！', zh: '提示：搭配 嘘 的固定動詞。', opts: ['つか', 'とら', 'かけ', 'きら'], ans: 0, explain: '說謊固定用 嘘をつく。' },
    ],
  },
  {
    id: 'core:ja:ageru-kureru',
    lang: 'ja',
    cat: 'ja-verb',
    word: 'あげる ⇄ くれる',
    essence: '方向感：我給別人（外）⇄ 別人給我（內）',
    explain: '日文授受動詞超容易搞混，但用箭頭一秒懂！只要箭頭往「我／自己人」指過來，一律用 くれる；往外給別人用 あげる。',
    patterns: [/(てあげ|であげ|てくれ|でくれ)/],
    svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="28" width="44" height="40" rx="10" fill="#1d3658" stroke="#60a5fa" stroke-width="2"/>
      <text x="46" y="52" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">我</text>
      <rect x="152" y="28" width="44" height="40" rx="10" fill="#2b2238" stroke="#f9a8d4" stroke-width="2"/>
      <text x="174" y="52" text-anchor="middle" fill="#f9a8d4" font-size="12" font-weight="700">別人</text>
      <path d="M74 38h70" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M137 33l8 5-8 5" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
      <text x="110" y="32" text-anchor="middle" fill="#93c5fd" font-size="10" font-weight="700">あげる</text>
      <path d="M144 58H74" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M81 53l-8 5 8 5" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
      <text x="110" y="73" text-anchor="middle" fill="#86efac" font-size="10" font-weight="700">くれる</text>
    </svg>`,
    usages: [
      { phrase: '教えてあげる', zh: '我教你（往外給）', why: '我幫對方做某事，方向向外。', example: 'あとで教えてあげるよ。', exZh: '晚點我教你喔。' },
      { phrase: '教えてくれる', zh: '你／他教我（往內給）', why: '別人幫我做某事，方向指向我。', example: '友達が教えてくれた。', exZh: '朋友教了我。' },
      { phrase: '待っててくれる？', zh: '你能等我嗎？', why: '請對方「為我」等一下（方向向我）。', example: 'ちょっと待っててくれる？', exZh: '可以稍微等我一下嗎？' },
      { phrase: '手伝ってあげる', zh: '我來幫你', why: '我主動幫忙對方（注意對長輩少用）。', example: '荷物、持ってあげるよ。', exZh: '行李我幫你拿吧。' },
    ],
    quizzes: [
      { q: '「朋友幫我買了咖啡」友達がコーヒーを買って___た。', zh: '提示：箭頭從朋友指向「我」。', opts: ['くれ', 'あげ', 'いれ', 'だし'], ans: 0, explain: '別人為「我」做某事，方向往內指自己，一律用 〜てくれる。' },
      { q: '「等一下我教你喔」あとで教えて___よ。', zh: '提示：箭頭從「我」往外指向對方。', opts: ['あげる', 'くれる', 'もらう', 'とる'], ans: 0, explain: '我為對方做某事，方向往外，用 〜てあげる。' },
    ],
  },
];
