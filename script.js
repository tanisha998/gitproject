const questions = [
    {
        question: "What is the capital of France?",
        answers: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: 2
    },
    {
        question: "What is 2 + 2?",
        answers: ["3", "4", "5", "6"],
        correct: 1
    },
    {
        question: "Who wrote 'Hamlet'?",
        answers: ["Shakespeare", "Dickens", "Hemingway", "Austen"],
        correct: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;

function displayQuestion() {
    const questionContainer = document.getElementById("question");
    const answersContainer = document.getElementById("answers");
    const nextButton = document.getElementById("next-button");

    // Get current question
    const currentQuestion = questions[currentQuestionIndex];
    
    questionContainer.textContent = currentQuestion.question;

    // Clear previous answers
    answersContainer.innerHTML = '';

    // Display answers as buttons
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("answer-btn");
        button.onclick = () => checkAnswer(index);
        answersContainer.appendChild(button);
    });

    nextButton.style.display = 'none';  // Hide the next button until after answering
}

function checkAnswer(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    
    if (selectedIndex === currentQuestion.correct) {
        score++;
    }

    // Show the score immediately after answering
    document.getElementById("score").textContent = `Your Score: ${score}`;
    document.getElementById("next-button").style.display = 'inline-block';  // Show next button
}

function nextQuestion() {
    // Go to the next question or finish the quiz if it's the last one
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        // End of quiz
        document.getElementById("question-container").innerHTML = `<p>Quiz Completed!</p><p>Your final score: ${score}</p>`;
        document.getElementById("answers").innerHTML = '';
        document.getElementById("next-button").style.display = 'none';
    }
}

window.onload = displayQuestion;