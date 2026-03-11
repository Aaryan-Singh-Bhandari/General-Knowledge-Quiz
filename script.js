const quizData = [
  {question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: "Paris"},
  {question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars"},
  {question: "Who wrote 'Hamlet'?", options: ["Charles Dickens", "William Shakespeare", "Leo Tolstoy", "Mark Twain"], answer: "William Shakespeare"},
  {question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: "Pacific"},
  {question: "Which gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide"},
  {question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"], answer: "Leonardo da Vinci"},
  {question: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], answer: "2"},
  {question: "Which country invented pizza?", options: ["France", "Italy", "USA", "Greece"], answer: "Italy"},
  {question: "What is H2O commonly known as?", options: ["Salt", "Water", "Hydrogen", "Oxygen"], answer: "Water"},
  {question: "Which continent is the Sahara Desert located?", options: ["Asia", "Africa", "Australia", "South America"], answer: "Africa"}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const quizContainer = document.getElementById("quiz");
  quizContainer.innerHTML = "";
  const q = quizData[currentQuestion];
  const questionDiv = document.createElement("div");
  questionDiv.classList.add("question");
  questionDiv.innerHTML = `<p>${currentQuestion + 1}. ${q.question}</p>`;
  
  const optionsDiv = document.createElement("div");
  optionsDiv.classList.add("options");
  
  q.options.forEach(option => {
    optionsDiv.innerHTML += `
      <label>
        <input type="radio" name="question${currentQuestion}" value="${option}">
        ${option}
      </label>
    `;
  });
  
  questionDiv.appendChild(optionsDiv);
  quizContainer.appendChild(questionDiv);
}

function nextQuestion() {
  const selectedOption = document.querySelector(`input[name="question${currentQuestion}"]:checked`);
  if (!selectedOption) {
    alert("Please select an answer before proceeding!");
    return;
  }

  if (selectedOption.value === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz").innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("result").innerHTML = 
      `🎉 Quiz Completed! Your score is ${score} out of ${quizData.length}.`;
  }
}

window.onload = loadQuestion;
