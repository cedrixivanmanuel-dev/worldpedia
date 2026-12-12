/* =========================================================
   js/pages/home.js - THE HOME PAGE
   Load order: 4th of 10 (see the script tags at the bottom of index.html)
   showHome() builds the page. The "On This Day" helper and the buttons of the home page (Did You Know,
   Thought of the Day, Daily Challenge) are also here.
   Needs: data.js, helpers.js
   ========================================================= */

/* PAGE FUNCTIONS all follow the same pattern:
   1) get the data  2) build an HTML string with a template literal (backticks)  3) put it in app.innerHTML  4) attach event listeners.
   Listeners must be attached AFTER innerHTML, because the buttons do not exist before that. */
function showHome() {
  const f = getArticle(FEATURED_ID);
  const frt = readingTime(f).minutes;
  // map turns ids into article objects. filter(Boolean) removes any empty result, so a wrong id cannot crash the page.
  // The same is done for the recently viewed list.
  const popular = POPULAR_IDS.map(getArticle).filter(Boolean);
  const recent = getRecent().map(getArticle).filter(Boolean);
  // Day of the year (1 to 366): (now minus December 31 of last year) divided by the milliseconds in one day (86400000).
  // The remainder (%) below makes the daily question change every day and loop back to the start.
  const day = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  const quiz = quizQuestions[day % quizQuestions.length]; // a different question each day
  // Everything inside the backticks is one big template string. ${...} inserts a JavaScript value into the HTML.
  // Comments cannot go inside it. Its blocks, from top to bottom: hero, featured article, Did You Know, On This Day,
  // Daily Discovery Challenge, Thought of the Day, popular articles, recently viewed, and the Explore cards.
  app.innerHTML = `
    <section class="hero">
      <div class="float-deco" aria-hidden="true"><span>🔬</span><span>📚</span><span>🌍</span><span>💡</span><span>🪐</span><span>🧠</span><span>🧪</span><span>🔭</span><span>🧬</span><span>📐</span></div>
      <h1>Every Question Leads to <em>Something New.</em></h1>
      <p>Explore ideas, discover facts, and learn something different today.</p>
      <form id="hero-search" class="search-form hero-search" role="search">
        <input type="search" placeholder="Search Worldpedia" aria-label="Search articles">
        <button type="submit">Search</button>
      </form>
      <button id="start-btn" class="btn start-btn" type="button">Start Exploring &darr;</button>
    </section>

    <div id="discover"></div>
    <div class="card featured featured-card"><div class="featured-icon">${f.icon}</div>
      <div><span class="tag">Featured article</span> <span class="tag">${f.category}</span> <span class="tag">${frt} min read</span>
      <h2><a href="#/article/${f.id}">${f.title}</a></h2><p>${f.intro}</p>
      <a class="btn" href="#/article/${f.id}">Read the full article &rarr;</a></div></div>

    <section class="dyk"><h2>💡 Did You Know?</h2><p id="dyk-text"></p>
      <button id="dyk-btn" class="btn light" type="button">Discover Another Fact</button></section>

    <div class="two-col">
      <section class="otd"><h2>📅 On This Day</h2>${onThisDayHtml()}</section>
      <section class="challenge"><h2>🧩 Daily Discovery Challenge</h2>
        <p class="challenge-q">${quiz.q}</p>
        <button id="reveal-btn" class="btn secondary" type="button">Show the answer</button>
        <p id="challenge-answer" hidden>Answer: <strong>${quiz.o[quiz.a]}</strong></p>
        <p>Want more? <a class="btn" href="#/quiz">Take the Mini Knowledge Test</a></p></section>
    </div>

    <section class="thought"><p id="thought-text"></p>
      <button id="thought-btn" class="link-btn" type="button">&#8635; New thought</button></section>

    <h2>Popular articles</h2><div class="grid">${popular.map(articleCard).join("")}</div>
    <h2>Continue Exploring</h2><p class="subtitle">Pick up where you left off.</p>
    ${recent.length
      ? `<div class="grid">${recent.map(articleCard).join("")}</div>`
      : `<p class="empty">You have not opened any articles yet. Pick one above to get started!</p>`}
    <h2>Explore</h2><div class="grid">
      <a class="explore-card" href="#/categories"><span>📚</span><h3>Browse Categories</h3><p>Find articles by topic.</p></a>
      <a class="explore-card" href="#/flashcards"><span>🃏</span><h3>Flashcards</h3><p>Flip cards to study key terms.</p></a>
      <a class="explore-card" href="#/quiz"><span>📝</span><h3>Mini Knowledge Test</h3><p>Check what you learned.</p></a></div>`;

  // A form normally reloads the page, so preventDefault() stops that.
  // Changing location.hash to #/search/word makes the router open the search page. encodeURIComponent makes the word safe for a URL.
  document.getElementById("hero-search").addEventListener("submit", e => {
    e.preventDefault();
    const q = e.target.querySelector("input").value.trim();
    if (q) location.hash = "#/search/" + encodeURIComponent(q);
  });
  // Connects the buttons that only exist on the home page (Did You Know, Thought, Show the answer, Start Exploring).
  setupHomeFeatures();
}

