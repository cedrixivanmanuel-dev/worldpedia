/* =========================================================
   js/theme.js - LIGHT AND DARK MODE
   Load order: 3rd of 10 (see the script tags at the bottom of index.html)
   Switches the "dark" class on <body> and remembers the choice in localStorage.
   Needs: the #theme-toggle button in index.html
   ========================================================= */

/* Theme: light by default, saved in localStorage */
/* DARK MODE: everything in CSS uses color variables. Adding the class "dark" to <body> switches those variables to the dark colors.
   The chosen theme is saved in localStorage so it is remembered next visit. */
const themeBtn = document.getElementById("theme-toggle");
/* classList.toggle(name, true or false) adds or removes the class. The button shows the icon of the mode you will switch TO. */
function applyTheme(mode) {
  document.body.classList.toggle("dark", mode === "dark");
  themeBtn.textContent = mode === "dark" ? "☀️" : "🌙"; // shows what you will switch TO
  themeBtn.title = mode === "dark" ? "Switch to light mode" : "Switch to dark mode";
}
/* Runs once when the site opens to restore the saved theme (light is the default). */
applyTheme(localStorage.getItem("worldpedia-theme") || "light");
/* Switch theme on click. The temporary class "theme-anim" turns on a smooth color transition
   and is removed after 500ms so it does not slow down normal use. */
themeBtn.addEventListener("click", () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  document.body.classList.add("theme-anim");           // turn the transition on
  localStorage.setItem("worldpedia-theme", next);
  applyTheme(next);
  setTimeout(() => document.body.classList.remove("theme-anim"), 500); // then off
});
