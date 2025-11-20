// Quiz data with questions, options, and correct answers
const quizData = [
  {
    question: "1. What does the abbreviation HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "HighText Markup Language",
      "HyperText Markdown Language",
      "None of the above",
    ],
    answer: 0,
  },
  {
    question: "2. How many sizes of headers are available in HTML by default?",
    options: ["5", "1", "3", "6"],
    answer: 3,
  },
  {
    question: "3. What is the smallest header in HTML by default?",
    options: ["h1", "h2", "h6", "h4"],
    answer: 2,
  },
  {
    question: "4. What are the types of lists available in HTML?",
    options: [
      "Ordered, Unordered Lists",
      "Bulleted, Numbered Lists",
      "Named, Unnamed Lists",
      "None of the above",
    ],
    answer: 0,
  },
  {
    question:
      "5. Which attribute is used to provide a unique name to an HTML element?",
    options: ["id", "class", "type", "None of the above"],
    answer: 0,
  },
  {
    question: "6. HTML files are saved by default with the extension?",
    options: [".html", ".h", ".ht", "None of the above"],
    answer: 0,
  },
  {
    question: "7. We enclose HTML tags within?",
    options: ["{}", "<>", "!!", "None of the above"],
    answer: 1,
  },
  {
    question: "8. Which of the following is correct about HTML?",
    options: [
      "HTML uses User Defined Tags",
      "HTML uses tags defined within the language",
      "Both A and B",
      "None of the above",
    ],
    answer: 1,
  },
  {
    question: "9. What is meant by an empty tag in HTML?",
    options: [
      "There is no such concept of an empty tag in HTML",
      "An empty tag does not require a closing tag",
      "An empty tag cannot have any content within it",
      "None of the above",
    ],
    answer: 1,
  },
  {
    question:
      "10. What are the attributes used to change the size of an image?",
    options: [
      "Width and height",
      "Big and Small",
      "Top and Bottom",
      "None of the above",
    ],
    answer: 0,
  },
  {
    question:
      "11. Which of the following HTML attribute is used to define inline styles?",
    options: ["style", "type", "class", "None of the above"],
    answer: 0,
  },
  {
    question:
      "12. Which of the following is used to read an HTML page and render it?",
    options: ["Web server", "Web network", "Web browser", "Web matrix"],
    answer: 2,
  },
  {
    question:
      "13. Which of the following is not a difference between HTML and XHTML?",
    options: [
      "Charset in both html and xhtml is 'text/html'",
      "Tags and attributes are case-insensitive in HTML but not in XHTML",
      "Special characters must be escaped using character entities in XHTML unlike HTML",
      "Charset in html is 'text/html' where as in xhtml it is 'application/xml+xhtml'",
    ],
    answer: 0,
  },
  {
    question:
      "14. Which of the following is used to read an HTML page and render it?",
    options: ["Web server", "Web network", "Web browser", "Web matrix"],
    answer: 2,
  },
  {
    question: "15. What is DOM in HTML?",
    options: [
      "Language dependent application programming",
      "Hierarchy of objects in ASP.NET",
      "Application programming interface",
      "Convention for representing and interacting with objects in html documents",
    ],
    answer: 3,
  },
  {
    question: "16. In which part of the HTML metadata is contained?",
    options: ["head tag", "title tag", "html tag", "body tag"],
    answer: 0,
  },
  {
    question:
      "17. Which of the following is not the element associated with the HTML table layout?",
    options: ["alignment", "color", "size", "spanning"],
    answer: 1,
  },
  {
    question: "18. Which element is used for or styling HTML5 layout?",
    options: ["CSS", "jQuery", "JavaScript", "PHP"],
    answer: 0,
  },
  {
    question: "19. HTML is a subset of ___________",
    options: ["SGMT", "SGML", "SGME", "XHTML"],
    answer: 1,
  },
  {
    question:
      "20. Which character is used to represent when a tag is closed in HTML?",
    options: ["#", "!", "/", "|"],
    answer: 2,
  },
  {
    question: "21. Which attribute is not essential under iframe?",
    options: ["frameborder", "width", "height", "src"],
    answer: 0,
  },
  {
    question:
      "22. Which attribute specifies a unique alphanumeric identifier to be associated with an element?",
    options: ["type", "article", "id", "class"],
    answer: 2,
  },
  {
    question:
      "23. Which of the following is an HTML specification used to add more information to HTML tags?",
    options: ["Modifydata", "Minidata", "Macrodata", "Microdata"],
    answer: 3,
  },
  {
    question: "24. Which HTML element is used for YouTube videos?",
    options: ["samp", "small", "frame", "iframe"],
    answer: 3,
  },
  {
    question:
      "25. Which of the following HTML element is used for canvas graphics?",
    options: ["css", "paint", "canvas", "graphic"],
    answer: 2,
  },
];

