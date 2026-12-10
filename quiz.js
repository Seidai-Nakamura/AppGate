const TOTAL_STAGES = 5; // 連続正解が必要な問題数
let currentStage = 1;
let currentAnswer = "";
let locked = false;

function generateQuiz() {
  const a = Math.floor(Math.random() * 19) + 11; // 11〜29
  const b = Math.floor(Math.random() * 12) + 6;  // 6〜17
  currentAnswer = String(a * b);
  document.getElementById("progress").textContent = `STAGE ${currentStage} / ${TOTAL_STAGES}`;
  document.getElementById("question").textContent = `${a} × ${b} = ?`;
  document.getElementById("answer").value = "";
  document.getElementById("answer").focus();
}

function submitAnswer() {
  if (locked) return;
  const userVal = document.getElementById("answer").value.trim();
  const statusEl = document.getElementById("status");

  if (userVal === currentAnswer) {
    statusEl.textContent = "";
    if (currentStage >= TOTAL_STAGES) {
      document.getElementById("question").textContent = "認証クリア！";
      window.location.href = TARGET_URL;
    } else {
      currentStage++;
      generateQuiz();
    }
  } else {
    currentStage = 1;
    locked = true;
    document.getElementById("submitBtn").disabled = true;
    let wait = 5;
    statusEl.textContent = `不正解！最初からやり直し（${wait}秒待機）`;
    const timer = setInterval(() => {
      wait--;
      if (wait <= 0) {
        clearInterval(timer);
        locked = false;
        document.getElementById("submitBtn").disabled = false;
        statusEl.textContent = "";
        generateQuiz();
      } else {
        statusEl.textContent = `不正解！最初からやり直し（${wait}秒待機）`;
      }
    }, 1000);
  }
}

document.getElementById("answer").addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitAnswer();
});

generateQuiz();
