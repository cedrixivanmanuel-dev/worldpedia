/* =========================================================
   js/extras.js - BACKGROUND AND EXTRAS
   Load order: 9th of 10 (see the script tags at the bottom of index.html)
   Floating emojis, the mobile menu button, and the back to top button.
   Needs: helpers.js (highlightToc), the .main-nav element
   ========================================================= */

/* ---------- 6) BACKGROUND: quiet floating knowledge emojis ---------- */
/* Background layer of slowly drifting knowledge emojis */
/* Elements can also be made with JavaScript (createElement) instead of HTML. This builds the faint floating emojis
   in the background. The % math spreads them over the screen and the delays make each one move at a different time. */
const ambient = document.createElement("div");
ambient.className = "ambient";
ambient.setAttribute("aria-hidden", "true");
["📚", "🔬", "🌍", "💡", "🧠", "🪐", "🧪", "🔭", "📐", "🧬", "✏️", "🌱", "🧮", "🗺️"].forEach((emoji, i) => {
  const s = document.createElement("span");
  s.textContent = emoji;
  s.style.left = (3 + (i * 83) % 92) + "%";
  s.style.top = (5 + (i * 47) % 86) + "%";
  s.style.fontSize = (1.3 + (i % 3) * 0.6) + "rem";
  s.style.animationDuration = (9 + (i % 5) * 2) + "s";
  s.style.animationDelay = (-i * 1.3) + "s";
  ambient.appendChild(s);
});
document.body.prepend(ambient);

/* Mobile navigation menu (the button is only visible on small screens) */
/* MOBILE MENU: on small screens the menu links are hidden by the CSS and this button opens and closes them.
   aria-expanded tells screen readers whether the menu is open. */
const mainNav = document.querySelector(".main-nav");
const navToggle = document.createElement("button");
navToggle.className = "nav-toggle";
navToggle.type = "button";
navToggle.textContent = "\u2630 Menu";
navToggle.setAttribute("aria-expanded", "false");
mainNav.prepend(navToggle);
function setMenu(open) {
  mainNav.classList.toggle("open", open);
  navToggle.textContent = open ? "\u2715 Close" : "\u2630 Menu";
  navToggle.setAttribute("aria-expanded", String(open));
}
/* Click the button to open or close. After choosing a link or Random article, the menu closes. */
navToggle.addEventListener("click", () => setMenu(!mainNav.classList.contains("open")));
mainNav.addEventListener("click", e => { if (e.target.closest("a, #random-btn")) setMenu(false); }); // close after choosing

/* Back to top button (appears after scrolling down) */
/* BACK TO TOP button: it is created here and only becomes visible after the page is scrolled down more than 300px. */
const toTop = document.createElement("button");
toTop.className = "to-top";
toTop.textContent = "\u2191";
toTop.title = "Back to top";
toTop.setAttribute("aria-label", "Back to top");
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.body.appendChild(toTop);
/* On every scroll: show or hide the button, and update the highlighted item in the table of contents. */
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 300);
  highlightToc();
});