// Quiz state variables
let currentQuestion = 0;
let score = 0;
let userAnswers = new Array(quizData.length).fill(null);
let timerInterval;
let seconds = 0;

// DOM elements
const quizForm = document.getElementById("quiz-form");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const resultsContainer = document.getElementById("results");
const scoreDisplay = document.getElementById("score-display");
const totalQuestions = document.getElementById("total-questions");
const finalScore = document.getElementById("final-score");
const scoreText = document.getElementById("score-text");
const totalScore = document.getElementById("total-score");
const resultMessage = document.getElementById("result-message");
const reviewSection = document.getElementById("review-section");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const timeDisplay = document.getElementById("time");

// Initialize the quiz
function initQuiz() {
  // Set total questions
  totalQuestions.textContent = quizData.length;
  totalScore.textContent = quizData.length;

  displayQuestion();
  startTimer();
  updateProgressBar();
}

// Display current question
function displayQuestion() {
  const question = quizData[currentQuestion];

  // Create question HTML
  let questionHTML = `
                <div class="question-container">
                    <div class="question-counter">Question ${
                      currentQuestion + 1
                    } of ${quizData.length}</div>
                    <div class="question-text">${question.question}</div>
                    <div class="options-container">
            `;

  question.options.forEach((option, index) => {
    const isChecked = userAnswers[currentQuestion] === index ? "checked" : "";
    const isSelected = userAnswers[currentQuestion] === index ? "selected" : "";
    questionHTML += `
                    <div class="option ${isSelected}">
                        <input type="radio" id="option-${index}" name="answer" value="${index}" ${isChecked}>
                        <label for="option-${index}">${option}</label>
                    </div>
                `;
  });

  questionHTML += `</div></div>`;

  quizForm.innerHTML = questionHTML;

  // Update navigation buttons
  prevBtn.disabled = currentQuestion === 0;
  nextBtn.style.display =
    currentQuestion === quizData.length - 1 ? "none" : "inline-block";
  submitBtn.style.display =
    currentQuestion === quizData.length - 1 ? "inline-block" : "none";

  // Add event listeners to options
  document.querySelectorAll('input[name="answer"]').forEach((input) => {
    input.addEventListener("change", (e) => {
      userAnswers[currentQuestion] = parseInt(e.target.value);

      // Update visual selection
      document.querySelectorAll(".option").forEach((opt) => {
        opt.classList.remove("selected");
      });
      e.target.closest(".option").classList.add("selected");

      updateScore();
    });
  });
}

// Update the score based on user answers
function updateScore() {
  score = 0;
  userAnswers.forEach((answer, index) => {
    if (answer !== null && answer === quizData[index].answer) {
      score++;
    }
  });
  scoreDisplay.textContent = score;
}

// Update progress bar
function updateProgressBar() {
  const progress = ((currentQuestion + 1) / quizData.length) * 100;
  progressBar.style.width = `${progress}%`;
}

