/* =========================================================
   js/helpers.js - SMALL TOOLS USED BY MANY PAGES
   Load order: 2nd of 10 (see the script tags at the bottom of index.html)
   Contains app, esc, getArticle, articleText, readingTime, articleCard, the recently viewed list,
   highlightToc and categories.
   Needs: data.js (the articles array)
   ========================================================= */

/* ---------- 2) HELPERS ---------- */
/* app is the <main> element in index.html. Every page is drawn by setting app.innerHTML. */
const app = document.getElementById("app");

/* Makes text safe before putting it into HTML. textContent treats everything as plain text, and innerHTML then gives back
   the safe version (for example < becomes &lt;). It is used for things the visitor can type (search words) and for the quiz explanation. */
function esc(text) { // stops user text from being treated as HTML
  const d = document.createElement("div");
  d.textContent = text;
  return d.innerHTML;
}
/* find() returns the first article with this id, or undefined if there is none (showArticle checks for that). */
function getArticle(id) { return articles.find(a => a.id === id); }
/* Joins the intro and every heading and paragraph into one long string. Used for the word count and for searching. */
function articleText(a) { // joins all words in an article
  let t = a.intro + " ";
  a.sections.forEach(s => {
    t += s.h + " " + s.p.join(" ") + " ";
    (s.subs || []).forEach(x => { t += x.h + " " + x.p.join(" ") + " "; });
  });
  return t;
}
/* Split the text on spaces to count words. Math.ceil rounds up, and Math.max makes sure the minimum is 1 minute. */
function readingTime(a) { // 200 words per minute, rounded up, minimum 1
  const words = articleText(a).trim().split(/\s+/).length;
  return { words, minutes: Math.max(1, Math.ceil(words / 200)) };
}
/* Returns the HTML of one article card. It is reused on the home page, categories, search results and related articles.
   slice(0, 90) keeps only the first 90 characters of the intro. The CSS makes the whole card clickable (see .article-card h3 a::after). */
function articleCard(a) {
  return `<div class="card article-card"><div class="card-icon">${a.icon}</div>
    <h3><a href="#/article/${a.id}">${a.title}</a></h3>
    <span class="tag">${a.category}</span><p>${a.intro.slice(0, 90)}...</p></div>`;
}

/* Recently viewed (saved in localStorage, newest first, max 5, no duplicates) */
/* localStorage can only store text, so lists are saved with JSON.stringify and read back with JSON.parse. */
const RECENT_KEY = "worldpedia-recent";
function getRecent() {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; } catch (e) { return []; }
}
/* filter removes the old copy of this id, unshift puts it at the front, and slice(0, 5) keeps only the newest five.
   This list is shown in "Continue Exploring" on the home page. */
function addRecent(id) {
  try {
    const list = getRecent().filter(x => x !== id);
    list.unshift(id);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 5)));
  } catch (e) { /* storage not available: ignore */ }
}

/* Highlights the current section in the table of contents while scrolling */
/* Runs every time the page scrolls. Loops through the table of contents links and the last heading
   that has reached the top of the screen (less than 140px from the top) becomes the "current" one. */
function highlightToc() {
  const links = [...document.querySelectorAll(".sidebar [data-jump]")];
  if (!links.length) return;
  let current = links[0];
  links.forEach(l => {
    const el = document.getElementById(l.dataset.jump);
    if (el && el.getBoundingClientRect().top < 140) current = l;
  });
  links.forEach(l => l.classList.toggle("current", l === current));
}
/* new Set removes duplicates, [...] turns it back into an array, and sort() puts the names in A to Z order. */
function categories() { return [...new Set(articles.map(a => a.category))].sort(); }
