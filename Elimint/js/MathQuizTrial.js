
/* ELIMINT - QUIZ JAVASCRIPT */

import {
    getCurrentUser,
    signInWithGoogle,
    signOutUser,
    saveQuizScore,
    getUsername,
    saveUsername
} from "./MathQuizTrialFirebase.js";

/* 1. QUIZ QUESTIONS */

const topics = [
    {
        id: "addition",
        name: "Addition",
        icon: "➕",
        description: "Practice adding numbers together.",
        questions: [
            { q: "What is 3 + 4?", options: ["5", "6", "7", "8"], answer: 2, explanation: "3 + 4 = 7." },
            { q: "What is 5 + 2?", options: ["6", "7", "8", "9"], answer: 1, explanation: "5 + 2 = 7." },
            { q: "What is 10 + 5?", options: ["12", "13", "15", "16"], answer: 2, explanation: "10 + 5 = 15." },
            { q: "What is 8 + 6?", options: ["12", "13", "14", "15"], answer: 2, explanation: "8 + 6 = 14." },
            { q: "What is 20 + 10?", options: ["20", "25", "30", "35"], answer: 2, explanation: "20 + 10 = 30." },
            { q: "What is 12 + 3?", options: ["13", "14", "15", "16"], answer: 2, explanation: "12 + 3 = 15." },
            { q: "What is 25 + 5?", options: ["25", "30", "35", "40"], answer: 1, explanation: "25 + 5 = 30." }
        ]
    },
    {
        id: "subtraction",
        name: "Subtraction",
        icon: "➖",
        description: "Learn to subtract numbers.",
        questions: [
            { q: "What is 8 - 3?", options: ["4", "5", "6", "7"], answer: 1, explanation: "8 - 3 = 5." },
            { q: "What is 10 - 5?", options: ["3", "4", "5", "6"], answer: 2, explanation: "10 - 5 = 5." },
            { q: "What is 15 - 5?", options: ["8", "9", "10", "11"], answer: 2, explanation: "15 - 5 = 10." },
            { q: "What is 12 - 4?", options: ["6", "7", "8", "9"], answer: 2, explanation: "12 - 4 = 8." },
            { q: "What is 20 - 10?", options: ["5", "10", "15", "20"], answer: 1, explanation: "20 - 10 = 10." },
            { q: "What is 18 - 8?", options: ["8", "9", "10", "11"], answer: 2, explanation: "18 - 8 = 10." },
            { q: "What is 30 - 5?", options: ["20", "25", "30", "35"], answer: 1, explanation: "30 - 5 = 25." }
        ]
    },
    {
        id: "multiplication",
        name: "Multiplication",
        icon: "✖️",
        description: "Practice multiplication facts.",
        questions: [
            { q: "What is 2 x 3?", options: ["4", "5", "6", "8"], answer: 2, explanation: "2 groups of 3 make 6." },
            { q: "What is 2 x 5?", options: ["7", "8", "10", "12"], answer: 2, explanation: "2 groups of 5 make 10." },
            { q: "What is 3 x 3?", options: ["6", "9", "12", "15"], answer: 1, explanation: "3 groups of 3 make 9." },
            { q: "What is 4 x 2?", options: ["6", "8", "10", "12"], answer: 1, explanation: "4 groups of 2 make 8." },
            { q: "What is 5 x 5?", options: ["15", "20", "25", "30"], answer: 2, explanation: "5 groups of 5 make 25." },
            { q: "What is 10 x 2?", options: ["10", "15", "20", "25"], answer: 2, explanation: "10 groups of 2 make 20." },
            { q: "What is 3 x 4?", options: ["9", "10", "12", "14"], answer: 2, explanation: "3 groups of 4 make 12." }
        ]
    },
    {
        id: "division",
        name: "Division",
        icon: "➗",
        description: "Learn how to divide numbers.",
        questions: [
            { q: "What is 6 ÷ 2?", options: ["2", "3", "4", "5"], answer: 1, explanation: "6 shared into 2 equal groups gives 3 in each group." },
            { q: "What is 10 ÷ 2?", options: ["3", "4", "5", "6"], answer: 2, explanation: "10 ÷ 2 = 5." },
            { q: "What is 12 ÷ 3?", options: ["3", "4", "5", "6"], answer: 1, explanation: "12 ÷ 3 = 4." },
            { q: "What is 8 ÷ 4?", options: ["1", "2", "3", "4"], answer: 1, explanation: "8 ÷ 4 = 2." },
            { q: "What is 15 ÷ 5?", options: ["2", "3", "4", "5"], answer: 1, explanation: "15 ÷ 5 = 3." },
            { q: "What is 20 ÷ 4?", options: ["3", "4", "5", "6"], answer: 2, explanation: "20 ÷ 4 = 5." },
            { q: "What is 18 ÷ 3?", options: ["4", "5", "6", "7"], answer: 2, explanation: "18 ÷ 3 = 6." }
        ]
    },
    {
        id: "fractions",
        name: "Fractions",
        icon: "🍕",
        description: "Understand parts of a whole.",
        questions: [
            { q: "If a pizza is cut into 2 equal pieces, what is one piece called?", options: ["One half", "One third", "One fourth", "One whole"], answer: 0, explanation: "One of 2 equal pieces is one half." },
            { q: "Which fraction means one fourth?", options: ["1/2", "1/3", "1/4", "2/4"], answer: 2, explanation: "1/4 means one out of four equal parts." },
            { q: "Which is bigger?", options: ["1/2", "1/4", "They are equal", "None"], answer: 0, explanation: "One half is bigger than one fourth." },
            { q: "How many halves make one whole?", options: ["1", "2", "3", "4"], answer: 1, explanation: "Two halves make one whole." },
            { q: "A cake has 4 equal pieces. You eat 1. What fraction did you eat?", options: ["1/2", "1/3", "1/4", "4/4"], answer: 2, explanation: "You ate 1 out of 4 pieces, or 1/4." },
            { q: "Which fraction means one out of three equal parts?", options: ["1/2", "1/3", "1/4", "2/3"], answer: 1, explanation: "1/3 means one out of three equal parts." },
            { q: "What fraction is the same as 2/4?", options: ["1/2", "1/3", "1/4", "3/4"], answer: 0, explanation: "2/4 is the same as 1/2." }
        ]
    },
    {
        id: "decimals",
        name: "Decimals",
        icon: "🔢",
        description: "Practice working with decimal numbers.",
        questions: [
            { q: "Which number is one half?", options: ["0.2", "0.5", "0.8", "1.0"], answer: 1, explanation: "0.5 is another way to write one half." },
            { q: "What is 0.2 + 0.3?", options: ["0.3", "0.4", "0.5", "0.6"], answer: 2, explanation: "0.2 + 0.3 = 0.5." },
            { q: "Which number is bigger?", options: ["0.7", "0.3", "0.2", "0.1"], answer: 0, explanation: "0.7 is bigger than all the other numbers." },
            { q: "What is 0.5 + 0.5?", options: ["0.5", "0.8", "1.0", "1.5"], answer: 2, explanation: "0.5 + 0.5 = 1.0." },
            { q: "Which number means three tenths?", options: ["0.1", "0.2", "0.3", "0.4"], answer: 2, explanation: "0.3 means three tenths." },
            { q: "What is 1.0 - 0.5?", options: ["0.2", "0.3", "0.5", "1.5"], answer: 2, explanation: "1.0 - 0.5 = 0.5." },
            { q: "Which number is the smallest?", options: ["0.9", "0.6", "0.2", "0.8"], answer: 2, explanation: "0.2 is the smallest number." }
        ]
    },
    {
        id: "geometry",
        name: "Geometry",
        icon: "📐",
        description: "Explore shapes, area, and perimeter.",
        questions: [
            { q: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: 1, explanation: "A triangle has 3 sides." },
            { q: "How many sides does a square have?", options: ["3", "4", "5", "6"], answer: 1, explanation: "A square has 4 equal sides." },
            { q: "Which shape is round?", options: ["Square", "Triangle", "Circle", "Rectangle"], answer: 2, explanation: "A circle is round and has no corners." },
            { q: "How many sides does a rectangle have?", options: ["2", "3", "4", "5"], answer: 2, explanation: "A rectangle has 4 sides." },
            { q: "Which shape has 3 corners?", options: ["Circle", "Triangle", "Square", "Rectangle"], answer: 1, explanation: "A triangle has 3 corners." },
            { q: "How many corners does a square have?", options: ["2", "3", "4", "5"], answer: 2, explanation: "A square has 4 corners." },
            { q: "Which shape looks like a ball?", options: ["Cube", "Sphere", "Square", "Triangle"], answer: 1, explanation: "A sphere is shaped like a ball." }
        ]
    },
    {
        id: "word",
        name: "Word Problems",
        icon: "📖",
        description: "Use math to solve everyday problems.",
        questions: [
            { q: "Tom has 3 apples. He gets 2 more. How many apples does he have?", options: ["4", "5", "6", "7"], answer: 1, explanation: "3 + 2 = 5 apples." },
            { q: "Sara has 8 cookies. She eats 3. How many are left?", options: ["4", "5", "6", "7"], answer: 1, explanation: "8 - 3 = 5 cookies." },
            { q: "There are 3 bags with 2 toys in each. How many toys are there?", options: ["4", "5", "6", "8"], answer: 2, explanation: "3 × 2 = 6 toys." },
            { q: "You have 10 stickers and share them equally with 2 friends. How many does each person get?", options: ["3", "4", "5", "6"], answer: 2, explanation: "10 ÷ 2 = 5 stickers each." },
            { q: "A bird has 2 legs. How many legs do 3 birds have?", options: ["4", "5", "6", "8"], answer: 2, explanation: "3 × 2 = 6 legs." },
            { q: "Lily has 5 dollars. Her mom gives her 5 more. How much does she have?", options: ["5 dollars", "10 dollars", "15 dollars", "20 dollars"], answer: 1, explanation: "5 + 5 = 10 dollars." },
            { q: "There are 12 crayons. Four children share them equally. How many crayons does each child get?", options: ["2", "3", "4", "5"], answer: 1, explanation: "12 ÷ 4 = 3 crayons each." }
        ]
    },
    {
        id: "place",
        name: "Place Value",
        icon: "🏠",
        description: "Learn ones, tens, hundreds, and thousands.",
        questions: [
            { q: "What is the value of the 2 in 25?", options: ["2", "5", "20", "25"], answer: 2, explanation: "The 2 is in the tens place, so its value is 20." },
            { q: "How many ones are in 5?", options: ["1", "2", "5", "10"], answer: 2, explanation: "The number 5 has 5 ones." },
            { q: "What number is 10 + 5?", options: ["12", "15", "20", "25"], answer: 1, explanation: "10 + 5 = 15." },
            { q: "What is the value of the 3 in 34?", options: ["3", "4", "30", "34"], answer: 2, explanation: "The 3 is in the tens place, so its value is 30." },
            { q: "Which number is bigger?", options: ["25", "52", "15", "35"], answer: 1, explanation: "52 is the biggest number." },
            { q: "How many tens are in 40?", options: ["2", "3", "4", "5"], answer: 2, explanation: "40 has 4 groups of ten." },
            { q: "What number is 100 + 20 + 3?", options: ["123", "132", "213", "321"], answer: 0, explanation: "100 + 20 + 3 = 123." }
        ]
    },
    {
        id: "mixed",
        name: "Mixed Math",
        icon: "🧠",
        description: "Practice different math skills together.",
        questions: [
            { q: "What is 4 + 5?", options: ["7", "8", "9", "10"], answer: 2, explanation: "4 + 5 = 9." },
            { q: "What is 10 - 3?", options: ["5", "6", "7", "8"], answer: 2, explanation: "10 - 3 = 7." },
            { q: "What is 2 x 4?", options: ["6", "8", "10", "12"], answer: 1, explanation: "2 × 4 = 8." },
            { q: "What is 12 ÷ 3?", options: ["2", "3", "4", "5"], answer: 2, explanation: "12 ÷ 3 = 4." },
            { q: "Which fraction means one half?", options: ["1/2", "1/3", "1/4", "2/3"], answer: 0, explanation: "1/2 means one out of two equal parts." },
            { q: "How many sides does a square have?", options: ["3", "4", "5", "6"], answer: 1, explanation: "A square has 4 sides." },
            { q: "What is 20 + 10?", options: ["20", "25", "30", "40"], answer: 2, explanation: "20 + 10 = 30." }
        ]
    }
];