/* ---------- 5) NEW FEATURES: helpers ---------- */
/* Returns a Read the article link, or an empty string when the event has no article (id is null). */
function articleLink(id, label) { return id ? ` <a href="#/article/${id}">${label || "Read the article"} &rarr;</a>` : ""; }

/* Builds the On This Day box. It looks for events whose month and day match today.
   If there are none, it shows the 3 closest dates, because our sample list is small. */
function onThisDayHtml() { // events that match today's month and day
  const now = new Date(), m = now.getMonth() + 1, d = now.getDate();
  const dated = events.filter(e => e.m);
  let list = dated.filter(e => e.m === m && e.d === d), note = "";
  if (!list.length) { // none today: show the 3 closest dates in our small sample
    // Rough distance in days between an event date and today (every month counts as 31 days).
    // Math.min with 372 minus x handles dates near the start and end of the year.
    const dist = e => { const x = Math.abs((e.m - 1) * 31 + e.d - ((m - 1) * 31 + d)); return Math.min(x, 372 - x); };
    list = dated.slice().sort((a, b) => dist(a) - dist(b)).slice(0, 3);
    note = `<p class="empty">Our small sample has no events for today. Here are the closest dates.</p>`;
  }
  // Sort by year, oldest first.
  list.sort((a, b) => a.y - b.y);
  return `<p class="otd-date">${MONTHS[m - 1]} ${d}</p>${note}<ul class="otd-list">` + list.map(e =>
    `<li><span class="otd-year">${e.y}</span><div><strong>${e.icon} ${e.title}</strong>${e.m !== m || e.d !== d ? ` <small>(${MONTHS[e.m - 1]} ${e.d})</small>` : ""}
     <p>${e.desc}${articleLink(e.art)}</p></div></li>`).join("") + `</ul>`;
}

/* Attaches the listeners for the home page buttons. Called by showHome() after the HTML is drawn. */
function setupHomeFeatures() {
  document.getElementById("start-btn").addEventListener("click", () =>
    document.getElementById("discover").scrollIntoView({ behavior: "smooth" }));
  // Did You Know (never the same fact twice in a row)
  // last remembers the previous fact. The do...while repeats the random pick until it is a different fact.
  let last = -1;
  function nextFact() {
    let n; do { n = Math.floor(Math.random() * didYouKnow.length); } while (n === last);
    last = n;
    const f = didYouKnow[n];
    document.getElementById("dyk-text").innerHTML = f.t + articleLink(f.art, "Read more");
  }
  document.getElementById("dyk-btn").addEventListener("click", nextFact);
  nextFact();
  // Thought of the day
  // Same idea as above, for the Thought of the Day.
  let lastT = -1;
  function nextThought() {
    let n; do { n = Math.floor(Math.random() * thoughts.length); } while (n === lastT);
    lastT = n;
    document.getElementById("thought-text").textContent = thoughts[n];
  }
  document.getElementById("thought-btn").addEventListener("click", nextThought);
  nextThought();
  // Daily challenge: reveal the answer
  document.getElementById("reveal-btn").addEventListener("click", e => {
    document.getElementById("challenge-answer").hidden = false;
    e.target.hidden = true;
  });
}
