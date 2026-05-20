const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },

  {
    question: "Which language is used for styling web pages?",
    options: [
      "Python",
      "HTML",
      "CSS",
      "Java"
    ],
    answer: "CSS"
  },

  {
    question: "Which language is used for website functionality?",
    options: [
      "JavaScript",
      "C++",
      "Python",
      "SQL"
    ],
    answer: "JavaScript"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");
const scoreEl = document.getElementById("score");
const quizBox = document.getElementById("quiz");

function loadQuestion() {
  resetState();

  const current = questions[currentQuestion];
  questionEl.innerText = current.question;

  optionBtns.forEach((btn, index) => {
    btn.innerText = current.options[index];
  });
}

function resetState() {
  nextBtn.style.display = "none";

  optionBtns.forEach(btn => {
    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
  });
}

function checkAnswer(button) {
  const selected = button.innerText;
  const correctAnswer = questions[currentQuestion].answer;

  optionBtns.forEach(btn => {
    btn.disabled = true;

    if (btn.innerText === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (selected === correctAnswer) {
    score++;
  } else {
    button.classList.add("wrong");
  }

  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizBox.classList.add("hide");
  resultBox.classList.remove("hide");
  scoreEl.innerText = score + " / " + questions.length;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  resultBox.classList.add("hide");
  quizBox.classList.remove("hide");

  loadQuestion();
}

loadQuestion();