/* 2. ELEMENT REFERENCES */

const elements = {
    userStatus: document.getElementById("user-status"),
    signIn: document.getElementById("google-signin"),
    signOut: document.getElementById("google-signout"),

    usernameArea: document.getElementById("username-area"),
    customUsername: document.getElementById("custom-username"),
    saveUsername: document.getElementById("save-username"),

    startMaster: document.getElementById("start-master"),
    masterIntro: document.getElementById("master-quiz-intro"),
    topicGrid: document.getElementById("topic-grid"),

    quizArea: document.getElementById("quiz-area"),
    backToTopics: document.getElementById("back-to-topics"),
    quizKind: document.getElementById("quiz-kind"),
    quizTitle: document.getElementById("quiz-title"),
    timer: document.getElementById("timer"),
    questionCount: document.getElementById("question-count"),
    progressPercent: document.getElementById("progress-percent"),
    progressFill: document.getElementById("progress-fill"),
    questionContainer: document.getElementById("question-container"),

    previous: document.getElementById("previous-question"),
    next: document.getElementById("next-question"),
    submit: document.getElementById("submit-quiz"),

    resultsArea: document.getElementById("results-area"),
    retry: document.getElementById("retry-quiz"),
    chooseAnother: document.getElementById("choose-another"),
    recommendations: document.getElementById("recommendations"),
    answerReview: document.getElementById("answer-review"),
    tutorialRecommendations: document.getElementById("tutorial-recommendations"),
    saveStatus: document.getElementById("save-status"),

    toast: document.getElementById("toast")
};

