/* =========================================================
   js/pages/quiz.js - THE MINI KNOWLEDGE TEST
   Load order: 8th of 10 (see the script tags at the bottom of index.html)
   showQuiz() asks the questions, checks the answers, and explains the right answer when the player is wrong.
   Needs: data.js (quizQuestions), helpers.js (app, esc)
   ========================================================= */

/* MINI KNOWLEDGE TEST: how it works
   1) drawQuestion() shows one question with its option buttons. Next is disabled until the player answers.
   2) checkAnswer() locks the options, marks the correct one green, and if the pick was wrong it marks it red and shows the explanation (item.e).
   3) Next Question goes to the next question, or to drawResult() after the last one.
   4) Retake Quiz resets current and score to 0. */
function showQuiz() {
  // State of the quiz: current question number, score, and whether this question was already answered.
  // These variables live inside showQuiz, and the inner functions below can all read and change them (this is called a closure).
  let current = 0, score = 0, answered = false;
  // Draws the current question. map() makes one button per option, and data-i stores the option number on the button.
  function drawQuestion() {
    const item = quizQuestions[current];
    answered = false;
    app.innerHTML = `<h1>Mini Knowledge Test</h1><div class="quiz-box">
      <p>Question ${current + 1} of ${quizQuestions.length}</p><h2>${item.q}</h2>
      ${item.o.map((text, i) => `<button class="option" data-i="${i}">${text}</button>`).join("")}
      <p id="feedback" class="feedback"></p>
      <button id="next-q" class="btn" disabled>${current === quizQuestions.length - 1 ? "See Score" : "Next Question"}</button></div>`;
    // Give every option button a click listener that checks the answer.
    app.querySelectorAll(".option").forEach(btn => btn.addEventListener("click", () => checkAnswer(btn, item)));
    // Move to the next question; after the last one, show the final score.
    document.getElementById("next-q").addEventListener("click", () => {
      current++;
      current < quizQuestions.length ? drawQuestion() : drawResult();
    });
  }
  // Runs when an option is clicked. btn is the clicked button and item is the current question object.
  function checkAnswer(btn, item) {
    if (answered) return; // only one answer per question
    answered = true;
    // Dataset values are text, so Number() converts them. picked is the index of the clicked option.
    const picked = Number(btn.dataset.i);
    const options = app.querySelectorAll(".option");
    options.forEach(o => o.disabled = true);
    options[item.a].classList.add("correct"); // always show the right answer
    const fb = document.getElementById("feedback");
    // Right answer: add 1 to the score. Wrong answer: color the clicked button red, then show the explanation box below.
    if (picked === item.a) { score++; fb.textContent = "Correct!"; }
    else {
      btn.classList.add("wrong");
      fb.textContent = "Incorrect.";
      // Create a new paragraph for the explanation (styled by .explanation in style.css), fill it with
      // "Why [correct answer] is correct: [item.e]", and insert it right after the feedback line. esc() keeps the text safe.
      const ex = document.createElement("p");
      ex.className = "explanation";
      ex.innerHTML = "<strong>Why " + esc(item.o[item.a]) + " is correct:</strong> " + esc(item.e);
      fb.insertAdjacentElement("afterend", ex);
    }
    document.getElementById("next-q").disabled = false;
  }
  // Shows the final score and a Retake button that resets the quiz.
  function drawResult() {
    app.innerHTML = `<h1>Mini Knowledge Test</h1><div class="quiz-box"><h2>Final score</h2>
      <p class="score">${score} / ${quizQuestions.length}</p>
      <div class="controls"><button id="retake" class="btn">Retake Quiz</button><a class="btn secondary" href="#/">Home</a></div></div>`;
    document.getElementById("retake").addEventListener("click", () => { current = 0; score = 0; drawQuestion(); });
  }
  // Start the quiz by drawing the first question.
  drawQuestion();
}
