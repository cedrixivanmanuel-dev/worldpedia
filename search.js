/* =========================================================
   js/pages/search.js - SEARCH RESULTS AND CATEGORIES
   Load order: 6th of 10 (see the script tags at the bottom of index.html)
   showSearch(query) and showCategories(selected).
   Needs: data.js, helpers.js
   ========================================================= */

/* Simple search: lowercase both the typed word and the article text, then keep the articles whose text includes the word.
   esc() is used when the typed word is shown back, so a visitor cannot inject HTML. */
function showSearch(query) {
  const q = query.trim().toLowerCase();
  const results = q ? articles.filter(a => (a.title + " " + articleText(a)).toLowerCase().includes(q)) : [];
  const list = results.length
    ? `<div class="grid">${results.map(articleCard).join("")}</div>`
    : `<p>No results found for "<strong>${esc(query)}</strong>". Try another keyword, or <a href="#/categories">browse categories</a>.</p>`;
  app.innerHTML = `<h1>Search results</h1><p>${results.length} result(s) for "${esc(query)}"</p>${list}`;
}

/* selected comes from the URL (#/categories/Science). If it is empty, all articles are shown.
   The button of the chosen category is drawn in the main color and the others in the secondary color. */
function showCategories(selected) {
  const cats = categories();
  const chosen = selected ? decodeURIComponent(selected) : "";
  const shown = chosen ? articles.filter(a => a.category === chosen) : articles;
  app.innerHTML = `<h1>Categories</h1>
    <div class="controls" style="justify-content:flex-start">
      <a class="btn ${chosen ? "secondary" : ""}" href="#/categories">All</a>
      ${cats.map(c => `<a class="btn ${c === chosen ? "" : "secondary"}" href="#/categories/${c}">${c}</a>`).join("")}</div>
    <div class="grid">${shown.map(articleCard).join("")}</div>`;
}
