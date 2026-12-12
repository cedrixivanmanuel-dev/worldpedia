/* =========================================================
   js/router.js - THE ROUTER (MUST LOAD LAST)
   Load order: 10th of 10 (see the script tags at the bottom of index.html)
   route() reads the URL hash and calls the right page function. The last line, route(), draws the first page,
   so every other file has to be loaded before this one.
   Needs: all the other js files
   ========================================================= */

/* Shown by the router when the URL does not match any page (or when an article id does not exist). */
function showNotFound() {
  app.innerHTML = `<h1>Page not found</h1><p>That page does not exist. <a href="#/">Return to the homepage</a>.</p>`;
}

/* ---------- 4) ROUTER ---------- */
/* THE ROUTER: the brain of the site. It decides which page to show from the URL hash.
   Example: #/article/computer gives page = "article" and arg = "computer". */
function route() {
  // Remove the starting #/ then split on /. The first piece is the page name and the rest is the argument.
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const page = parts[0], arg = parts.slice(1).join("/");
  // highlight the nav link of the current page
  document.querySelectorAll(".main-nav a").forEach(a =>
    a.classList.toggle("active", a.getAttribute("href") === "#/" + page));
  // lets CSS know we are on the homepage
  document.body.classList.toggle("is-home", page === "");

  // Start every new page at the top, then call the page function that matches the name.
  window.scrollTo(0, 0);
  if (page === "") showHome();
  else if (page === "article") showArticle(arg);
  else if (page === "search") showSearch(decodeURIComponent(arg));
  else if (page === "categories") showCategories(arg);
  else if (page === "flashcards") showFlashcards();
  else if (page === "quiz") showQuiz();
  else showNotFound();
}
/* Whenever the hash changes (a link is clicked, or Back and Forward buttons), run route() again. */
window.addEventListener("hashchange", route);

/* Search box in the header: send the visitor to the search page. */
document.getElementById("search-form").addEventListener("submit", e => {
  e.preventDefault();
  const q = document.getElementById("search-input").value.trim();
  if (q) location.hash = "#/search/" + encodeURIComponent(q);
});
/* Random article: keep picking until it is not the article that is already open. */
document.getElementById("random-btn").addEventListener("click", () => {
  const current = location.hash.split("/")[2];
  let pick;
  do { pick = articles[Math.floor(Math.random() * articles.length)]; } while (pick.id === current);
  location.hash = "#/article/" + pick.id;
});

/* FIRST PAGE: draw the page that matches the current URL. This must stay on the last line, because everything above has to exist first. */
route();