/* 3. QUIZ STATE */

let currentQuestions = [];
let currentAnswers = [];
let currentIndex = 0;
let currentQuizId = "";
let currentQuizTitle = "";
let timeRemaining = 120;
let timerInterval = null;
let currentUser = null;
let quizFinished = false;

/* 4. HELPER FUNCTIONS */

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function showToast(message) {
    if (!elements.toast) return;

    elements.toast.textContent = message;
    elements.toast.classList.remove("hidden");

    setTimeout(() => {
        elements.toast.classList.add("hidden");
    }, 3000);
}

function showSection(sectionToShow) {
    // Hide the quiz and results screens.
    elements.quizArea?.classList.add("hidden");
    elements.resultsArea?.classList.add("hidden");

    // Hide both introduction screens.
    elements.topicGrid?.closest("#quizzes")?.classList.add("hidden");
    elements.masterIntro?.classList.add("hidden");

    if (sectionToShow === "quiz") {
        elements.quizArea?.classList.remove("hidden");
    }

    if (sectionToShow === "results") {
        elements.resultsArea?.classList.remove("hidden");
    }

    if (sectionToShow === "topics") {
        if (elements.topicGrid) {
            elements.topicGrid.closest("#quizzes")?.classList.remove("hidden");
        }

        if (elements.masterIntro) {
            elements.masterIntro.classList.remove("hidden");
        }
    }
}

