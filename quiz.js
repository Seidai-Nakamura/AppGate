// ▼ ここにFirebase Realtime DatabaseのURLを貼り付けてください（末尾スラッシュなし）
const FIREBASE_URL = "https://appgatedatabase-default-rtdb.asia-southeast1.firebasedatabase.app";

(function () {
  // 楷書体・明朝体フォントを読み込み
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Shippori+Mincho:wght@500;700&display=swap";
  document.head.appendChild(fontLink);

  // 和風・明るい和紙UIで全体をオーバーライド
  const style = document.createElement("style");
  style.textContent = `
    :root {
      --bg-washi: #f7f3ea;
      --card-bg: #fffdf9;
      --border-kinari: #dfd6c3;
      --ink: #26211d;
      --ink-sub: #6b6156;
      --shu: #c53d2f;
      --ai: #284b7a;
      --matcha: #3f6b4e;
      --mikan: #d97724;
    }
    body {
      font-family: 'Shippori Mincho', 'Hiragino Mincho ProN', serif !important;
      background-color: var(--bg-washi) !important;
      background-image: radial-gradient(#e3dac8 0.8px, transparent 0.8px) !important;
      background-size: 18px 18px !important;
      color: var(--ink) !important;
      overflow-x: hidden;
    }
    .kaisho {
      font-family: 'Klee One', 'YuKyokasho', 'Hiragino Mincho ProN', serif !important;
      font-weight: 600 !important;
    }
    .app-card {
      background: var(--card-bg) !important;
      border: 1px solid var(--border-kinari) !important;
      max-width: 440px !important;
      padding: 24px 18px !important;
      border-radius: 20px !important;
      box-shadow: 0 10px 30px rgba(65, 50, 30, 0.08) !important;
      position: relative;
      overflow: hidden;
    }
    .cloud-deco {
      position: absolute; pointer-events: none; opacity: 0.5;
      animation: cloudFloat 12s ease-in-out infinite alternate;
    }
    .cloud-top { top: 6px; right: -14px; width: 105px; }
    .cloud-bottom { bottom: 6px; left: -14px; width: 95px; animation-delay: -5s; }
    @keyframes cloudFloat {
      from { transform: translateX(-5px); }
      to { transform: translateX(7px); }
    }
    .progress {
      color: var(--shu) !important;
      font-size: 13px !important;
      letter-spacing: 0.08em;
      position: relative; z-index: 1;
    }
    h2 {
      color: var(--ink) !important;
      position: relative; z-index: 1;
    }
    .kobun-box {
      background: #faf6ee;
      border: 1px solid var(--border-kinari);
      padding: 22px 14px;
      border-radius: 14px;
      font-size: 23px;
      line-height: 1.8;
      margin-bottom: 16px;
      color: var(--ink);
      position: relative; z-index: 1;
    }
    .hl-phrase {
      background: rgba(40, 75, 122, 0.12);
      border-bottom: 2px dashed var(--ai);
      padding: 2px 5px;
      border-radius: 5px;
    }
    .kobun-box u {
      text-decoration-line: underline;
      text-decoration-style: solid;
      text-decoration-color: var(--shu);
      text-decoration-thickness: 2.5px;
      text-underline-offset: 5px;
      font-weight: bold;
      color: var(--ink);
    }
    input {
      background: #fbf9f4 !important;
      border: 1.5px solid #cfc4ae !important;
      color: var(--ink) !important;
      font-family: 'Shippori Mincho', serif !important;
      position: relative; z-index: 1;
    }
    input:focus {
      border-color: var(--ai) !important;
      background: #fff !important;
    }
    button {
      background: var(--shu) !important;
      color: #fff !important;
      font-family: 'Shippori Mincho', serif !important;
      box-shadow: 0 4px 12px rgba(197, 61, 47, 0.22);
      position: relative; z-index: 1;
    }
    button.understand-btn {
      background: var(--matcha) !important;
      box-shadow: 0 4px 14px rgba(63, 107, 78, 0.26) !important;
      font-size: 16px !important;
      padding: 15px !important;
      margin-top: 16px !important;
    }

    /* ▼ 全画面・特大解説ビュー（解説時のみ適用される配色・波線） */
    .explain-screen {
      text-align: center;
      position: relative;
      z-index: 1;
    }
    .explain-badge {
      display: inline-block;
      background: #f6e7d8;
      color: #b85d19;
      border: 1px solid #e6c3a5;
      font-size: 12px;
      font-weight: bold;
      padding: 4px 12px;
      border-radius: 20px;
      margin-bottom: 10px;
    }
    .explain-hero-word {
      text-align: center;
      font-size: 46px;
      line-height: 1.25;
      color: var(--ink);
      padding: 10px 0 16px;
      margin-bottom: 16px;
      border-bottom: 1.5px dashed var(--border-kinari);
      letter-spacing: 0.1em;
    }
    .explain-hero-num {
      display: block;
      font-size: 13px;
      color: var(--ink-sub);
      letter-spacing: 0.14em;
      margin-bottom: 4px;
      font-family: 'Shippori Mincho', serif !important;
    }
    .explain-ex {
      background: #faf6ee;
      border: 1px solid var(--border-kinari);
      padding: 14px;
      border-radius: 12px;
      margin-bottom: 11px;
      text-align: left;
    }
    .explain-ex-kobun {
      font-size: 20px;
      line-height: 1.85;
      color: var(--ink);
      margin-bottom: 7px;
    }
    /* 解説時のみ：()の青下線を消して淡い橙ハイライトにし、*単語*をオレンジの波線に */
    .explain-screen .hl-phrase {
      background: rgba(217, 119, 36, 0.14);
      border-bottom: none;
      padding: 2px 6px;
      border-radius: 6px;
    }
    .explain-screen .explain-ex u {
      text-decoration-line: underline;
      text-decoration-style: wavy;
      text-decoration-color: var(--mikan);
      text-decoration-thickness: 2px;
      text-underline-offset: 5px;
      font-weight: bold;
      color: var(--ink);
    }
    .explain-ex-trans {
      font-size: 14px;
      color: var(--ink-sub);
      margin-bottom: 8px;
      line-height: 1.6;
    }
    .explain-screen .trans-target {
      color: #c26217;
      font-weight: bold;
    }
    .explain-ex-meaning {
      display: inline-block;
      background: #eef3f8;
      color: var(--ai);
      font-size: 13.5px;
      font-weight: bold;
      padding: 4px 10px;
      border-radius: 6px;
    }

    /* 左右マッチング（形式b：選択時は緑） */
    .match-grid { display: flex; gap: 10px; margin: 14px 0; position: relative; z-index: 1; }
    .match-col { flex: 1; display: flex; flex-direction: column; gap: 8px; }
    .match-btn {
      background: #faf6ee; color: var(--ink); border: 1.5px solid var(--border-kinari);
      border-radius: 12px; padding: 12px 8px; font-size: 14px; font-weight: bold; min-height: 58px;
      display: flex; align-items: center; justify-content: center; text-align: center; cursor: pointer;
      transition: all 0.15s;
    }
    .match-btn.left-word { font-size: 19px; }
    .match-btn.selected {
      border-color: var(--matcha);
      background: rgba(63, 107, 78, 0.15);
      color: var(--matcha);
      box-shadow: 0 2px 8px rgba(63, 107, 78, 0.16);
    }
    .match-btn.solved {
      border-color: #c5d9cb;
      background: #eef5f0;
      color: #7fa18a;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  const CLOUD_SVGS = `
    <svg class="cloud-deco cloud-top" viewBox="0 0 160 60" fill="none">
      <path d="M15 45 H135 C146 45 152 38 152 30 C152 22 145 16 135 16 C132 16 129 17 127 18 C123 9 113 3 101 3 C87 3 76 12 73 24 C69 22 64 21 59 21 C47 21 37 29 35 39 H15 C9 39 5 42 5 45 Z" fill="#e5dcc8"/>
    </svg>
    <svg class="cloud-deco cloud-bottom" viewBox="0 0 160 60" fill="none">
      <path d="M10 42 H145 C152 42 156 37 156 32 C156 26 151 22 144 22 C140 22 137 23 135 25 C130 15 119 8 106 8 C91 8 79 18 76 31 C71 29 65 28 59 28 C46 28 36 34 33 42 H10 Z" fill="#e5dcc8"/>
    </svg>
  `;

  const card = document.querySelector(".app-card") || document.body;
  card.innerHTML = `${CLOUD_SVGS}<div class="progress">読み込み中</div><h2 class="kaisho">古文単語帳を開いています...</h2>`;

  const CIRCLE_NUMS = ["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫","⑬","⑭","⑮"];
  let allWords = [];
  let poolWords = [];
  let settings = { rangeType: "all", start: 1, end: 10, mode: "a", countA: 3 };

  function escapeHTML(str) {
    return (str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function parseKobun(text) {
    const escaped = escapeHTML(text);
    const underlined = escaped.replace(/[\*＊](.+?)[\*＊]/g, "<u>$1</u>");
    return underlined.replace(/[\(（](.+?)[\)）]/g, '<span class="hl-phrase">$1</span>');
  }

  // クイズ(a)の採点用：現代語訳の ( ) 内だけを抽出する（周囲の文は出さない）
  function extractTargetTranslation(text) {
    const matches = [...(text || "").matchAll(/[\(（](.+?)[\)）]/g)];
    if (matches.length > 0) {
      return matches.map(m => m[1]).join("");
    }
    return text || "";
  }

  // 解説表示用：現代語訳の周囲の文も含めつつ ( ) を強調表示する
  function formatFullTranslation(text) {
    const escaped = escapeHTML(text);
    return escaped.replace(/[\(（](.+?)[\)）]/g, '<span class="trans-target">【$1】</span>');
  }

  // 例文ごとの「単語単体の意味」を自動連結
  function getCombinedMeanings(w) {
    const exs = w.examples || [];
    const unique = [];
    exs.forEach(ex => {
      const m = (ex.wordMeaning || "").trim();
      if (m && !unique.includes(m)) unique.push(m);
    });
    if (unique.length === 0) return w.meanings || "（意味未設定）";
    if (unique.length === 1) return unique[0];
    return unique.map((m, i) => `${CIRCLE_NUMS[i] || `(${i+1})`}${m}`).join("　");
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  async function recordResult(wordObj, isCorrect) {
    const field = isCorrect ? "correctCount" : "wrongCount";
    const nextVal = (wordObj[field] || 0) + 1;
    wordObj[field] = nextVal;
    try {
      await fetch(`${FIREBASE_URL}/kobunData/words/${wordObj.id}/${field}.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextVal)
      });
    } catch (e) {}
  }

  // 解説のみを画面いっぱいに大きく表示し、「理解した」ボタンでクイズへ戻る
  function renderExplanationScreen(w, badgeText, buttonLabel, onUnderstand) {
    const exHTML = (w.examples && w.examples.length > 0)
      ? w.examples.map(ex => `
          <div class="explain-ex">
            <div class="explain-ex-kobun kaisho">${parseKobun(ex.kobun)}</div>
            <div class="explain-ex-trans">全訳：${formatFullTranslation(ex.translation)}</div>
            <div class="explain-ex-meaning">この文での単語の意味：${escapeHTML(ex.wordMeaning || w.meanings || "未設定")}</div>
          </div>
        `).join("")
      : `<div class="explain-ex">登録された例文はありません</div>`;

    card.innerHTML = `
      ${CLOUD_SVGS}
      <div class="explain-screen">
        <div class="explain-badge">${escapeHTML(badgeText)}</div>
        <div class="explain-hero-word kaisho">
          <span class="explain-hero-num">第${w.number}番</span>
          ${escapeHTML(w.word)}
        </div>
        ${exHTML}
        <button id="btn-understand" class="understand-btn">${escapeHTML(buttonLabel)}</button>
      </div>
    `;
    window.scrollTo(0, 0);
    document.getElementById("btn-understand").onclick = onUnderstand;
  }

  function unlockApp() {
    card.innerHTML = `${CLOUD_SVGS}<div class="progress">関門突破</div><h2 class="kaisho" style="font-size:24px;">見事なり！起動中...</h2>`;
    window.location.href = TARGET_URL;
  }

  // ==========================================
  // 形式 (a) 例文の現代語訳 記述クイズ（周辺訳は非表示）
  // ==========================================
  function startModeA() {
    const validWords = poolWords.filter(w => w.examples && w.examples.length > 0);
    if (validWords.length === 0) {
      card.innerHTML = `${CLOUD_SVGS}<h2>出題できる例文がありません</h2><p style="font-size:13px; color:var(--ink-sub);">編集アプリで単語の部屋を開き、短文を追加してください。</p><button onclick="window.location.href=TARGET_URL">今回はそのまま開く</button>`;
      return;
    }

    const count = Math.min(settings.countA || 3, validWords.length);
    let queue = shuffle(validWords).slice(0, count);
    let exIndex = 0;

    function renderQuestionA() {
      if (queue.length === 0) return unlockApp();
      const currentWord = queue[0];
      const currentEx = currentWord.examples[exIndex];
      const targetAnsRaw = extractTargetTranslation(currentEx.translation);

      card.innerHTML = `
        ${CLOUD_SVGS}
        <div class="progress">残り ${queue.length}語（例文 ${exIndex + 1} / ${currentWord.examples.length}）</div>
        <h2 style="font-size:16px; margin:8px 0 14px;">囲み部分の現代語訳を記述せよ</h2>
        <div class="kobun-box kaisho">${parseKobun(currentEx.kobun)}</div>
        <input type="text" id="ans-a" placeholder="現代語訳を入力" autocomplete="off">
        <button id="btn-a">回答する</button>
      `;

      const inputEl = document.getElementById("ans-a");
      const btnEl = document.getElementById("btn-a");
      inputEl.focus();

      function checkA() {
        const userAns = inputEl.value.trim().replace(/[。．、，\s]/g, "");
        if (!userAns) return;
        const accepted = targetAnsRaw.split(/[/／]/).map(s => s.trim().replace(/[。．、，\s]/g, ""));

        if (accepted.includes(userAns)) {
          exIndex++;
          if (exIndex >= currentWord.examples.length) {
            recordResult(currentWord, true);
            queue.shift();
            exIndex = 0;
          }
          renderQuestionA();
        } else {
          recordResult(currentWord, false);

          const candidates = validWords.filter(w => w.id !== currentWord.id);
          const penaltyWord = candidates.length > 0
            ? candidates[Math.floor(Math.random() * candidates.length)]
            : currentWord;

          queue.shift();
          queue.push(currentWord);
          queue.push(penaltyWord);
          exIndex = 0;

          // クイズ画面を消して解説のみを大きく表示
          renderExplanationScreen(
            currentWord,
            "誤答 ・ 追加試練 ＋1語",
            "理解した・次の問題へ",
            renderQuestionA
          );
        }
      }

      btnEl.onclick = checkA;
      inputEl.addEventListener("keydown", e => { if (e.key === "Enter") checkA(); });
    }

    renderQuestionA();
  }

  // ==========================================
  // 形式 (b) 単語と意味の左右マッチング（分割＆再テスト）
  // ==========================================
  function chunkWords(list) {
    const chunks = [];
    let i = 0;
    while (i < list.length) {
      const rem = list.length - i;
      let size = 3;
      if (rem <= 4) size = rem;
      else if (rem === 8) size = 4;
      chunks.push(list.slice(i, i + size));
      i += size;
    }
    return chunks;
  }

  function startModeB() {
    let targetWords = shuffle(poolWords);
    let isRetryPhase = false;

    function runPhase(wordsForPhase) {
      if (wordsForPhase.length === 0) return unlockApp();
      const chunks = chunkWords(wordsForPhase);
      let chunkIdx = 0;
      const retryMap = new Map();

      function renderChunk() {
        if (chunkIdx >= chunks.length) {
          const failedList = Array.from(retryMap.values());
          if (failedList.length > 0) {
            isRetryPhase = true;
            return runPhase(shuffle(failedList));
          }
          return unlockApp();
        }

        const group = chunks[chunkIdx];
        const leftItems = shuffle(group);
        const rightItems = shuffle(group);
        let selectedLeft = null;
        let selectedRight = null;
        const solvedIds = new Set();

        function drawGrid() {
          const phaseLabel = isRetryPhase ? "【再試練】誤答した単語を制覇せよ" : `第${chunkIdx + 1}陣 / 全${chunks.length}陣（計${wordsForPhase.length}語）`;
          card.innerHTML = `
            ${CLOUD_SVGS}
            <div class="progress">${phaseLabel}</div>
            <h2 style="font-size:15px; margin:6px 0 10px;">古文単語と意味を結びつけよ</h2>
            <div class="match-grid">
              <div class="match-col" id="col-left">
                ${leftItems.map(w => `
                  <div class="match-btn left-word kaisho ${solvedIds.has(w.id) ? "solved" : (selectedLeft === w.id ? "selected" : "")}" data-id="${w.id}">
                    ${escapeHTML(w.word)}
                  </div>
                `).join("")}
              </div>
              <div class="match-col" id="col-right">
                ${rightItems.map(w => `
                  <div class="match-btn ${solvedIds.has(w.id) ? "solved" : (selectedRight === w.id ? "selected" : "")}" data-id="${w.id}">
                    ${escapeHTML(getCombinedMeanings(w))}
                  </div>
                `).join("")}
              </div>
            </div>
          `;

          document.querySelectorAll("#col-left .match-btn").forEach(el => {
            el.onclick = () => {
              selectedLeft = el.dataset.id;
              evaluatePair();
            };
          });
          document.querySelectorAll("#col-right .match-btn").forEach(el => {
            el.onclick = () => {
              selectedRight = el.dataset.id;
              evaluatePair();
            };
          });
        }

        function evaluatePair() {
          if (!selectedLeft || !selectedRight) {
            return drawGrid();
          }
          if (selectedLeft === selectedRight) {
            const w = group.find(item => item.id === selectedLeft);
            if (!retryMap.has(w.id)) recordResult(w, true);
            solvedIds.add(w.id);
            selectedLeft = null;
            selectedRight = null;
            if (solvedIds.size === group.length) {
              chunkIdx++;
              return renderChunk();
            }
            drawGrid();
          } else {
            const wrongWord = group.find(item => item.id === selectedLeft);
            recordResult(wrongWord, false);
            retryMap.set(wrongWord.id, wrongWord);
            selectedLeft = null;
            selectedRight = null;

            // クイズ画面を消して解説のみを大きく表示し、「理解した」で戻る
            renderExplanationScreen(
              wrongWord,
              "不一致 ・ 後ほど再試練に出題",
              "理解した・クイズに戻る",
              drawGrid
            );
          }
        }

        drawGrid();
      }

      renderChunk();
    }

    runPhase(targetWords);
  }

  // ==========================================
  // 初期データ取得＆起動
  // ==========================================
  async function init() {
    if (FIREBASE_URL.includes("あなたのURL")) {
      card.innerHTML = `${CLOUD_SVGS}<h2>初期設定が必要です</h2><p style="font-size:13px; color:var(--shu);">quiz.js の FIREBASE_URL を設定してください。</p>`;
      return;
    }
    try {
      const res = await fetch(`${FIREBASE_URL}/kobunData.json`);
      const data = await res.json();
      if (!data || !data.words || Object.keys(data.words).length === 0) {
        card.innerHTML = `${CLOUD_SVGS}<h2>単語が未登録です</h2><p style="font-size:13px; color:var(--ink-sub);">先に編集アプリ（admin.html）から古文単語を登録してください。</p><button onclick="window.location.href=TARGET_URL">今回はそのまま開く</button>`;
        return;
      }
      allWords = Object.values(data.words).sort((a, b) => a.number - b.number);
      settings = Object.assign(settings, data.settings || {});

      if (settings.rangeType === "range") {
        poolWords = allWords.filter(w => w.number >= settings.start && w.number <= settings.end);
      } else {
        poolWords = [...allWords];
      }

      if (poolWords.length === 0) {
        card.innerHTML = `${CLOUD_SVGS}<h2>指定範囲に単語がありません</h2><p style="font-size:13px; color:var(--ink-sub);">編集アプリで出題番号の範囲を見直してください。</p>`;
        return;
      }

      if (settings.mode === "b") {
        startModeB();
      } else {
        startModeA();
      }
    } catch (err) {
      card.innerHTML = `${CLOUD_SVGS}<h2>通信エラー</h2><p style="font-size:13px; color:var(--ink-sub);">データベースに接続できませんでした。</p>`;
    }
  }

  init();
})();