// Start the timer
function startTimer() {
  timerInterval = setInterval(() => {
    seconds++;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    timeDisplay.textContent = `${minutes
      .toString()
      .padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;

    // Add time warning after 5 minutes
    if (minutes >= 5) {
      timeDisplay.classList.add("time-warning");
    }
  }, 1000);
}

// Stop the timer
function stopTimer() {
  clearInterval(timerInterval);
}

// Show results
function showResults() {
  stopTimer();
  updateScore();

  // Calculate percentage
  const percentage = Math.round((score / quizData.length) * 100);

  // Update final score display
  finalScore.textContent = score;
  scoreText.textContent = `${score} out of ${quizData.length}`;

  // Set result message based on score
  if (percentage >= 80) {
    resultMessage.textContent =
      "Excellent! You have a strong understanding of HTML.";
    resultMessage.style.color = "#27ae60";
  } else if (percentage >= 60) {
    resultMessage.textContent =
      "Good job! You have a decent knowledge of HTML.";
    resultMessage.style.color = "#3498db";
  } else if (percentage >= 40) {
    resultMessage.textContent =
      "Not bad! You might want to review some HTML concepts.";
    resultMessage.style.color = "#f39c12";
  } else {
    resultMessage.textContent = "You might need to study HTML more thoroughly.";
    resultMessage.style.color = "#e74c3c";
  }

  // Generate review section
  let reviewHTML = "";
  quizData.forEach((question, index) => {
    const userAnswer = userAnswers[index];
    const correctAnswer = question.answer;
    const isCorrect = userAnswer === correctAnswer;

    reviewHTML += `
                    <div class="review-question">
                        <div class="question-text">${question.question}</div>
                        <div class="options-container">
                `;

    question.options.forEach((option, optionIndex) => {
      let optionClass = "";
      if (optionIndex === correctAnswer) {
        optionClass = "correct-answer";
      } else if (userAnswer === optionIndex && !isCorrect) {
        optionClass = "incorrect-answer";
      }

      reviewHTML += `
                        <div class="option">
                            <input type="radio" disabled ${
                              userAnswer === optionIndex ? "checked" : ""
                            }>
                            <label class="${optionClass}">${option}</label>
                        </div>
                    `;
    });

    reviewHTML += `
                        </div>
                        <div class="feedback ${
                          isCorrect ? "correct-feedback" : "incorrect-feedback"
                        }">
                            ${isCorrect ? "✓ Correct!" : "✗ Incorrect!"}
                            ${
                              !isCorrect
                                ? ` The correct answer is: ${question.options[correctAnswer]}`
                                : ""
                            }
                        </div>
                    </div>
                `;
  });

  reviewSection.innerHTML = reviewHTML;

  // Show results container
  resultsContainer.style.display = "block";
  quizForm.style.display = "none";
  document.querySelector(".navigation").style.display = "none";
  document.querySelector(".quiz-info").style.display = "none";
  document.querySelector(".progress-bar").style.display = "none";
}

// Event listeners
prevBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    displayQuestion();
    updateProgressBar();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    displayQuestion();
    updateProgressBar();
  }
});

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  // Check if all questions are answered
  const unanswered = userAnswers.filter((answer) => answer === null).length;
  if (unanswered > 0) {
    const confirmSubmit = confirm(
      `You have ${unanswered} unanswered question(s). Are you sure you want to submit?`
    );
    if (!confirmSubmit) return;
  }

  showResults();
});

restartBtn.addEventListener("click", () => {
  // Reset quiz state
  currentQuestion = 0;
  score = 0;
  userAnswers = new Array(quizData.length).fill(null);
  seconds = 0;

  // Reset UI
  resultsContainer.style.display = "none";
  quizForm.style.display = "block";
  document.querySelector(".navigation").style.display = "flex";
  document.querySelector(".quiz-info").style.display = "flex";
  document.querySelector(".progress-bar").style.display = "block";
  timeDisplay.textContent = "00:00";
  timeDisplay.classList.remove("time-warning");

  // Restart quiz
  initQuiz();
});

// Initialize the quiz when the page loads
document.addEventListener("DOMContentLoaded", initQuiz);
