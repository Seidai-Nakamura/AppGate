// ▼ ここにFirebase Realtime DatabaseのURLを貼り付けてください（末尾スラッシュなし）
const FIREBASE_URL = "https://appgatestrage-default-rtdb.firebaseio.com";

(function () {
  // スタイルを追加
  const style = document.createElement("style");
  style.textContent = `
    .app-card { max-width: 440px !important; padding: 22px 18px !important; }
    .kobun-box { background: #13151a; padding: 18px 14px; border-radius: 12px; font-size: 20px; line-height: 1.7; margin-bottom: 14px; }
    .hl-phrase { background: rgba(6, 199, 85, 0.22); border-bottom: 2px dashed #06c755; padding: 2px 4px; border-radius: 4px; }
    .kobun-box u { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; font-weight: bold; color: #fff; }
    .explain-panel { background: #261719; border: 1px solid #ff5252; border-radius: 12px; padding: 14px; text-align: left; margin-top: 12px; }
    .explain-title { color: #ff6b6b; font-weight: bold; font-size: 15px; margin-bottom: 6px; }
    .explain-meanings { font-size: 14px; color: #fff; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #44282c; }
    .explain-ex { font-size: 13px; color: #d0d5dd; margin-bottom: 6px; background: #181113; padding: 8px; border-radius: 6px; }
    .match-grid { display: flex; gap: 10px; margin: 14px 0; }
    .match-col { flex: 1; display: flex; flex-direction: column; gap: 8px; }
    .match-btn {
      background: #13151a; color: #fff; border: 2px solid #2e333d; border-radius: 10px;
      padding: 12px 8px; font-size: 14px; font-weight: bold; min-height: 54px;
      display: flex; align-items: center; justify-content: center; text-align: center; cursor: pointer;
    }
    .match-btn.selected { border-color: #06c755; background: rgba(6, 199, 85, 0.18); }
    .match-btn.solved { border-color: #234d34; background: #13241a; color: #567d65; pointer-events: none; }
  `;
  document.head.appendChild(style);

  const card = document.querySelector(".app-card") || document.body;
  card.innerHTML = `<div class="progress">LOADING</div><h2>古文単語データを読み込み中...</h2>`;

  let allWords = [];
  let poolWords = [];
  let settings = { rangeType: "all", start: 1, end: 10, mode: "a", countA: 3 };

  function parseKobun(text) {
    const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const underlined = escaped.replace(/\*(.+?)\*/g, "<u>$1</u>");
    return underlined.replace(/\((.+?)\)/g, '<span class="hl-phrase">$1</span>');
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

  function buildExplanationHTML(w, headingText) {
    const exHTML = (w.examples && w.examples.length > 0)
      ? w.examples.map(ex => `<div class="explain-ex"><div>${parseKobun(ex.kobun)}</div><div style="color:#8ad8a3; margin-top:3px;">訳：${ex.translation}</div></div>`).join("")
      : `<div class="explain-ex">登録された例文はありません</div>`;
    return `
      <div class="explain-panel">
        <div class="explain-title">${headingText}</div>
        <div style="font-size:17px; font-weight:bold; margin-bottom:4px;">#${w.number} ${w.word}</div>
        <div class="explain-meanings"><strong>【意味】</strong>${w.meanings}</div>
        ${exHTML}
      </div>
    `;
  }

  function unlockApp() {
    card.innerHTML = `<div class="progress">CLEAR!</div><h2>全問突破！起動中...</h2>`;
    window.location.href = TARGET_URL;
  }

  // ==========================================
  // 形式 (a) 例文の現代語訳 記述クイズ
  // ==========================================
  function startModeA() {
    const validWords = poolWords.filter(w => w.examples && w.examples.length > 0);
    if (validWords.length === 0) {
      card.innerHTML = `<h2>出題できる例文がありません</h2><p style="font-size:13px; color:#aaa;">編集アプリで単語の部屋を開き、短文を追加してください。</p><button onclick="window.location.href=TARGET_URL">今回はそのまま開く</button>`;
      return;
    }

    const count = Math.min(settings.countA || 3, validWords.length);
    let queue = shuffle(validWords).slice(0, count);
    let exIndex = 0;

    function renderQuestionA() {
      if (queue.length === 0) return unlockApp();
      const currentWord = queue[0];
      const currentEx = currentWord.examples[exIndex];

      card.innerHTML = `
        <div class="progress">残り単語: ${queue.length}語（例文 ${exIndex + 1} / ${currentWord.examples.length}）</div>
        <h2 style="font-size:17px; margin:8px 0 14px;">ハイライト部分の現代語訳を入力</h2>
        <div class="kobun-box">${parseKobun(currentEx.kobun)}</div>
        <input type="text" id="ans-a" placeholder="現代語訳を入力" autocomplete="off">
        <button id="btn-a">回答する</button>
        <div id="feedback-a"></div>
      `;

      const inputEl = document.getElementById("ans-a");
      const btnEl = document.getElementById("btn-a");
      inputEl.focus();

      function checkA() {
        const userAns = inputEl.value.trim().replace(/[。．\s]/g, "");
        if (!userAns) return;
        const accepted = currentEx.translation.split(/[/／]/).map(s => s.trim().replace(/[。．\s]/g, ""));

        if (accepted.includes(userAns)) {
          exIndex++;
          if (exIndex >= currentWord.examples.length) {
            recordResult(currentWord, true);
            queue.shift();
            exIndex = 0;
          }
          renderQuestionA();
        } else {
          // 不正解：解説表示＋ペナルティで別単語を1問追加
          recordResult(currentWord, false);
          inputEl.disabled = true;
          btnEl.style.display = "none";

          const candidates = validWords.filter(w => w.id !== currentWord.id);
          const penaltyWord = candidates.length > 0
            ? candidates[Math.floor(Math.random() * candidates.length)]
            : currentWord;

          // 現在の単語は後ろに回し、さらにペナルティ1語を追加
          queue.shift();
          queue.push(currentWord);
          queue.push(penaltyWord);
          exIndex = 0;

          document.getElementById("feedback-a").innerHTML = `
            ${buildExplanationHTML(currentWord, `不正解！（ペナルティ +1語追加）`)}
            <button id="next-a" style="margin-top:12px;">解説を確認して次へ</button>
          `;
          document.getElementById("next-a").onclick = renderQuestionA;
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

        function drawGrid(explainHTML = "") {
          const phaseLabel = isRetryPhase ? "【再テスト】間違えた単語を制覇" : `ラウンド ${chunkIdx + 1} / ${chunks.length}（全${wordsForPhase.length}語）`;
          card.innerHTML = `
            <div class="progress">${phaseLabel}</div>
            <h2 style="font-size:16px; margin:6px 0 10px;">単語と意味のペアを選択（左右どちらからでもOK）</h2>
            <div class="match-grid">
              <div class="match-col" id="col-left">
                ${leftItems.map(w => `
                  <div class="match-btn ${solvedIds.has(w.id) ? "solved" : (selectedLeft === w.id ? "selected" : "")}" data-id="${w.id}">
                    #${w.number} ${w.word}
                  </div>
                `).join("")}
              </div>
              <div class="match-col" id="col-right">
                ${rightItems.map(w => `
                  <div class="match-btn ${solvedIds.has(w.id) ? "solved" : (selectedRight === w.id ? "selected" : "")}" data-id="${w.id}">
                    ${w.meanings}
                  </div>
                `).join("")}
              </div>
            </div>
            <div id="feedback-b">${explainHTML}</div>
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
            drawGrid(buildExplanationHTML(wrongWord, "不一致！この単語は後で再テストになります"));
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
      card.innerHTML = `<h2>初期設定が必要です</h2><p style="font-size:13px; color:#ff6b6b;">quiz.js の FIREBASE_URL を設定してください。</p>`;
      return;
    }
    try {
      const res = await fetch(`${FIREBASE_URL}/kobunData.json`);
      const data = await res.json();
      if (!data || !data.words || Object.keys(data.words).length === 0) {
        card.innerHTML = `<h2>単語が未登録です</h2><p style="font-size:13px; color:#aaa;">先に編集アプリ（admin.html）から古文単語を登録してください。</p><button onclick="window.location.href=TARGET_URL">今回はそのまま開く</button>`;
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
        card.innerHTML = `<h2>指定範囲に単語がありません</h2><p style="font-size:13px; color:#aaa;">編集アプリで出題番号の範囲を見直してください。</p>`;
        return;
      }

      if (settings.mode === "b") {
        startModeB();
      } else {
        startModeA();
      }
    } catch (err) {
      card.innerHTML = `<h2>通信エラー</h2><p style="font-size:13px; color:#aaa;">データベースに接続できませんでした。</p>`;
    }
  }

  init();
})();
