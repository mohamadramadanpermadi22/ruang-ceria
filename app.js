const questions = {
  math: [
    { prompt: "Berapa hasil dari 2 + 3?", answers: ["4", "5", "6"], correct: "5", hint: "Coba hitung: 2, lalu tambah 3 langkah lagi.", icon: "🍎" },
    { prompt: "Angka mana yang paling besar?", answers: ["7", "4", "9"], correct: "9", hint: "Lihat angka yang nilainya paling banyak.", icon: "🔢" },
    { prompt: "Ada 5 burung. 2 terbang. Berapa yang tersisa?", answers: ["2", "3", "4"], correct: "3", hint: "Kurangi 2 dari 5.", icon: "🐦" },
    { prompt: "Berapa hasil dari 4 + 4?", answers: ["6", "7", "8"], correct: "8", hint: "Mulai dari 4, lalu hitung 4 langkah lagi.", icon: "🧸" },
    { prompt: "Urutan angka setelah 6 adalah ...", answers: ["5", "7", "8"], correct: "7", hint: "Hitung berurutan: 5, 6, lalu ...", icon: "🪁" },
    { prompt: "Berapa hasil dari 9 − 3?", answers: ["5", "6", "7"], correct: "6", hint: "Mundur 3 langkah dari angka 9.", icon: "🍊" },
    { prompt: "Mana yang lebih sedikit?", answers: ["3", "8", "6"], correct: "3", hint: "Pilih angka dengan jumlah paling kecil.", icon: "🐣" },
    { prompt: "Ada 3 kucing dan 2 kucing. Jumlahnya ...", answers: ["4", "5", "6"], correct: "5", hint: "Gabungkan 3 kucing dan 2 kucing.", icon: "🐱" }
  ],
  words: [
    { prompt: "Huruf pertama dari kata BOLA adalah ...", answers: ["B", "O", "A"], correct: "B", hint: "Lihat huruf paling depan pada kata BOLA.", icon: "⚽" },
    { prompt: "Kata yang cocok untuk gambar 🐟 adalah ...", answers: ["Ayam", "Ikan", "Kuda"], correct: "Ikan", hint: "Hewan ini hidup di dalam air.", icon: "🐟" },
    { prompt: "Lengkapi kata BU...U", answers: ["K", "L", "T"], correct: "K", hint: "Benda ini berisi banyak cerita dan dibaca.", icon: "📚" },
    { prompt: "Mana kata yang dimulai dengan huruf M?", answers: ["Sapi", "Meja", "Buku"], correct: "Meja", hint: "Cari kata dengan bunyi awal 'em'.", icon: "🪑" },
    { prompt: "Huruf terakhir dari kata SAPI adalah ...", answers: ["S", "A", "I"], correct: "I", hint: "Baca kata SAPI sampai selesai.", icon: "🐄" },
    { prompt: "Kata 'Ibu' terdiri dari berapa suku kata?", answers: ["1", "2", "3"], correct: "2", hint: "Ucapkan perlahan: I-bu.", icon: "💐" },
    { prompt: "Pilih kata yang berarti lawan dari BESAR.", answers: ["Tinggi", "Kecil", "Panjang"], correct: "Kecil", hint: "Contoh: gajah besar, semut ...", icon: "🐘" },
    { prompt: "Lengkapi: MA...AN (sesuatu yang kita santap)", answers: ["K", "S", "T"], correct: "K", hint: "Kata ini dimulai dengan 'ma' dan kita santap.", icon: "🍚" }
  ]
};

const homeView = document.querySelector("#home-view");
const gameView = document.querySelector("#game-view");
const resultView = document.querySelector("#result-view");
const totalStars = document.querySelector("#total-stars");
const questionText = document.querySelector("#question-text");
const answerGrid = document.querySelector("#answer-grid");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const progressFill = document.querySelector("#progress-fill");
const questionNumber = document.querySelector("#question-number");
const roundStars = document.querySelector("#round-stars");
const modeLabel = document.querySelector("#game-mode-label");
const questionIllustration = document.querySelector("#question-illustration");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");
const resultScore = document.querySelector("#result-score");

let mode = "math";
let roundQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let stars = Number(localStorage.getItem("ruang-ceria-stars") || 0);
totalStars.textContent = stars;

function showView(view) {
  [homeView, gameView, resultView].forEach((section) => { section.hidden = section !== view; });
  if (window.RuangCeriaBridge) {
    const screen = view === homeView ? "home" : view === gameView ? "game" : "result";
    window.RuangCeriaBridge.setCurrentScreen(screen);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame(selectedMode) {
  mode = selectedMode;
  roundQuestions = [...questions[mode]].sort(() => Math.random() - 0.5).slice(0, 5);
  currentIndex = 0;
  score = 0;
  modeLabel.textContent = mode === "math" ? "🔢 Ayo Berhitung" : "📖 Jago Kata";
  roundStars.textContent = score;
  showView(gameView);
  renderQuestion();
}

function renderQuestion() {
  const question = roundQuestions[currentIndex];
  answered = false;
  questionNumber.textContent = `Soal ${currentIndex + 1} dari ${roundQuestions.length}`;
  progressFill.style.width = `${((currentIndex + 1) / roundQuestions.length) * 100}%`;
  questionText.textContent = question.prompt;
  questionIllustration.textContent = question.icon;
  feedback.hidden = true;
  nextButton.hidden = true;
  answerGrid.replaceChildren();

  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(button, answer, question));
    answerGrid.append(button);
  });
}

function selectAnswer(button, answer, question) {
  if (answered) return;
  answered = true;
  const isCorrect = answer === question.correct;
  answerGrid.querySelectorAll("button").forEach((option) => {
    option.disabled = true;
    if (option.textContent === question.correct) option.classList.add("correct");
  });
  if (isCorrect) {
    score += 1;
    roundStars.textContent = score;
    feedback.textContent = "Hebat! Jawabanmu benar! ⭐";
    feedback.className = "feedback good";
  } else {
    button.classList.add("incorrect");
    feedback.textContent = `Belum tepat. ${question.hint}`;
    feedback.className = "feedback try-again";
  }
  feedback.hidden = false;
  nextButton.textContent = currentIndex === roundQuestions.length - 1 ? "Lihat hasil →" : "Lanjut →";
  nextButton.hidden = false;
}

function showResult() {
  stars += score;
  localStorage.setItem("ruang-ceria-stars", String(stars));
  totalStars.textContent = stars;
  resultScore.textContent = score;
  resultTitle.textContent = score === roundQuestions.length ? "Sempurna sekali!" : score >= 3 ? "Hebat sekali!" : "Kamu sudah berusaha!";
  resultMessage.textContent = score === roundQuestions.length
    ? "Semua jawaban benar! Kamu memang jago."
    : score >= 3
      ? "Keren! Terus berlatih dan bintangmu akan makin banyak."
      : "Setiap permainan membuatmu makin pintar. Coba lagi, yuk!";
  showView(resultView);
}

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => startGame(button.dataset.mode));
});
document.querySelectorAll("[data-home]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    showView(homeView);
  });
});
document.querySelector("#back-button").addEventListener("click", () => showView(homeView));
nextButton.addEventListener("click", () => {
  if (currentIndex < roundQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
});
document.querySelector("#play-again").addEventListener("click", () => startGame(mode));
