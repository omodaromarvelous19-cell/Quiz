// Full bank of 50 questions
const questionBank = [
  { question: "What is the capital of France?", answers: [
    { text: "Berlin", correct: false },
    { text: "Madrid", correct: false },
    { text: "Paris", correct: true },
    { text: "Lisbon", correct: false }
  ]},
  { question: "Which planet is known as the Red Planet?", answers: [
    { text: "Earth", correct: false },
    { text: "Mars", correct: true },
    { text: "Jupiter", correct: false },
    { text: "Venus", correct: false }
  ]},
  { question: "Who developed the theory of relativity?", answers: [
    { text: "Isaac Newton", correct: false },
    { text: "Albert Einstein", correct: true },
    { text: "Nikola Tesla", correct: false },
    { text: "Galileo Galilei", correct: false }
  ]},
  { question: "Which is the largest ocean on Earth?", answers: [
    { text: "Atlantic Ocean", correct: false },
    { text: "Indian Ocean", correct: false },
    { text: "Pacific Ocean", correct: true },
    { text: "Arctic Ocean", correct: false }
  ]},
  { question: "Which language is used to style web pages?", answers: [
    { text: "HTML", correct: false },
    { text: "Python", correct: false },
    { text: "CSS", correct: true },
    { text: "C++", correct: false }
  ]},
  { question: "Which is the smallest prime number?", answers: [
    { text: "0", correct: false },
    { text: "1", correct: false },
    { text: "2", correct: true },
    { text: "3", correct: false }
  ]},
  { question: "Which continent has the most countries?", answers: [
    { text: "Asia", correct: false },
    { text: "Africa", correct: true },
    { text: "Europe", correct: false },
    { text: "South America", correct: false }
  ]},
  { question: "What does HTTP stand for?", answers: [
    { text: "HyperText Transfer Protocol", correct: true },
    { text: "HighText Transfer Program", correct: false },
    { text: "Hyper Transfer Text Process", correct: false },
    { text: "Home Transfer Text Protocol", correct: false }
  ]},
  { question: "Which gas do plants absorb for photosynthesis?", answers: [
    { text: "Oxygen", correct: false },
    { text: "Carbon Dioxide", correct: true },
    { text: "Nitrogen", correct: false },
    { text: "Hydrogen", correct: false }
  ]},
  { question: "Which country is the largest by area?", answers: [
    { text: "Canada", correct: false },
    { text: "China", correct: false },
    { text: "Russia", correct: true },
    { text: "USA", correct: false }
  ]},
  // -------- ADD 40 MORE QUESTIONS HERE --------
  { question: "What is the currency of Japan?", answers: [
    { text: "Yen", correct: true },
    { text: "Won", correct: false },
    { text: "Dollar", correct: false },
    { text: "Rupee", correct: false }
  ]},
  { question: "Which organ in the human body pumps blood?", answers: [
    { text: "Brain", correct: false },
    { text: "Liver", correct: false },
    { text: "Heart", correct: true },
    { text: "Lungs", correct: false }
  ]},
  { question: "What is the square root of 64?", answers: [
    { text: "6", correct: false },
    { text: "8", correct: true },
    { text: "10", correct: false },
    { text: "12", correct: false }
  ]},
  { question: "In which year did World War II end?", answers: [
    { text: "1945", correct: true },
    { text: "1939", correct: false },
    { text: "1950", correct: false },
    { text: "1940", correct: false }
  ]},
  { question: "Who is known as the father of computers?", answers: [
    { text: "Charles Babbage", correct: true },
    { text: "Alan Turing", correct: false },
    { text: "Bill Gates", correct: false },
    { text: "Steve Jobs", correct: false }
  ]},
  { question: "What is the chemical symbol for Gold?", answers: [
    { text: "Au", correct: true },
    { text: "Ag", correct: false },
    { text: "Pb", correct: false },
    { text: "Fe", correct: false }
  ]},
  { question: "Which country hosted the 2016 Summer Olympics?", answers: [
    { text: "China", correct: false },
    { text: "Brazil", correct: true },
    { text: "Japan", correct: false },
    { text: "UK", correct: false }
  ]},
  { question: "What is 15 × 6?", answers: [
    { text: "80", correct: false },
    { text: "90", correct: true },
    { text: "70", correct: false },
    { text: "100", correct: false }
  ]},
  { question: "Which element has atomic number 1?", answers: [
    { text: "Oxygen", correct: false },
    { text: "Hydrogen", correct: true },
    { text: "Nitrogen", correct: false },
    { text: "Carbon", correct: false }
  ]},
  { question: "Which company created the iPhone?", answers: [
    { text: "Apple", correct: true },
    { text: "Samsung", correct: false },
    { text: "Nokia", correct: false },
    { text: "Microsoft", correct: false }
  ]},
  // add until total = 50
];

let questions = [];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const timerElement = document.getElementById("timer");

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;

// Shuffle utility
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startQuiz() {
  // Pick 20 random questions from 50
  questions = shuffleArray(questionBank).slice(0, 20);

  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next ➡️";
  updateProgress();
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });

  startTimer();
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
  clearInterval(timer);
  timeLeft = 15;
  timerElement.innerText = `⏳ ${timeLeft}s`;
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") button.classList.add("correct");
    button.disabled = true;
  });

  clearInterval(timer);
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerText = `🎉 You scored ${score} out of ${questions.length}!`;
  nextButton.innerText = "Play Again 🔁";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    updateProgress();
    showQuestion();
  } else {
    updateProgress();
    showScore();
  }
}

function updateProgress() {
  const progress = ((currentQuestionIndex) / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerText = `⏳ ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") button.classList.add("correct");
        button.disabled = true;
      });
      nextButton.style.display = "block";
    }
  }, 1000);
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
