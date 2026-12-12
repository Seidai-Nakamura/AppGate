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
    .fuzzy-toast {
      background: #eaf3ec;
      color: var(--matcha);
      border: 1px solid #c3dccb;
      font-size: 12px;
      font-weight: bold;
      padding: 6px 12px;
      border-radius: 10px;
      margin-bottom: 10px;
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
    button.override-btn {
      background: #eef3f8 !important;
      color: var(--ai) !important;
      border: 1px solid #c5d5e6 !important;
      box-shadow: none !important;
      font-size: 13px !important;
      padding: 11px !important;
      margin-top: 10px !important;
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
    .your-ans-box {
      background: #f8ecea;
      border: 1px solid #e6c5c0;
      color: var(--shu);
      font-size: 12.5px;
      padding: 6px 10px;
      border-radius: 8px;
      margin-bottom: 10px;
      font-weight: bold;
    }
    .explain-hero-wrap {
      padding: 6px 0 14px;
      margin-bottom: 14px;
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

  // ==========================================
  // 日本語スマート意味一致判定エンジン（完全無料・API不要）
  // ==========================================
  function normalizeJapanesePhrase(raw) {
    let s = (raw || "").trim();
    // 記号・空白・括弧類を除去
    s = s.replace(/[\s　。．、，・･！!？?「」『』（）()]/g, "");
    // 穴埋めプレースホルダ記号（-, ー, 〜, ～, … など）を統一除去（文頭・文末・中間）
    s = s.replace(/[-－―ー〜～~…○●□■]/g, "");
    // カタカナをひらがなへ統一（表記揺れ対策）
    s = s.replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));

    // 文末の終助詞・断定・詠嘆の揺れを統一（例：「なことだ」「なことよ」「なことだな」「ことである」→「なこと」）
    const endingPatterns = [
      /(なこと|のこと|こと)(だな|だよ|だね|だわ|だ|よ|な|ね|わ|ぞ|さ|である|です|らしい|ようだ|みたいだ)$/,
      /(なもの|のもの|もの)(だな|だよ|だ|よ|な|である|です)$/,
      /(のだ|んだ|のです|んです|のである)$/,
      /(ている|てる)$/,
      /(ていた|てた)$/,
      /(てしまう|ちゃう)$/,
      /(てしまった|ちゃった)$/,
      /(だな|だよ|だね|だわ|である|です|だ|よ|な|ね|わ|ぞ|さ)$/
    ];
    for (const pat of endingPatterns) {
      s = s.replace(pat, "$1");
    }
    return s;
  }

  // 2つの文字列の差分（挿入・削除・置換された文字）が「助詞・活用語尾の揺れ」だけかを判定
  function isParticleOrInflectionDiffOnly(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;

    const m = a.length;
    const n = b.length;
    if (Math.abs(m - n) > 3) return false;

    // 動的計画法で最短編集操作（一致・挿入・削除・置換）を復元
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,      // 削除
          dp[i][j - 1] + 1,      // 挿入
          dp[i - 1][j - 1] + cost // 置換
        );
      }
    }

    const dist = dp[m][n];
    const maxLen = Math.max(m, n);
    // 編集距離が2以内、かつ全体の35%未満の変更であること
    if (dist > 2 || dist / maxLen > 0.35) return false;

    // 変更された文字を抽出してチェック（漢字・カタカナの差し替えは即NG）
    const allowedParticleChars = new Set(["を", "が", "に", "へ", "と", "は", "も", "の", "で", "や", "よ", "だ", "な", "ね", "わ", "さ", "ぞ", "て", "い", "る", "た", "う", "ん"]);
    let i = m, j = n;
    const diffChars = [];

    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
        i--; j--;
      } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
        // 置換：漢字が含まれていたら意味が違うので即NG
        diffChars.push(a[i - 1], b[j - 1]);
        i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        // 削除（助詞の省略など）
        diffChars.push(a[i - 1]);
        i--;
      } else {
        // 挿入（助詞「を」などの追加）
        diffChars.push(b[j - 1]);
        j--;
      }
    }

    // 変更されたすべての文字が助詞・活用語尾セットに含まれていればOK
    return diffChars.length > 0 && diffChars.every(ch => allowedParticleChars.has(ch));
  }

  function extractBaseCandidates(exObj) {
    const str = exObj.translation || "";
    const bracketMatches = [...str.matchAll(/[\[［]([^\]］]+)[\]］]/g)];
    const rawTarget = bracketMatches.map(m => m[1]).join("");
    const candidates = new Set();

    if (rawTarget) {
      rawTarget.split(/[/／]/).forEach(part => {
        const clean = part.trim();
        if (!clean) return;
        const kanjiVer = clean.replace(/[\{｛]([^\}｝,，]+)[,，]([^\}｝]+)[\}｝]/g, "$1");
        const kanaVer = clean.replace(/[\{｛]([^\}｝,，]+)[,，]([^\}｝]+)[\}｝]/g, "$2");
        candidates.add(kanjiVer);
        candidates.add(kanaVer);
      });
    }

    // 学習済み別解（aliases）も候補に追加
    if (Array.isArray(exObj.aliases)) {
      exObj.aliases.forEach(a => {
        if (a && a.trim()) candidates.add(a.trim());
      });
    }

    return Array.from(candidates);
  }

  // 回答判定：{ isCorrect: boolean, isFuzzy: boolean }
  function evaluateAnswerSmart(userRawInput, exObj) {
    const candidates = extractBaseCandidates(exObj);
    if (candidates.length === 0) return { isCorrect: false, isFuzzy: false };

    const userCleanExact = (userRawInput || "").trim().replace(/[。．、，\s　]/g, "");
    const userNorm = normalizeJapanesePhrase(userRawInput);
    if (!userNorm) return { isCorrect: false, isFuzzy: false };

    // 1. そのまま完全一致チェック
    for (const cand of candidates) {
      const candCleanExact = cand.replace(/[。．、，\s　]/g, "");
      if (userCleanExact === candCleanExact) {
        return { isCorrect: true, isFuzzy: false };
      }
    }

    // 2. 文末・記号正規化一致チェック（「-なことだ」vs「-なことよ」等）
    for (const cand of candidates) {
      const candNorm = normalizeJapanesePhrase(cand);
      if (userNorm === candNorm) {
        return { isCorrect: true, isFuzzy: true };
      }
    }

    // 3. 助詞・活用語尾の柔軟一致チェック（「遠く見なさって」vs「遠くを見なさって」等）
    for (const cand of candidates) {
      const candNorm = normalizeJapanesePhrase(cand);
      if (isParticleOrInflectionDiffOnly(candNorm, userNorm)) {
        return { isCorrect: true, isFuzzy: true };
      }
    }

    return { isCorrect: false, isFuzzy: false };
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

  // AI記憶定着スコアリング
  function evaluateWordPriority(w, now) {
    const correct = w.correctCount || 0;
    const wrong = w.wrongCount || 0;
    const total = correct + wrong;
    const streak = typeof w.streak === "number" ? w.streak : (correct > 0 && wrong === 0 ? 1 : 0);
    const last = w.lastStudiedAt || 0;
    const nextDue = w.nextReviewAt || 0;

    let score = 0;
    let reason = "AI選出";

    if (total === 0) {
      score += 125;
      reason = "未出題の単語";
    } else {
      const errorRate = wrong / total;
      if (wrong > 0 && streak === 0) {
        score += 115;
        reason = "要復習（直近誤答）";
      } else if (errorRate >= 0.4) {
        score += 85;
        reason = "苦手単語";
      }
      score += errorRate * 65 + Math.min(wrong * 10, 50);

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

      if (streak >= 2 && (!nextDue || now < nextDue)) {
        score -= Math.min(streak * 24, 95);
      }
    }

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

  async function recordResult(wordObj, isCorrect) {
    const now = Date.now();
    const prevSnapshot = {
      correctCount: wordObj.correctCount || 0,
      wrongCount: wordObj.wrongCount || 0,
      streak: typeof wordObj.streak === "number" ? wordObj.streak : 0,
      lastStudiedAt: wordObj.lastStudiedAt || 0,
      nextReviewAt: wordObj.nextReviewAt || 0
    };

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

    return prevSnapshot;
  }

  // 「実は同じ意味（正解にして別解に記憶）」を実行する関数
  async function learnAliasAndRevertPenalty(wordObj, exObj, userAnsStr, prevSnapshot) {
    // 1. 誤答カウントを取り消し、元の状態から「正解」として再記録
    Object.assign(wordObj, prevSnapshot);
    await recordResult(wordObj, true);

    // 2. この例文の aliases にユーザーの回答を永続保存
    const cleanAlias = (userAnsStr || "").trim();
    if (cleanAlias) {
      if (!Array.isArray(exObj.aliases)) exObj.aliases = [];
      if (!exObj.aliases.includes(cleanAlias)) {
        exObj.aliases.push(cleanAlias);
        try {
          await fetch(`${FIREBASE_URL}/kobunData/words/${wordObj.id}/examples.json`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(wordObj.examples)
          });
        } catch (e) {}
      }
    }
  }

  // 不正解時の全画面・特大解説ビュー（別解自己学習オプション付き）
  function renderExplanationScreen(w, badgeText, buttonLabel, onUnderstand, extraOpt = null) {
    const parsed = parseWordEntry(w.word);
    const cat = (w.category || "").trim();
    const kanjiHTML = parsed.kanjis.length > 0
      ? `<div class="explain-hero-kanji">${parsed.kanjis.map((k, i) => `${i + 1}.${renderRichText(k)}`).join("　")}</div>`
      : "";

    const userAnsHTML = extraOpt && extraOpt.userAns
      ? `<div class="your-ans-box">あなたの回答：「${escapeHTML(extraOpt.userAns)}」</div>`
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

    const overrideBtnHTML = extraOpt && extraOpt.onOverrideAsCorrect
      ? `<button id="btn-override-correct" class="override-btn">実は同じ意味（正解にして別解として記憶）</button>`
      : "";

    card.innerHTML = `
      ${CLOUD_SVGS}
      <div class="explain-screen">
        <div class="explain-badge">${escapeHTML(badgeText)}</div>
        ${userAnsHTML}
        <div class="explain-hero-wrap">
          <span class="explain-hero-num">第${w.number}番${cat ? ` ・ ${escapeHTML(cat)}` : ""}</span>
          <div class="explain-hero-word kaisho">${renderRichText(parsed.head)}</div>
          ${kanjiHTML}
        </div>
        ${exHTML}
        <button id="btn-understand" class="understand-btn">${escapeHTML(buttonLabel)}</button>
        ${overrideBtnHTML}
      </div>
    `;
    window.scrollTo(0, 0);
    document.getElementById("btn-understand").onclick = onUnderstand;
    if (extraOpt && extraOpt.onOverrideAsCorrect) {
      document.getElementById("btn-override-correct").onclick = extraOpt.onOverrideAsCorrect;
    }
  }

  function unlockApp() {
    card.innerHTML = `${CLOUD_SVGS}<div class="progress">関門突破</div><h2 class="kaisho" style="font-size:24px;">見事なり！起動中...</h2>`;
    window.location.href = TARGET_URL;
  }

  // ==========================================
  // 形式 (a) 単語単位の全例文連続記述クイズ（AI柔軟採点＆自己学習）
  // ==========================================
  function startModeA() {
    const validWords = poolWords.filter(w => {
      if (!w.examples || w.examples.length === 0) return false;
      return w.examples.some(ex => extractBaseCandidates(ex).length > 0);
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
    let fuzzyNotice = "";

    function renderQuestionA() {
      if (queue.length === 0) return unlockApp();

      const currentWord = queue[0];
      const orderedExs = currentWord.examples.filter(ex => extractBaseCandidates(ex).length > 0);
      const currentEx = orderedExs[exIndex];

      const reasonBadge = currentWord._aiReason
        ? `<div class="ai-reason-tag">${escapeHTML(currentWord._aiReason)}</div>`
        : "";
      const fuzzyBanner = fuzzyNotice
        ? `<div class="fuzzy-toast">${escapeHTML(fuzzyNotice)}</div>`
        : "";
      fuzzyNotice = "";

      card.innerHTML = `
        ${CLOUD_SVGS}
        ${fuzzyBanner}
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

      async function checkA() {
        const rawInput = inputEl.value.trim();
        if (!rawInput) return;

        const judge = evaluateAnswerSmart(rawInput, currentEx);

        if (judge.isCorrect) {
          if (judge.isFuzzy) {
            fuzzyNotice = `表記揺れを許容して正解！（入力：${rawInput}）`;
          }
          exIndex++;
          if (exIndex >= orderedExs.length) {
            recordResult(currentWord, true);
            queue.shift();
            completedWordsCount++;
            exIndex = 0;
          }
          renderQuestionA();
        } else {
          const prevSnapshot = await recordResult(currentWord, false);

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

          const failedExIndex = exIndex;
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
            renderQuestionA,
            {
              userAns: rawInput,
              onOverrideAsCorrect: async () => {
                // ペナルティで追加した2語（やり直し分＋追加1語）を取り消し
                queue.pop();
                queue.pop();
                totalGoalWords -= 1;

                // 別解として記憶＆成績を正解扱いに修正
                await learnAliasAndRevertPenalty(currentWord, currentEx, rawInput, prevSnapshot);

                // 次の例文、または次の単語へ進める
                const nextExIdx = failedExIndex + 1;
                if (nextExIdx < orderedExs.length) {
                  queue.unshift(currentWord);
                  exIndex = nextExIdx;
                } else {
                  completedWordsCount++;
                  exIndex = 0;
                }
                fuzzyNotice = `「${rawInput}」を別解として記憶しました！`;
                renderQuestionA();
              }
            }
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
