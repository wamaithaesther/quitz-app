const quizData = [
    {
        question: "what does HTML stand for?",
        answers: ["Hyper Text Markup Languange", "Home TOOL Markup Language", "Hperlinks and Text Markup Language"],
        correct: 0
    },
    {
        question: "which language is used for styling web pages?",
        answers: ["HTML", "JQuary", "CSS"],
        correct: 2
    },
    {
        question: "which is not a javascript framework?",
        answers: ["react", "vue", "python"],
        correct: 2
    },
    {
        question: "which symbol is used for comments in javascript?",
        answers: ["//", "<!-- --", "#"],
        correct: 0
    }
];
let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultElement = document.getElementById("results");
const scoreElement =  document.getElementById("score");
function loadQuestion(){
    answersElement.innerHTML = "";
    let currentQuestion = quizData[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    currentQuestion.answers.forEach((answer, index) =>{
        let button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("answer-btn");
        button.onclick = () => selectAnswer(index);
        answersElement.appendChild(button)
    });
}
function selectAnswer(selectedIndex) {
    let currentQuestion = quizData[currentQuestionIndex];
    if (selectedIndex === currentQuestion.correct){
        score++;
    }
    Array.from(answersElement.children).forEach((btn, index) =>{
      btn.disabled = true;
      if(index === currentQuestion.correct){
        btn.style.background = "green";
      } else if (index === selectedIndex){
        btn.style.background = "red";
      }
    });
}
function nextQuestion(){
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length){
        loadQuestion();
    } else {
        showResult();
    }
}
function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    resultElement.classList.remove("hidden");
    scoreElement.textContent = `${score} / ${quizData.length}`;
}
function restartQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    resultElement.classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    loadQuestion();
}
loadQuestion();
