/* =========================================================
   js/pages/article.js - THE ARTICLE PAGE
   Load order: 5th of 10 (see the script tags at the bottom of index.html)
   showArticle(id) builds one full article: contents list, infobox, body, references and related articles.
   Needs: data.js, helpers.js
   ========================================================= */

/* Builds a whole article page. The id comes from the URL (#/article/computer).
   Steps: find the article, remember it as recently viewed, build the contents list and the body, then draw everything. */
function showArticle(id) {
  const a = getArticle(id);
  if (!a) return showNotFound();
  const rt = readingTime(a);
  addRecent(a.id);                                   // recently viewed
  // Builds a link to the matching real Wikipedia page (spaces become underscores).
  const wikiUrl = "https://en.wikipedia.org/wiki/" + a.title.replace(/ /g, "_");
  // A small function that makes a numbered citation like [1] that jumps to the matching reference.
  const cite = n => `<sup><a href="#" class="cite" data-jump="ref-${n}">[${n}]</a></sup>`;
  // Turns the [label, value] pairs from infoFacts into table rows. If the article has none, the list is empty.
  const facts = (infoFacts[a.id] || []).map(f => `<tr><th>${f[0]}</th><td>${f[1]}</td></tr>`).join("");
  // Table of contents: one link per section, plus indented links for sub-sections, plus one link to References.
  // data-jump holds the id of the heading to scroll to.
  const toc = a.sections.map((s, i) => {
    const subs = (s.subs || []).map((x, j) => `<li class="sub"><a href="#" data-jump="s${i}-${j}">${x.h}</a></li>`).join("");
    return `<li><a href="#" data-jump="s${i}">${s.h}</a></li>${subs}`;
  }).join("") + `<li><a href="#" data-jump="refs">References</a></li>`;
  // Builds the headings and paragraphs. Each heading gets an id (s0, s1, s0-0...) so the contents links can scroll to it.
  // The first paragraph of each section gets a [number] citation while there are references left.
  const body = a.sections.map((s, i) => `
    <h2 id="s${i}">${s.h}</h2>${s.p.map((p, k) => `<p>${p}${k === 0 && i < a.refs.length ? cite(i + 1) : ""}</p>`).join("")}
    ${(s.subs || []).map((x, j) => `<h3 id="s${i}-${j}">${x.h}</h3>${x.p.map(p => `<p>${p}</p>`).join("")}`).join("")}`).join("");
  app.innerHTML = `
    <div class="breadcrumb"><a href="#/">Home</a> &rsaquo; <a href="#/categories">Categories</a> &rsaquo; ${a.category} &rsaquo; ${a.title}</div>
    <div class="article-layout">
      <article class="article">
        <h1>${a.title}</h1>
        <div class="meta"><span class="reading-time">Estimated reading time: ${rt.minutes} minute${rt.minutes > 1 ? "s" : ""}</span>
          (${rt.words} words) &middot; Category: <a href="#/categories/${a.category}">${a.category}</a> &middot; Last updated: ${a.updated}</div>
        <aside class="figure infobox"><div class="info-title">${a.title}</div>
          <div class="pic">${a.icon}</div><div class="cap">${a.caption}</div>
          <table><tr><th>Category</th><td>${a.category}</td></tr>${facts}</table></aside>
        <p class="intro">${a.intro}</p>${body}
        <h2 id="refs">References</h2><ol class="references">${a.refs.map((r, n) => `<li id="ref-${n + 1}">${r}${n === 0 ? ` <a href="${wikiUrl}" target="_blank" rel="noopener">[Further reading &#8599;]</a>` : ""}</li>`).join("")}</ol>
        <h2>Related articles</h2>
        <div class="grid">${a.related.filter(r => r !== a.id).map(r => articleCard(getArticle(r))).join("")}</div>
      </article>
      <aside class="sidebar">
        <div class="box"><h3>Contents</h3><ul>${toc}</ul></div>
        <div class="box"><h3>Related articles</h3><ul>${a.related.filter(r => r !== a.id).map(r => `<li><a href="#/article/${r}">${getArticle(r).title}</a></li>`).join("")}</ul></div>
        <div class="box"><h3>Study this topic</h3><ul><li><a href="#/flashcards">Flashcards</a></li><li><a href="#/quiz">Mini Knowledge Test</a></li></ul></div>
      </aside>
    </div>`;
  // The page is drawn above. Now the listeners are attached to the contents links, citations and references.
  // Table of contents: smooth scroll (hash is used by the router, so we scroll manually)
  app.querySelectorAll("[data-jump]").forEach(link => link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.getElementById(link.dataset.jump);
    target.scrollIntoView({ behavior: "smooth" });
    if (target.id.startsWith("ref-")) { // flash the reference that was clicked
      target.classList.add("flash");
      setTimeout(() => target.classList.remove("flash"), 1500);
    }
  }));
  highlightToc();
}
