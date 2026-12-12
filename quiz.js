// ▼ ここにFirebase Realtime DatabaseのURLを貼り付けてください（末尾スラッシュなし）
const FIREBASE_URL = "https://appgatedatabase-default-rtdb.asia-southeast1.firebasedatabase.app";

(function () {
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Shippori+Mincho:wght@500;700&display=swap";
  document.head.appendChild(fontLink);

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
    ruby { ruby-align: center; }
    rt {
      font-size: 0.55em;
      color: var(--ink-sub);
      font-weight: normal;
      letter-spacing: 0.02em;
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
      letter-spacing: 0.06em;
      position: relative; z-index: 1;
    }
    .ai-reason-tag {
      display: inline-block;
      background: #eef3f8;
      color: var(--ai);
      border: 1px solid #c9d8e8;
      font-size: 11px;
      font-weight: bold;
      padding: 2px 9px;
      border-radius: 12px;
      margin-top: 6px;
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
      line-height: 2.1;
      margin-bottom: 16px;
      color: var(--ink);
      position: relative; z-index: 1;
    }
    .quiz-target {
      background: rgba(40, 75, 122, 0.12);
      border-bottom: 2px solid var(--ai);
      padding: 2px 6px;
      border-radius: 5px;
      font-weight: bold;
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

    /* 全画面・特大解説ビュー */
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
    .explain-hero-wrap {
      padding: 8px 0 16px;
      margin-bottom: 16px;
      border-bottom: 1.5px dashed var(--border-kinari);
    }
    .explain-hero-num {
      display: block;
      font-size: 13px;
      color: var(--ink-sub);
      letter-spacing: 0.14em;
      margin-bottom: 4px;
      font-family: 'Shippori Mincho', serif !important;
    }
    .explain-hero-word {
      text-align: center;
      font-size: 44px;
      line-height: 1.45;
      color: var(--ink);
      letter-spacing: 0.08em;
    }
    .explain-hero-kanji {
      font-size: 14.5px;
      color: var(--ink-sub);
      margin-top: 2px;
      letter-spacing: 0.06em;
      font-family: 'Shippori Mincho', serif !important;
      font-weight: bold;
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
      line-height: 2.05;
      color: var(--ink);
      margin-bottom: 7px;
    }
    .explain-target {
      background: rgba(217, 119, 36, 0.14);
      text-decoration-line: underline;
      text-decoration-style: wavy;
      text-decoration-color: var(--mikan);
      text-decoration-thickness: 2px;
      text-underline-offset: 5px;
      padding: 2px 6px;
      border-radius: 6px;
      font-weight: bold;
      color: var(--ink);
    }
    .explain-ex-trans {
      font-size: 14px;
      color: var(--ink-sub);
      margin-bottom: 8px;
      line-height: 1.85;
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
      line-height: 1.7;
    }

    /* 左右マッチング */
    .match-grid { display: flex; gap: 10px; margin: 14px 0; position: relative; z-index: 1; }
    .match-col { flex: 1; display: flex; flex-direction: column; gap: 8px; }
    .match-btn {
      background: #faf6ee; color: var(--ink); border: 1.5px solid var(--border-kinari);
      border-radius: 12px; padding: 12px 8px; font-size: 14px; font-weight: bold; min-height: 62px;
      display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; cursor: pointer;
      transition: all 0.15s; line-height: 1.75;
    }
    .match-btn.left-word { font-size: 19px; line-height: 1.4; }
    .match-kanji-sub {
      font-size: 11px;
      color: var(--ink-sub);
      font-family: 'Shippori Mincho', serif !important;
      font-weight: normal;
      margin-top: 2px;
    }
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
  let settings = {
    rangeType: "all",
    start: 1,
    end: 10,
    customRange: "",
    categoryFilter: "all",
    weakPriority: true,
    mode: "a",
    countA: 3
  };

  function escapeHTML(str) {
    return (str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyRuby(escapedStr) {
    return escapedStr.replace(/[\{｛]([^\}｝,，]+)[,，]([^\}｝]+)[\}｝]/g, "<ruby>$1<rt>$2</rt></ruby>");
  }

  function renderRichText(text) {
    return applyRuby(escapeHTML(text));
  }

  function parseWordEntry(rawWord) {
    const str = (rawWord || "").trim();
    const idx = str.search(/[:：]/);
    if (idx === -1) {
      return { head: str, kanjis: [] };
    }
    const head = str.slice(0, idx).trim();
    const rest = str.slice(idx + 1).trim();
    const kanjis = rest ? rest.split(/[,，、]/).map(s => s.trim()).filter(Boolean) : [];
    return { head, kanjis };
  }

  function parseKobunQuiz(text) {
    const withRuby = applyRuby(escapeHTML(text));
    return withRuby.replace(/[\[［]([^\]］]+)[\]］]/g, '<span class="quiz-target">$1</span>');
  }

  function parseKobunExplain(text) {
    const withRuby = applyRuby(escapeHTML(text));
    return withRuby.replace(/[\[［]([^\]］]+)[\]］]/g, '<span class="explain-target">$1</span>');
  }

  function formatFullTranslation(text) {
    const withRuby = applyRuby(escapeHTML(text));
    return withRuby.replace(/[\[［]([^\]］]+)[\]］]/g, '<span class="trans-target">【$1】</span>');
  }

  // クイズ(a)採点用：[ ] 内のみ抽出（旧カッコ互換なし）
  function extractAcceptedAnswers(text) {
    const str = text || "";
    const bracketMatches = [...str.matchAll(/[\[［]([^\]］]+)[\]］]/g)];
    const rawTarget = bracketMatches.map(m => m[1]).join("");
    if (!rawTarget) return [];

    const candidates = new Set();
    rawTarget.split(/[/／]/).forEach(part => {
      const clean = part.trim().replace(/[。．、，\s]/g, "");
      if (!clean) return;
      const kanjiVer = clean.replace(/[\{｛]([^\}｝,，]+)[,，]([^\}｝]+)[\}｝]/g, "$1");
      const kanaVer = clean.replace(/[\{｛]([^\}｝,，]+)[,，]([^\}｝]+)[\}｝]/g, "$2");
      candidates.add(kanjiVer);
      candidates.add(kanaVer);
    });
    return Array.from(candidates);
  }

  function getCombinedMeaningsHTML(w) {
    const exs = w.examples || [];
    const unique = [];
    exs.forEach(ex => {
      const m = (ex.wordMeaning || "").trim();
      if (m && !unique.includes(m)) unique.push(m);
    });
    if (unique.length === 0) return w.meanings ? renderRichText(w.meanings) : "（意味未設定）";
    if (unique.length === 1) return renderRichText(unique[0]);
    return unique.map((m, i) => `${CIRCLE_NUMS[i] || `(${i+1})`}${renderRichText(m)}`).join("　");
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // 自由番号指定パーサー（例: "1-5, 8, 12-20"）
  function parseCustomRangeSet(str) {
    const allowed = new Set();
    (str || "").split(/[,，、\s]+/).forEach(token => {
      const t = token.trim();
      if (!t) return;
      const rangeMatch = t.match(/^(\d+)\s*[-〜～~]\s*(\d+)$/);
      if (rangeMatch) {
        const s = Math.min(Number(rangeMatch[1]), Number(rangeMatch[2]));
        const e = Math.max(Number(rangeMatch[1]), Number(rangeMatch[2]));
        for (let n = s; n <= e; n++) allowed.add(n);
      } else if (/^\d+$/.test(t)) {
        allowed.add(Number(t));
      }
    });
    return allowed;
  }

  // ==========================================
  // 無料・永続動作のAI記憶定着スコアリング（適応型間隔反復）
  // ==========================================
  function evaluateWordPriority(w, now) {
    const correct = w.correctCount || 0;
    const wrong = w.wrongCount || 0;
    const total = correct + wrong;
    const streak = typeof w.streak === "number" ? w.streak : (correct > 0 && wrong === 0 ? 1 : 0);
    const last = w.lastStudiedAt || 0;
    const nextDue = w.nextReviewAt || 0;

    let score = 0;
    let reason = "AI選出";

    // 1. 未出題（初見）単語の優先発掘
    if (total === 0) {
      score += 125;
      reason = "未出題の単語";
    } else {
      // 2. 苦手度（直近誤答・誤答率・累計誤答）
      const errorRate = wrong / total;
      if (wrong > 0 && streak === 0) {
        score += 115;
        reason = "要復習（直近誤答）";
      } else if (errorRate >= 0.4) {
        score += 85;
        reason = "苦手単語";
      }
      score += errorRate * 65 + Math.min(wrong * 10, 50);

      // 3. 忘却曲線・経過時間（最近答えていない単語の救済）
      if (last > 0) {
        const hoursSince = Math.max(0, (now - last) / (1000 * 60 * 60));
        if (nextDue > 0 && now >= nextDue) {
          const overdueHours = (now - nextDue) / (1000 * 60 * 60);
          score += 75 + Math.min(overdueHours * 1.5, 45);
          if (reason === "AI選出") reason = "復習タイミング到来";
        } else {
          score += Math.min(hoursSince * 0.9, 45);
          if (hoursSince >= 48 && reason === "AI選出") reason = "ご無沙汰単語";
        }
      } else {
        score += 60;
      }

      // 4. 定着済み単語の過剰出題抑制
      if (streak >= 2 && (!nextDue || now < nextDue)) {
        score -= Math.min(streak * 24, 95);
      }
    }

    // 適度な揺らぎを加えて固定化を防止
    score += Math.random() * 26;
    return { score, reason };
  }

  function selectWordsByAI(list, limit) {
    if (list.length === 0) return [];
    const targetCount = Math.min(Math.max(1, limit), list.length);

    if (!settings.weakPriority) {
      return shuffle(list).slice(0, targetCount).map(w => {
        w._aiReason = "ランダム抽出";
        return w;
      });
    }

    const now = Date.now();
    const scored = list.map(w => {
      const { score, reason } = evaluateWordPriority(w, now);
      w._aiReason = reason;
      return { word: w, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, targetCount).map(item => item.word);
  }

  // 学習結果と間隔反復スケジュールの永続保存
  async function recordResult(wordObj, isCorrect) {
    const now = Date.now();
    const currentStreak = typeof wordObj.streak === "number"
      ? wordObj.streak
      : ((wordObj.correctCount || 0) > 0 && (wordObj.wrongCount || 0) === 0 ? 1 : 0);

    let nextCorrect = wordObj.correctCount || 0;
    let nextWrong = wordObj.wrongCount || 0;
    let nextStreak = currentStreak;
    let nextReviewAt = now;

    if (isCorrect) {
      nextCorrect += 1;
      nextStreak = currentStreak + 1;
      // 間隔反復スケジュール（12時間 → 3日 → 7日 → 14日 → 30日）
      const intervalHours = [12, 72, 168, 336, 720][Math.min(nextStreak - 1, 4)];
      nextReviewAt = now + intervalHours * 60 * 60 * 1000;
    } else {
      nextWrong += 1;
      nextStreak = 0;
      nextReviewAt = now;
    }

    wordObj.correctCount = nextCorrect;
    wordObj.wrongCount = nextWrong;
    wordObj.streak = nextStreak;
    wordObj.lastStudiedAt = now;
    wordObj.nextReviewAt = nextReviewAt;

    try {
      await fetch(`${FIREBASE_URL}/kobunData/words/${wordObj.id}.json`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correctCount: nextCorrect,
          wrongCount: nextWrong,
          streak: nextStreak,
          lastStudiedAt: now,
          nextReviewAt: nextReviewAt
        })
      });
    } catch (e) {}
  }

  // 不正解時の全画面・特大解説ビュー
  function renderExplanationScreen(w, badgeText, buttonLabel, onUnderstand) {
    const parsed = parseWordEntry(w.word);
    const cat = (w.category || "").trim();
    const kanjiHTML = parsed.kanjis.length > 0
      ? `<div class="explain-hero-kanji">${parsed.kanjis.map((k, i) => `${i + 1}.${renderRichText(k)}`).join("　")}</div>`
      : "";

    const exHTML = (w.examples && w.examples.length > 0)
      ? w.examples.map(ex => `
          <div class="explain-ex">
            <div class="explain-ex-kobun kaisho">${parseKobunExplain(ex.kobun)}</div>
            <div class="explain-ex-trans">全訳：${formatFullTranslation(ex.translation)}</div>
            <div class="explain-ex-meaning">この文での単語の意味：${renderRichText(ex.wordMeaning || w.meanings || "未設定")}</div>
          </div>
        `).join("")
      : `<div class="explain-ex">登録された例文はありません</div>`;

    card.innerHTML = `
      ${CLOUD_SVGS}
      <div class="explain-screen">
        <div class="explain-badge">${escapeHTML(badgeText)}</div>
        <div class="explain-hero-wrap">
          <span class="explain-hero-num">第${w.number}番${cat ? ` ・ ${escapeHTML(cat)}` : ""}</span>
          <div class="explain-hero-word kaisho">${renderRichText(parsed.head)}</div>
          ${kanjiHTML}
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
  // 形式 (a) 単語単位の全例文連続記述クイズ（順番固定）
  // ==========================================
  function startModeA() {
    const validWords = poolWords.filter(w => {
      if (!w.examples || w.examples.length === 0) return false;
      return w.examples.some(ex => extractAcceptedAnswers(ex.translation).length > 0);
    });

    if (validWords.length === 0) {
      card.innerHTML = `${CLOUD_SVGS}<h2>出題できる例文がありません</h2><p style="font-size:13px; color:var(--ink-sub);">編集アプリで現代語訳の問う部分を <strong>[ ]</strong> で囲んで登録してください。</p><button onclick="window.location.href=TARGET_URL">今回はそのまま開く</button>`;
      return;
    }

    const initialCount = Math.min(settings.countA || 3, validWords.length);
    let queue = selectWordsByAI(validWords, initialCount);
    let completedWordsCount = 0;
    let totalGoalWords = queue.length;
    let exIndex = 0;

    function renderQuestionA() {
      if (queue.length === 0) return unlockApp();

      const currentWord = queue[0];
      // 登録順を厳守し、シャッフルせずにすべての有効例文を連続出題
      const orderedExs = currentWord.examples.filter(ex => extractAcceptedAnswers(ex.translation).length > 0);
      const currentEx = orderedExs[exIndex];
      const acceptedAnswers = extractAcceptedAnswers(currentEx.translation);

      const reasonBadge = currentWord._aiReason
        ? `<div class="ai-reason-tag">${escapeHTML(currentWord._aiReason)}</div>`
        : "";

      card.innerHTML = `
        ${CLOUD_SVGS}
        <div class="progress">単語 ${completedWordsCount + 1} / ${totalGoalWords} 語目（例文 ${exIndex + 1} / ${orderedExs.length}）</div>
        ${reasonBadge}
        <h2 style="font-size:16px; margin:10px 0 14px;">囲み部分の現代語訳を記述せよ</h2>
        <div class="kobun-box kaisho">${parseKobunQuiz(currentEx.kobun)}</div>
        <input type="text" id="ans-a" placeholder="現代語訳を入力" autocomplete="off">
        <button id="btn-a">回答する</button>
      `;

      const inputEl = document.getElementById("ans-a");
      const btnEl = document.getElementById("btn-a");
      inputEl.focus();

      function checkA() {
        const userAns = inputEl.value.trim().replace(/[。．、，\s]/g, "");
        if (!userAns) return;

        if (acceptedAnswers.includes(userAns)) {
          exIndex++;
          // この単語に含まれるすべての例文を連続で答えきったら「その単語正解」
          if (exIndex >= orderedExs.length) {
            recordResult(currentWord, true);
            queue.shift();
            completedWordsCount++;
            exIndex = 0;
          }
          renderQuestionA();
        } else {
          // 途中で1つでも間違えたらその単語はやり直し＋別単語を1語追加
          recordResult(currentWord, false);

          const queuedIds = new Set(queue.map(w => w.id));
          const unqueuedCandidates = validWords.filter(w => !queuedIds.has(w.id));
          const fallbackCandidates = validWords.filter(w => w.id !== currentWord.id);
          const candidatePool = unqueuedCandidates.length > 0 ? unqueuedCandidates : fallbackCandidates;

          let penaltyWord = null;
          if (candidatePool.length > 0) {
            penaltyWord = selectWordsByAI(candidatePool, 1)[0];
            penaltyWord._aiReason = "誤答ペナルティ追加語";
          } else {
            penaltyWord = currentWord;
          }

          currentWord._aiReason = "再挑戦（全例文やり直し）";
          queue.shift();
          queue.push(currentWord);
          queue.push(penaltyWord);
          totalGoalWords += 1;
          exIndex = 0;

          renderExplanationScreen(
            currentWord,
            "誤答 ・ 全例文やり直し ＋ 追加1語",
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
  // 形式 (b) 単語と意味の左右マッチング（AI抽出＆分割制覇）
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
    const count = Math.min(settings.countA || poolWords.length, poolWords.length);
    let targetWords = selectWordsByAI(poolWords, count);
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
          const phaseLabel = isRetryPhase
            ? "【再試練】誤答した単語を制覇せよ"
            : `第${chunkIdx + 1}陣 / 全${chunks.length}陣（抽出 ${wordsForPhase.length}語）`;
          card.innerHTML = `
            ${CLOUD_SVGS}
            <div class="progress">${phaseLabel}</div>
            <h2 style="font-size:15px; margin:6px 0 10px;">古文単語と意味を結びつけよ</h2>
            <div class="match-grid">
              <div class="match-col" id="col-left">
                ${leftItems.map(w => {
                  const parsed = parseWordEntry(w.word);
                  const kanjiSub = parsed.kanjis.length > 0
                    ? `<span class="match-kanji-sub">${parsed.kanjis.map((k, i) => `${i+1}.${renderRichText(k)}`).join(" ")}</span>`
                    : "";
                  return `
                    <div class="match-btn left-word kaisho ${solvedIds.has(w.id) ? "solved" : (selectedLeft === w.id ? "selected" : "")}" data-id="${w.id}">
                      <span>${renderRichText(parsed.head)}</span>
                      ${kanjiSub}
                    </div>
                  `;
                }).join("")}
              </div>
              <div class="match-col" id="col-right">
                ${rightItems.map(w => `
                  <div class="match-btn ${solvedIds.has(w.id) ? "solved" : (selectedRight === w.id ? "selected" : "")}" data-id="${w.id}">
                    <span>${getCombinedMeaningsHTML(w)}</span>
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
      allWords = Object.values(data.words).sort((a, b) => Number(a.number) - Number(b.number));
      settings = Object.assign(settings, data.settings || {});

      let filtered = [...allWords];
      if (settings.rangeType === "range") {
        filtered = filtered.filter(w => Number(w.number) >= settings.start && Number(w.number) <= settings.end);
      } else if (settings.rangeType === "custom") {
        const allowedNums = parseCustomRangeSet(settings.customRange);
        filtered = filtered.filter(w => allowedNums.has(Number(w.number)));
      }

      if (settings.categoryFilter && settings.categoryFilter !== "all") {
        filtered = filtered.filter(w => (w.category || "").trim() === settings.categoryFilter);
      }
      poolWords = filtered;

      if (poolWords.length === 0) {
        card.innerHTML = `${CLOUD_SVGS}<h2>条件に合う単語がありません</h2><p style="font-size:13px; color:var(--ink-sub);">編集アプリで出題範囲や品詞の指定を見直してください。</p><button onclick="window.location.href=TARGET_URL">今回はそのまま開く</button>`;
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