/* 5. CREATE TOPIC CARDS */

function createTopicCards() {
    if (!elements.topicGrid) return;

    elements.topicGrid.innerHTML = "";

    topics.forEach(topic => {
        const card = document.createElement("article");
        card.className = "quiz-card";

        card.innerHTML = `
            <div class="quiz-icon">${topic.icon}</div>
            <h3>${topic.name}</h3>
            <p>${topic.description}</p>
            <p><strong>7 Questions</strong></p>
            <button class="btn btn-primary start-topic"
                    data-topic="${topic.id}">
                Start Quiz
            </button>
        `;

        elements.topicGrid.appendChild(card);
    });

    document.querySelectorAll(".start-topic").forEach(button => {
        button.addEventListener("click", () => {
            startTopicQuiz(button.dataset.topic);
        });
    });
}

/* 6. START A QUIZ */

function startTopicQuiz(topicId) {
    const topic = topics.find(item => item.id === topicId);

    if (!topic) return;

    currentQuizId = topic.id;
    currentQuizTitle = topic.name;
    currentQuestions = [...topic.questions];

    beginQuiz();
}

function startMasterQuiz() {
    currentQuizId = "master";
    currentQuizTitle = "Master Quiz";

    const allQuestions = topics.flatMap(topic =>
        topic.questions.map(question => ({
            ...question,
            topicName: topic.name,
            topicId: topic.id
        }))
    );

    currentQuestions = shuffleArray(allQuestions).slice(0, 10);

    beginQuiz();
}

