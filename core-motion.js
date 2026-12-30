// 🎬 核心寶典「動態三合一卡片」升級資料（體感動畫 SVG ＋ 高頻職場/生活語塊 ＋ 觸發式情境二選一）
// 自動強化 window.CORE_CONCEPTS 裡的核心字，讓每個概念具備肌肉記憶三層架構
(function () {
  const MOTION_UPGRADES = {
    'core:en:take': {
      bodyCue: '🖐️ 體感動作：伸手把外面的東西「拉進」自己的領域',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="62" cy="48" r="34" fill="#1d2c4d" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="62" y="88" text-anchor="middle" fill="#93c5fd" font-size="10" font-weight="700">我的領域</text>
        <circle cx="52" cy="36" r="7" stroke="#eef1f7" stroke-width="2"/>
        <path d="M52 43v16M43 50h18M52 59l-7 11M52 59l7 11" stroke="#eef1f7" stroke-width="2" stroke-linecap="round"/>
        <path d="M168 48H92" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="4 4" stroke-opacity=".6"/>
        <g class="anim-take-orb">
          <circle cx="176" cy="48" r="14" fill="#2563eb" fill-opacity=".4" stroke="#4ade80" stroke-width="2.5"/>
          <text x="176" y="52" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="800">拉進</text>
        </g>
      </svg>`,
      usages: [
        { phrase: 'take a look', zh: '看一眼／檢視一下', why: '用眼睛把機台或資料的畫面「抓進」腦袋裡。', example: 'Can you take a look at this machine?', exZh: '你能幫我看一下這台機台嗎？' },
        { phrase: 'take a break', zh: '休息一下', why: '把一段休息時間「納進」自己的行程裡。', example: "Let's take a quick break.", exZh: '我們先快速休息一下吧。' },
        { phrase: 'take medicine', zh: '吃藥', why: '把外面的藥「納進」身體內部（不是用咀嚼 eat）。', example: 'Remember to take your medicine.', exZh: '記得吃藥。' },
        { phrase: 'take off', zh: '起飛／脫掉／請假', why: 'take（拿住）＋ off（脫離表面）→ 離開地面或工作。', example: 'The plane took off on time.', exZh: '飛機準時起飛了。' },
      ],
      triggers: [
        { scene: '主管叫你快速看一下機台狀況，你要說：', opts: ['give a look', 'take a look'], ans: 1, speak: 'Let me take a look.', explain: '用眼睛把畫面「拉進」腦中檢視，固定語塊是 take a look！' },
        { scene: '連開兩小時會好累，你想提議大家「休息一下」：', opts: ['take a break', 'do a break'], ans: 0, speak: "Let's take a break.", explain: '把一段休息時間「拿進來」享用，固定搭配是 take a break！' },
        { scene: '同事感冒了，你提醒他「記得吃藥」：', opts: ['eat your medicine', 'take your medicine'], ans: 1, speak: 'Remember to take your medicine.', explain: '英文吃藥是把藥「納進身體」，固定用 take medicine，不用 eat！' },
      ],
    },
    'core:en:get': {
      bodyCue: '🔄 體感動作：從原本的狀態 A ➔ 瞬間「到手／變身」成狀態 B',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="28" width="56" height="40" rx="12" fill="#1e2436" stroke="#64748b" stroke-width="2"/>
        <text x="44" y="52" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">狀態 A</text>
        <path d="M78 48h60" stroke="#60a5fa" stroke-width="2.5" stroke-dasharray="4 4"/>
        <circle cx="82" cy="48" r="6" fill="#60a5fa" class="anim-get-dot"/>
        <g class="anim-get-target">
          <rect x="144" y="26" width="60" height="44" rx="12" fill="#166534" fill-opacity=".35" stroke="#4ade80" stroke-width="2.5"/>
          <text x="174" y="52" text-anchor="middle" fill="#86efac" font-size="12" font-weight="800">狀態 B</text>
        </g>
      </svg>`,
      usages: [
        { phrase: 'get it', zh: '懂了！／收到', why: '腦袋從「不懂」變成「拿到這個概念」。', example: 'Oh, now I get it!', exZh: '喔，我現在懂了！' },
        { phrase: 'get ready', zh: '準備好', why: '狀態從「還沒準備」切換成「準備就緒」。', example: 'Please get ready for the meeting.', exZh: '請為會議做好準備。' },
        { phrase: 'get back to you', zh: '晚點回覆你', why: '查完資訊後「回到」對方那邊的狀態。', example: "I'll check and get back to you.", exZh: '我確認一下再回覆你。' },
        { phrase: 'get tired / dark', zh: '變累／天黑了', why: '自然轉變成某種狀態，口語最常用 get + 形容詞。', example: "It's getting dark outside.", exZh: '外面天快黑了。' },
      ],
      triggers: [
        { scene: '同事解釋完流程，你想立刻回應「喔我懂了！」：', opts: ['I get it!', 'I make it!'], ans: 0, speak: 'Oh, I get it!', explain: '從不懂變懂＝「拿到意思」，職場和美劇最自然就是 I get it!。' },
        { scene: '主管問你一個臨時數據，你要說「我查完馬上回覆你」：', opts: ["I'll put back to you.", "I'll get back to you."], ans: 1, speak: "I'll get back to you soon.", explain: 'get back to someone 是職場超高頻語塊，意為「晚點回覆某人」。' },
        { scene: '會議五分鐘後開始，提醒同事「趕快準備好」：', opts: ['get ready', 'do ready'], ans: 0, speak: 'Let us get ready.', explain: '進入「就緒狀態」用 get ready，不說 do ready！' },
      ],
    },
    'core:en:make': {
      bodyCue: '✨ 體感動作：雙手動手「從無到有」，造出一個全新結果',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="48" r="16" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="44" y="52" text-anchor="middle" fill="#94a3b8" font-size="11">無</text>
        <path d="M68 48h56" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M116 41l9 7-9 7" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="anim-make-star" style="transform-origin:168px 48px">
          <polygon points="168,20 176,38 196,40 181,53 185,72 168,62 151,72 155,53 140,40 160,38" fill="#fbbf24" fill-opacity=".32" stroke="#fbbf24" stroke-width="2.5"/>
          <text x="168" y="52" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="800">成果</text>
        </g>
      </svg>`,
      usages: [
        { phrase: 'make sure', zh: '確認／確保', why: '動手讓事情變成「100% 確定」的結果。', example: 'Make sure the door is locked.', exZh: '確認一下門鎖好了沒。' },
        { phrase: 'make a decision', zh: '做決定', why: '原本還沒定案，造出一個決定。', example: 'We need to make a decision today.', exZh: '我們今天得做個決定。' },
        { phrase: 'make sense', zh: '有道理／說得通', why: '這番話「產生了合理的意思」。', example: 'That makes total sense!', exZh: '那完全說得通！' },
        { phrase: 'make it', zh: '成功做到／趕得上', why: '把目標真正「造出來＝達成」。', example: 'We finally made it!', exZh: '我們終於做到了！' },
      ],
      triggers: [
        { scene: '交接班前想提醒對方「確認一下數值正常」：', opts: ['do sure', 'make sure'], ans: 1, speak: 'Make sure the numbers are right.', explain: '促成「確定無誤」的結果，固定說 make sure，別用中式英文 do sure！' },
        { scene: '工程師講解故障原因後，你覺得「完全說得通！」：', opts: ['That makes sense!', 'That takes sense!'], ans: 0, speak: 'That makes total sense!', explain: '產生合理的意義＝ make sense，開會超好用！' },
        { scene: '趕車去現場，你想跟同事說「我應該趕得上」：', opts: ['I can make it.', 'I can put it.'], ans: 0, speak: 'I think I can make it.', explain: 'make it 除了「成功做到」，口語也常表示「趕得上／赴約」。' },
      ],
    },
    'core:en:put': {
      bodyCue: '⬇️ 體感動作：雙手把東西「穩穩放下」停在指定位置',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g class="anim-put-box">
          <rect x="86" y="14" width="48" height="26" rx="8" fill="#2563eb" fill-opacity=".42" stroke="#60a5fa" stroke-width="2.5"/>
          <text x="110" y="31" text-anchor="middle" fill="#eef1f7" font-size="11" font-weight="800">放置</text>
        </g>
        <line x1="42" y1="76" x2="178" y2="76" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="110" cy="76" rx="28" ry="4" fill="#4ade80" fill-opacity=".28" class="anim-put-ring"/>
      </svg>`,
      usages: [
        { phrase: 'put on', zh: '穿上／戴上', why: '把衣服或安全帽「放到」身體表面（on）。', example: 'Please put on your safety helmet.', exZh: '請戴上你的安全帽。' },
        { phrase: 'put off', zh: '延期／推遲', why: '把時間點「放離」現在（off＝離開）。', example: "Don't put off the check until tomorrow.", exZh: '別把檢查拖到明天。' },
        { phrase: 'put together', zh: '組裝／整理成一份', why: '把零散的零件或資料「放到一起」。', example: 'I will put together a short report.', exZh: '我來整理一份簡短報告。' },
        { phrase: 'put up with', zh: '忍受', why: '把討厭的事先「架高放著」跟它共處。', example: "I can't put up with this noise.", exZh: '我受不了這噪音。' },
      ],
      triggers: [
        { scene: '進現場前提醒新同事「戴上安全裝備」：', opts: ['put on', 'take on'], ans: 0, speak: 'Put on your safety gear.', explain: 'put（放）＋ on（貼到表面）＝ 穿上／戴上！' },
        { scene: '機台臨時排修，會議得「延期到下週」：', opts: ['put in', 'put off'], ans: 1, speak: 'We have to put off the meeting.', explain: 'off 代表離開原本時間點，put off ＝ 延期、推遲！' },
        { scene: '主管請你把大家零散的數據「整理成一份簡報」：', opts: ['put together', 'take off'], ans: 0, speak: 'Let me put together a report.', explain: '把零散的東西「放到一起」＝ put together（組裝／彙整）。' },
      ],
    },
    'core:en:turn': {
      bodyCue: '🎛️ 體感動作：手腕「轉動旋鈕／轉彎」，方向或開關瞬間翻轉',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="110" cy="48" r="30" fill="#182238" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6 4"/>
        <g class="anim-turn-dial" style="transform-origin:110px 48px">
          <path d="M110 24v24l16 10" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="110" cy="48" r="5" fill="#fbbf24"/>
        </g>
        <text x="48" y="52" text-anchor="middle" fill="#94a3b8" font-size="11">關/前</text>
        <text x="172" y="52" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">開/轉</text>
      </svg>`,
      triggers: [
        { scene: '離開辦公室前，同事提醒你「把燈關掉」：', opts: ['turn off the lights', 'put out the lights'], ans: 0, speak: 'Please turn off the lights.', explain: '轉開關讓電器斷開＝ turn off！' },
        { scene: '原本以為很難的任務，結果「竟然很簡單」：', opts: ['turned out easy', 'turned in easy'], ans: 0, speak: 'It turned out pretty easy.', explain: 'turn out ＝ 結果翻轉顯露出來（竟然是…）。' },
      ],
    },
    'core:en:keep': {
      bodyCue: '🛡️ 體感動作：雙手穩穩「護住不動」，讓原本的狀態一直維持下去',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="110" cy="48" r="34" fill="#1d3566" fill-opacity=".28" stroke="#60a5fa" stroke-width="2.5" class="anim-pulse"/>
        <rect x="88" y="34" width="44" height="28" rx="8" fill="#1e293b" stroke="#4ade80" stroke-width="2.5"/>
        <text x="110" y="52" text-anchor="middle" fill="#86efac" font-size="12" font-weight="800">維持</text>
      </svg>`,
      triggers: [
        { scene: '打 Boss 差一點就過關，隊友大喊「繼續撐住別停！」：', opts: ['Keep going!', 'Take going!'], ans: 0, speak: 'Keep going! Almost there!', explain: 'keep + V-ing ＝ 維持這個動作持續做下去！' },
        { scene: '你想叫朋友「幫我保守這個秘密」：', opts: ['make a secret', 'keep a secret'], ans: 1, speak: 'Please keep this a secret.', explain: '穩穩護住秘密不外流＝ keep a secret。' },
      ],
    },
    'core:en:run': {
      bodyCue: '🌊 體感動作：像引擎或水流一樣「持續向前運轉」不中斷',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="28" y1="48" x2="192" y2="48" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
        <line x1="28" y1="48" x2="192" y2="48" stroke="#60a5fa" stroke-width="4" stroke-dasharray="20 14" stroke-linecap="round" class="anim-run-flow"/>
        <circle cx="44" cy="48" r="8" fill="#4ade80" class="anim-get-dot"/>
      </svg>`,
      triggers: [
        { scene: '手機只剩 1% 電，你想說「我的電快用光了」：', opts: ['running out of battery', 'putting out of battery'], ans: 0, speak: 'My phone is running out of battery.', explain: '存量一路跑光出界＝ run out of！' },
        { scene: '確認伺服器或系統「目前正常運作中」：', opts: ['The system is running smoothly.', 'The system is making smoothly.'], ans: 0, speak: 'The system is running smoothly.', explain: '機器、程式、商店「運轉／經營」都用 run！' },
      ],
    },
    'core:en:up': {
      bodyCue: '⬆️ 體感動作：能量條「往上衝到頂點、整個裝滿」',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="86" y="14" width="48" height="68" rx="10" fill="#131a2a" stroke="#60a5fa" stroke-width="2"/>
        <rect x="92" y="22" width="36" height="54" rx="6" fill="#4ade80" fill-opacity=".45" class="anim-up-fill" style="transform-origin:110px 76px"/>
        <path d="M158 70V24M150 32l8-9 8 9" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      triggers: [
        { scene: '跟隊友說「快點啦，時間快到了！」：', opts: ['Hurry up!', 'Hurry down!'], ans: 0, speak: 'Hurry up! Time is almost up!', explain: 'up 有「加速衝到頂點／完全結束」的感覺，所以快點是 Hurry up!' },
        { scene: '桌上東西散一地，你要說「把這裡徹底收拾乾淨」：', opts: ['clean up', 'clean off'], ans: 0, speak: "Let's clean up the desk.", explain: 'up 表示「徹徹底底完成」，clean up ＝ 徹底整理乾淨。' },
      ],
    },
    'core:en:out': {
      bodyCue: '💥 體感動作：從裡面「衝出界線／徹底顯露真相」',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="22" width="66" height="52" rx="12" fill="#1a2235" stroke="#64748b" stroke-width="2"/>
        <text x="67" y="52" text-anchor="middle" fill="#94a3b8" font-size="11">裡面</text>
        <g class="anim-out-burst">
          <circle cx="96" cy="48" r="12" fill="#f59e0b" fill-opacity=".4" stroke="#fbbf24" stroke-width="2.5"/>
          <text x="96" y="52" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">出</text>
        </g>
      </svg>`,
      triggers: [
        { scene: '遇到 Bug 卡關，你說「我一定會把原因找出來！」：', opts: ['figure it out', 'figure it in'], ans: 0, speak: "I'll figure it out.", explain: '把藏在裡面的答案挖出來＝ figure out（想通／找出解法）！' },
        { scene: '看到危險或敵人偷襲，立刻大喊「小心！」：', opts: ['Watch out!', 'Watch in!'], ans: 0, speak: 'Watch out!', explain: '把注意力往外放射警戒＝ Watch out!。' },
      ],
    },
    'core:en:on': {
      bodyCue: '🧲 體感動作：「緊貼表面接觸」，而且電源開啟持續進行',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="36" y1="68" x2="184" y2="68" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>
        <g class="anim-on-slide">
          <rect x="52" y="38" width="44" height="28" rx="8" fill="#166534" fill-opacity=".45" stroke="#4ade80" stroke-width="2.5"/>
          <text x="74" y="56" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="800">緊貼</text>
        </g>
      </svg>`,
      triggers: [
        { scene: '電話中想請對方「先別掛斷，等一下」：', opts: ['Hold on!', 'Hold off!'], ans: 0, speak: 'Hold on a second!', explain: '緊緊握住不放開連線＝ Hold on!（稍等一下）。' },
        { scene: '進度落後，大家決定「先繼續做下去」：', opts: ['go on', 'go off'], ans: 0, speak: "Let's go on.", explain: 'on 有「接通不中斷」的感覺，go on ＝ 繼續進行。' },
      ],
    },
    'core:en:off': {
      bodyCue: '🚀 體感動作：從接觸面「瞬間彈開、斷開離開」',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="36" y1="74" x2="184" y2="74" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>
        <g class="anim-off-lift">
          <rect x="86" y="42" width="48" height="28" rx="8" fill="#991b1b" fill-opacity=".45" stroke="#f87171" stroke-width="2.5"/>
          <text x="110" y="60" text-anchor="middle" fill="#fee2e2" font-size="11" font-weight="800">脫離</text>
        </g>
      </svg>`,
      triggers: [
        { scene: '下班到家很熱，想說「把外套脫掉」：', opts: ['take off your jacket', 'take on your jacket'], ans: 0, speak: 'Take off your jacket.', explain: '讓衣物「脫離」身體表面＝ take off！' },
        { scene: '明天排休不用上班，你想說「我明天放假」：', opts: ['I have a day off.', 'I have a day on.'], ans: 0, speak: 'I have a day off tomorrow.', explain: '離開工作崗位＝ day off（休假日）！' },
      ],
    },
    'core:en:over': {
      bodyCue: '🌈 體感動作：畫出一道弧線「跨過障礙、覆蓋過去」',
      svg: `<svg viewBox="0 0 220 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="98" y="44" width="24" height="34" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
        <path d="M40 72 Q 110 4 180 72" stroke="#60a5fa" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/>
        <circle cx="40" cy="72" r="8" fill="#4ade80" class="anim-over-arc"/>
      </svg>`,
      triggers: [
        { scene: '失戀或搞砸報告很難過，朋友安慰你「你會熬過去的」：', opts: ["You'll get over it.", "You'll get under it."], ans: 0, speak: "You'll get over it soon.", explain: '跨過心裡那道牆＝ get over（熬過去／釋懷）！' },
        { scene: '遊戲輸掉或下課鐘響，宣告「結束了」：', opts: ["It's over.", "It's on."], ans: 0, speak: "Game over! It's over.", explain: '整件事已經翻篇跨過去＝ be over（結束）。' },
      ],
    },
    'core:ja:komu': {
      bodyCue: '📥 體感動作：整個往深處「鑽進去、徹底投入」',
      triggers: [
        { scene: '打電動打到忘記時間「完全沉迷進去」：', opts: ['やり込む', 'やり出す'], ans: 0, speak: 'ゲームをやり込む', explain: '〜込む 代表往深處鑽到底，所以「鑽研／玩到很深」是 やり込む！' },
      ],
    },
    'core:ja:dasu': {
      bodyCue: '💨 體感動作：憋不住「突然冒出來／開始動作」',
      triggers: [
        { scene: '走出門突然「開始下起雨來了！」：', opts: ['雨が降り出した', '雨が降り込んだ'], ans: 0, speak: '雨が降り出した', explain: '〜出す 代表動作突然冒出來開始，所以突然下雨是 降り出す！' },
      ],
    },
    'core:ja:kiru': {
      bodyCue: '✂️ 體感動作：一刀切到底，「100% 做完／徹底到底」',
      triggers: [
        { scene: '一口氣把長篇小說「全部讀完」：', opts: ['読み切る', '読み直す'], ans: 0, speak: '小説を読み切った', explain: '〜切る 代表徹底做完到盡頭，讀完一整本就是 読み切る！' },
      ],
    },
    'core:ja:naosu': {
      bodyCue: '🔁 體感動作：不滿意重來，「重新再做一次弄好」',
      triggers: [
        { scene: '報告寫錯太多，決定「全部重寫一次」：', opts: ['書き直す', '書き切る'], ans: 0, speak: 'レポートを書き直す', explain: '〜直す 代表把動作重做修正，重寫就是 書き直す！' },
      ],
    },
    'core:ja:kakeru': {
      bodyCue: '🪝 體感動作：把某個作用「掛上去／罩上去」對方身上',
      triggers: [
        { scene: '出門前提醒自己「記得鎖門（把鎖掛上）」：', opts: ['鍵をかける', '鍵をとる'], ans: 0, speak: '鍵をかける', explain: '把鎖的機制「掛上去」鎖住＝ 鍵をかける！' },
      ],
    },
    'core:ja:toru': {
      bodyCue: '✊ 體感動作：伸手把想要的東西「抓取歸自己」',
      triggers: [
        { scene: '在景點想跟朋友說「來拍張照吧！」：', opts: ['写真をとる', '写真をかける'], ans: 0, speak: '写真をとりましょう', explain: '把眼前的畫面抓取進相機＝ 写真をとる（撮る）！' },
      ],
    },
    'core:ja:tsuku': {
      bodyCue: '🧲 體感動作：兩邊「啪一聲貼合到位／抵達」',
      triggers: [
        { scene: '終於抵達車站，傳訊息說「我到車站了」：', opts: ['駅についた', '駅にかけた'], ans: 0, speak: '駅についたよ', explain: '人跟目的地接觸到位＝ つく（着く）！' },
      ],
    },
    'core:ja:ageru-kureru': {
      bodyCue: '🎁 體感動作：往外送出是「あげる」，別人給我這邊是「くれる」',
      triggers: [
        { scene: '朋友送了你一份生日禮物（方向朝向我）：', opts: ['友達がプレゼントをくれた', '友達がプレゼントをあげた'], ans: 0, speak: '友達がプレゼントをくれた', explain: '只要方向是「別人 ➔ 我（或我方）」，一律用 くれる！' },
      ],
    },
  };

  if (Array.isArray(window.CORE_CONCEPTS)) {
    window.CORE_CONCEPTS.forEach((c) => {
      const up = MOTION_UPGRADES[c.id];
      if (!up) return;
      if (up.bodyCue) c.bodyCue = up.bodyCue;
      if (up.svg) c.svg = up.svg;
      if (up.usages) c.usages = up.usages;
      if (up.triggers) c.triggers = up.triggers;
    });
  }
})();
