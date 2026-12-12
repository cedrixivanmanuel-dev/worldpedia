/* =========================================================
   js/pages/flashcards.js - THE FLASHCARDS PAGE
   Load order: 7th of 10 (see the script tags at the bottom of index.html)
   showFlashcards() flips cards and moves between them.
   Needs: data.js (flashcards), helpers.js (app)
   ========================================================= */

/* Which flashcard is showing now (0 is the first). It starts again from 0 each time the Flashcards page opens. */
let cardIndex = 0;
function showFlashcards() {
  cardIndex = 0;
  app.innerHTML = `<h1>Flashcards</h1><div class="flash-wrap">
    <p id="card-count"></p><div id="flashcard" class="flashcard" tabindex="0"></div>
    <p><small>Click the card to flip it.</small></p>
    <div class="controls"><button id="prev" class="btn">&larr; Previous</button><button id="next" class="btn">Next &rarr;</button></div>
    <a href="#/">Back to homepage</a></div>`;
  const card = document.getElementById("flashcard");
  // Shows the front of the current card, updates the counter, and disables Previous on the first card and Next on the last card.
  function draw() {
    card.classList.remove("flipped");
    card.textContent = flashcards[cardIndex].q;
    document.getElementById("card-count").textContent = `${cardIndex + 1} of ${flashcards.length}`;
    document.getElementById("prev").disabled = cardIndex === 0;
    document.getElementById("next").disabled = cardIndex === flashcards.length - 1;
  }
  // classList.toggle returns true when the class was added, so we know if the card is now showing the answer.
  function flip() {
    const flipped = card.classList.toggle("flipped");
    card.textContent = flipped ? flashcards[cardIndex].a : flashcards[cardIndex].q;
  }
  card.addEventListener("click", flip);
  // Keyboard support: Enter or Space also flips the card (good for accessibility).
  card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  document.getElementById("prev").addEventListener("click", () => { cardIndex--; draw(); });
  document.getElementById("next").addEventListener("click", () => { cardIndex++; draw(); });
  // Show the first card as soon as the page opens.
  draw();
}