function beginQuiz() {
    currentAnswers = new Array(currentQuestions.length).fill(null);
    currentIndex = 0;
    timeRemaining = 120;
    quizFinished = false;

    if (elements.quizTitle) {
        elements.quizTitle.textContent = currentQuizTitle;
    }

    if (elements.quizKind) {
        elements.quizKind.textContent =
            currentQuizId === "master"
                ? "Mixed Topic Quiz"
                : "Topic Practice";
    }

    showSection("quiz");
    renderQuestion();
    updateTimerDisplay();
    startTimer();

    const quizPageSection = elements.topicGrid
        ? document.getElementById("quizzes")
        : elements.masterIntro;

    quizPageSection?.scrollIntoView({
        behavior: "smooth"
    });
}

/* 7. DISPLAY QUESTIONS */

function renderQuestion() {
    const question = currentQuestions[currentIndex];

    if (!question || !elements.questionContainer) return;

    const selectedAnswer = currentAnswers[currentIndex];
    const hasAnswered = selectedAnswer !== null && selectedAnswer !== undefined;
    const isCorrect = hasAnswered && selectedAnswer === question.answer;
    const totalQuestions = currentQuestions.length;
    const progress = ((currentIndex + 1) / totalQuestions) * 100;

    elements.questionCount.textContent =
        `Question ${currentIndex + 1} of ${totalQuestions}`;

    elements.progressPercent.textContent =
        `${Math.round(progress)}%`;

    elements.progressFill.style.width = `${progress}%`;

    elements.questionContainer.innerHTML = `
        <div class="question-number">
            ${question.topicName ? question.topicName + " • " : ""}
            Question ${currentIndex + 1}
        </div>

        <h3 class="question-text">${question.q}</h3>

        <div class="answer-options">
            ${question.options.map((option, index) => `
                <button
                    class="answer-option ${selectedAnswer === index ? "selected" : ""}"
                    data-answer="${index}"
                    ${quizFinished ? "disabled" : ""}
                >
                    ${String.fromCharCode(65 + index)}.
                    ${option}
                </button>
            `).join("")}
        </div>

        <div id="question-feedback" class="quiz-feedback ${hasAnswered ? (isCorrect ? "correct-feedback" : "incorrect-feedback") : "hidden"}">
            ${hasAnswered
                ? (isCorrect
                    ? "Correct! Great job!"
                    : "Not quite! The correct answer is " + question.options[question.answer] + ".")
                : ""}
        </div>
    `;

    document.querySelectorAll(".answer-option").forEach(button => {
        button.addEventListener("click", () => {
            selectAnswer(Number(button.dataset.answer));
        });
    });

    elements.previous.disabled = currentIndex === 0;
    elements.next.disabled = currentIndex === totalQuestions - 1;

    elements.previous.classList.toggle("hidden", currentIndex === 0);
    elements.next.classList.toggle(
        "hidden",
        currentIndex === totalQuestions - 1
    );
}

