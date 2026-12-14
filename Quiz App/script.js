// Stores the quiz questions array containing question strings, options, and correct index
const questions = [
 {
   question: "What does HTML stand for?",
   options: [
     "Hyper Trainer Marking Language",
     "Hyper Text Markup Language",
     "High Text Machine Language",
     "Hyperlink Text Markup Language"
   ],
   correctIndex: 1
 },
 {
   question: "Which language is used to style web pages?",
   options: ["HTML", "JQuery", "CSS", "XML"],
   correctIndex: 2
 },
 {
   question: "Inside which tag do you put JavaScript code in HTML?",
   options: ["<js>", "<scripting>", "<script>", "<javascript>"],
   correctIndex: 2
 },
 {
   question: "What does CSS stand for?",
   options: [
     "Cascading Style Sheets",
     "Colorful Style Sheets",
     "Computer Style Sheets",
     "Creative Style Sheets"
   ],
   correctIndex: 0
 },
 {
   question: "Which HTML attribute is used to define inline styles?",
   options: ["class", "style", "font", "styles"],
   correctIndex: 1
 }
];


// DOM Element Selections
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const questionNumEl = document.getElementById('questionNum');
const scoreTextEl = document.getElementById('scoreText');
const progressFillEl = document.getElementById('progressFill');
const questionTextEl = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const nextBtn = document.getElementById('nextBtn');
const resultScoreEl = document.getElementById('resultScore');
const resultMsgEl = document.getElementById('resultMsg');
const restartBtn = document.getElementById('restartBtn');


// State tracking variables
let currentQuestionIndex = 0;
let score = 0;
let answered = false;


// Renders question options and progress bar state on screen
function loadQuestion() {
 answered = false;
 nextBtn.classList.add('hidden');


 const q = questions[currentQuestionIndex];


 questionNumEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
 scoreTextEl.textContent = `Score: ${score}`;
 progressFillEl.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
 questionTextEl.textContent = q.question;


 optionsContainer.innerHTML = '';


 q.options.forEach((option, index) => {
   const btn = document.createElement('button');
   btn.className = 'option-btn';
   btn.textContent = option;
   btn.addEventListener('click', () => selectAnswer(index));
   optionsContainer.appendChild(btn);
 });
}


// Handles option selection, updates score, and highlights correct or incorrect buttons
function selectAnswer(selectedIndex) {
 if (answered) return;
 answered = true;


 const q = questions[currentQuestionIndex];
 const buttons = optionsContainer.querySelectorAll('.option-btn');


 buttons.forEach((btn, index) => {
   btn.disabled = true;
   if (index === q.correctIndex) {
     btn.classList.add('correct');
   }
 });


 if (selectedIndex === q.correctIndex) {
   score++;
   scoreTextEl.textContent = `Score: ${score}`;
 } else {
   buttons[selectedIndex].classList.add('wrong');
 }


 nextBtn.classList.remove('hidden');
}


// Shows final quiz summary and message based on the total score
function showResults() {
 quizScreen.classList.add('hidden');
 resultScreen.classList.remove('hidden');


 resultScoreEl.textContent = `${score} / ${questions.length}`;


 if (score === questions.length) {
   resultMsgEl.textContent = "Perfect score! Outstanding work!";
 } else if (score >= 3) {
   resultMsgEl.textContent = "Good job! You passed the quiz.";
 } else {
   resultMsgEl.textContent = "Keep practicing and try again!";
 }
}


// Progresses to the next question or completes the quiz
nextBtn.addEventListener('click', () => {
 currentQuestionIndex++;
 if (currentQuestionIndex < questions.length) {
   loadQuestion();
 } else {
   showResults();
 }
});


// Restarts quiz session from the beginning
restartBtn.addEventListener('click', () => {
 currentQuestionIndex = 0;
 score = 0;
 resultScreen.classList.add('hidden');
 quizScreen.classList.remove('hidden');
 loadQuestion();
});


// Initial startup call
loadQuestion();