function selectAnswer(answerIndex) {
    if (quizFinished) return;

    currentAnswers[currentIndex] = answerIndex;

    const question = currentQuestions[currentIndex];

    document.querySelectorAll(".answer-option").forEach(button => {
        const buttonAnswer = Number(button.dataset.answer);

        button.classList.remove("selected", "correct", "incorrect");

        if (buttonAnswer === question.answer) {
            button.classList.add("correct");
        }

        if (buttonAnswer === answerIndex) {
            button.classList.add("selected");

            if (answerIndex !== question.answer) {
                button.classList.add("incorrect");
            }
        }
    });

    const feedback = document.getElementById("question-feedback");

    if (feedback) {
        feedback.textContent =
            answerIndex === question.answer
                ? "Correct! Great job!"
                : "Not quite! The correct answer is " +
                  question.options[question.answer] + ".";

        feedback.classList.remove("hidden");
        feedback.classList.toggle(
            "correct-feedback",
            answerIndex === question.answer
        );
        feedback.classList.toggle(
            "incorrect-feedback",
            answerIndex !== question.answer
        );
    }
}

/* 8. QUESTION NAVIGATION */

function goToPreviousQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
}

function goToNextQuestion() {
    if (currentIndex < currentQuestions.length - 1) {
        currentIndex++;
        renderQuestion();
    }
}

/* 9. TIMER */

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeRemaining--;

        updateTimerDisplay();

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            showToast("Time is up! Your quiz is being submitted.");
            finishQuiz(true);
        }
    }, 1000);
}

function updateTimerDisplay() {
    if (!elements.timer) return;

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    elements.timer.textContent =
        `${minutes}:${String(seconds).padStart(2, "0")}`;

    elements.timer.classList.toggle(
        "warning",
        timeRemaining <= 30
    );
}

/* 10. SUBMIT AND SCORE QUIZ */

function finishQuiz(timeExpired = false) {
    if (quizFinished) return;

    quizFinished = true;
    clearInterval(timerInterval);

    const total = currentQuestions.length;
    const correct = currentQuestions.filter((question, index) =>
        currentAnswers[index] === question.answer
    ).length;

    const percentage = Math.round((correct / total) * 100);

    displayResults(correct, total, percentage, timeExpired);

    showSection("results");

    saveResult(correct, total, percentage);
}


function displayResults(correct, total, percentage, timeExpired) {
    const scoreElement = document.getElementById("score-number");
    const heading = document.getElementById("result-title");
    const message = document.getElementById("result-message");
    const emoji = document.getElementById("result-emoji");

    if (heading) {
        heading.textContent =
            percentage >= 70 ? "Great Job!" : "Keep Practicing!";
    }

    if (message) {
        message.textContent = timeExpired
            ? "Your time ran out. Here are your results."
            : "You completed your quiz!";
    }

    if (scoreElement) {
        scoreElement.textContent = `${correct}/${total}`;
    }

    if (emoji) {
        emoji.textContent =
            percentage === 100 ? "🏆" :
            percentage >= 70 ? "🎉" : "💪";
    }

    if (elements.recommendations) {
        elements.recommendations.innerHTML = createRecommendations(percentage);
    }

    if (elements.answerReview) {
        elements.answerReview.innerHTML = createAnswerReview();
    }
}


/* 11. RECOMMENDATIONS */

function createRecommendations(percentage) {
    let message = "";

    if (percentage === 100) {
        message = "Perfect score! You answered every question correctly. Keep up the great work!";
    } else if (percentage >= 70) {
        message = "Good work! Review the topics you missed to keep improving.";
    } else {
        message = "Keep practicing! These quizzes can help you get better at the topics you missed.";
    }

    let missedTopics = [];

    currentQuestions.forEach((question, index) => {
        if (currentAnswers[index] !== question.answer) {
            const topicId = question.topicId || currentQuizId;
            const topicName = question.topicName || currentQuizTitle;

            if (!missedTopics.some(topic => topic.id === topicId)) {
                missedTopics.push({
                    id: topicId,
                    name: topicName
                });
            }
        }
    });

    let recommendationHTML = `<p>${message}</p>`;

    // Add links to the missed topic quizzes for the Master Quiz
    if (missedTopics.length > 0 && currentQuizId === "master") {
        recommendationHTML += `
            <div class="practice-recommendations">
                <h3>Quizzes to Practice</h3>
                <p>Try these quizzes to improve your skills:</p>
                <div class="practice-buttons">
                    ${missedTopics.map(topic => `
                        <a href="quizzes.html?topic=${encodeURIComponent(topic.id)}"
                           class="button button-primary">
                            Practice ${topic.name}
                        </a>
                    `).join("")}
                </div>
            </div>
        `;
    }

    // Keep the video tutorials for missed topics
    if (elements.tutorialRecommendations) {
        const missedTopicNames = missedTopics.map(topic => topic.name);
        elements.tutorialRecommendations.innerHTML =
            createTutorialRecommendations(missedTopicNames);
    }

    return recommendationHTML;
}


function createTutorialRecommendations(missedTopics) {
    if (missedTopics.length === 0) {
        return "";
    }

    const tutorials = {
        "addition": "Addition math tutorial",
        "subtraction": "Subtraction math tutorial",
        "multiplication": "Multiplication math tutorial",
        "division": "Division math tutorial",
        "fractions": "Fractions math tutorial",
        "decimals": "Decimals math tutorial",
        "geometry": "Geometry math tutorial",
        "word problems": "Math word problems tutorial",
        "place value": "Place value math tutorial",
        "mixed math": "Mixed math practice tutorial"
    };

    let html = `
        <div class="tutorial-heading">
            <h3>Video Tutorials</h3>
            <p>Watch these tutorials to practice the topics you missed!</p>
        </div>

        <div class="tutorial-grid">
    `;

    missedTopics.forEach(topic => {
        const topicKey = topic.toLowerCase().replace(/\bquiz\b/g, "").trim();
        const tutorial = tutorials[topicKey];

        if (tutorial) {
            const searchUrl = 
                "https://www.youtube.com/results?search_query=" +
                encodeURIComponent("Khan Academy " + tutorial);

            html += `
                <div class="tutorial-card">
                    <h4>${topic}</h4>
                    <p>Review this topic with a video lesson.</p>
                    <a href="${searchUrl}" target="_blank" rel="noopener noreferrer"
                       class="button button-primary">
                        Watch Tutorial ▶
                    </a>
                </div>
            `;
        }
    });

    html += `</div>`;

    return html;
}

/* 12. ANSWER REVIEW */

function createAnswerReview() {
    return currentQuestions.map((question, index) => {
        const selected = currentAnswers[index];
        const isCorrect = selected === question.answer;

        const yourAnswer = selected === null
            ? "Not answered"
            : question.options[selected];

        const correctAnswer = question.options[question.answer];

        return `
            <div class="review-item ${isCorrect ? "correct" : "incorrect"}">
                <strong>Question ${index + 1}:</strong>
                ${question.q}

                <p>
                    Your answer:
                    <strong>${yourAnswer}</strong>
                </p>

                <p>
                    Correct answer:
                    <strong>${correctAnswer}</strong>
                </p>

                <p>${question.explanation}</p>
            </div>
        `;
    }).join("");
}

/* 13. SAVE QUIZ SCORE */

async function saveResult(correct, total, percentage) {
    if (!elements.saveStatus) return;

    if (!currentUser) {
        elements.saveStatus.textContent =
            "Guest mode: Sign in with Google to save your score.";
        return;
    }

    elements.saveStatus.textContent = "Saving your score...";

    try {
        await saveQuizScore({
            quizId: currentQuizId,
            quizTitle: currentQuizTitle,
            correct,
            total,
            percentage,
            completedAt: new Date().toISOString()
        });

        elements.saveStatus.textContent = "Your score was saved!";
    } catch (error) {
        console.error("Could not save score:", error);
        elements.saveStatus.textContent =
            "Your quiz is complete, but the score could not be saved.";
    }
}

/* 14. RETRY AND RETURN TO TOPICS */

function retryQuiz() {
    if (currentQuizId === "master") {
        startMasterQuiz();
    } else {
        startTopicQuiz(currentQuizId);
    }
}

function returnToTopics() {
    clearInterval(timerInterval);
    quizFinished = true;

    showSection("topics");

    const returnSection = elements.topicGrid
        ? document.getElementById("quizzes")
        : elements.masterIntro;

    returnSection?.scrollIntoView({
        behavior: "smooth"
    });
}

/* 15. GOOGLE SIGN-IN */

async function handleSignIn() {
    try {
        await signInWithGoogle();
        await updateUserStatus();
        showToast("You are signed in!");
    } catch (error) {
        console.error("Sign-in error:", error);
        showToast("Sign-in was not completed.");
    }
}

async function handleSignOut() {
    try {
        await signOutUser();
        await updateUserStatus();
        showToast("You have signed out.");
    } catch (error) {
        console.error("Sign-out error:", error);
        showToast("Could not sign out.");
    }
}

async function updateUserStatus() {
    try {
        currentUser = await getCurrentUser();

        if (currentUser) {
            const username = await getUsername(currentUser.uid);
            if (username) {
                elements.userStatus.textContent =
                    `Signed in as: ${username}`;

                elements.usernameArea?.classList.add("hidden");
            } else {
                elements.userStatus.textContent =
                    "Choose your Elimint username!";

                elements.usernameArea?.classList.remove("hidden");
            }

            elements.signIn?.classList.add("hidden");
            elements.signOut?.classList.remove("hidden");

        } else {
            if (elements.userStatus) {
                elements.userStatus.textContent = "Playing as Guest";
            }

            elements.usernameArea?.classList.add("hidden");
            elements.signIn?.classList.remove("hidden");
            elements.signOut?.classList.add("hidden");
        }

    } catch (error) {
        console.error("Could not check user status:", error);
        currentUser = null;

        if (elements.userStatus) {
            elements.userStatus.textContent = "Playing as Guest";
        }
    }
}

async function handleSaveUsername() {
    const username = elements.customUsername.value.trim();
    const message = document.getElementById("username-message");

    if (!username) {
        message.textContent = "Please enter a username.";
        return;
    }

    try {
        await saveUsername(username);

        message.textContent = "Username saved successfully!";

        await updateUserStatus();

        showToast("Your Elimint username has been saved!");

    } catch (error) {
        console.error("Username error:", error);
        message.textContent = error.message;
    }
}

/* 16. EVENT LISTENERS */

elements.startMaster?.addEventListener("click", startMasterQuiz);

elements.previous?.addEventListener(
    "click",
    goToPreviousQuestion
);

elements.next?.addEventListener(
    "click",
    goToNextQuestion
);

elements.submit?.addEventListener("click", () => {
    finishQuiz(false);
});

elements.backToTopics?.addEventListener(
    "click",
    returnToTopics
);

elements.retry?.addEventListener("click", retryQuiz);

elements.chooseAnother?.addEventListener(
    "click",
    returnToTopics
);

elements.signIn?.addEventListener("click", handleSignIn);
elements.signOut?.addEventListener("click", handleSignOut);
elements.saveUsername?.addEventListener("click", handleSaveUsername);

/* 17. INITIALIZE WEBSITE */

function initializeElimint() {
    updateUserStatus();

    // Individual quiz pages
    if (elements.topicGrid) {
        createTopicCards();
        showSection("topics");

        const urlParams = new URLSearchParams(window.location.search);
        const selectedTopic = urlParams.get("topic");

        if (selectedTopic) {
            startTopicQuiz(selectedTopic);
        }
    }

    // Master quiz page
    if (elements.startMaster) {
        elements.quizArea?.classList.add("hidden");
        elements.resultsArea?.classList.add("hidden");
    }
}

initializeElimint();