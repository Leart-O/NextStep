// =========================================================
// main.js - code used on every page of the University Guide
// 1. Hamburger menu in the sidebar (phones and tablets)
// 2. "Back to top" button
// This file is plain JavaScript and works without GSAP.
// =========================================================


// ---------- 1. Hamburger menu ----------

const sidebar = document.querySelector(".sidebar");
const navToggle = document.querySelector(".nav-toggle");

// Open or close the menu. Same idea as the NextStep dashboard:
// the class "nav-open" on the sidebar shows the links (see style.css).
function setMenuOpen(isOpen) {
  if (isOpen) {
    sidebar.classList.add("nav-open");
  } else {
    sidebar.classList.remove("nav-open");
  }
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

// Clicking the Menu button switches between open and closed
navToggle.addEventListener("click", function () {
  const isOpen = sidebar.classList.contains("nav-open");
  setMenuOpen(!isOpen);
});

// Clicking anywhere outside the sidebar closes the menu
document.addEventListener("click", function (event) {
  if (!sidebar.contains(event.target)) {
    setMenuOpen(false);
  }
});

// The Escape key closes the menu and puts focus back on the button
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && sidebar.classList.contains("nav-open")) {
    setMenuOpen(false);
    navToggle.focus();
  }
});


// ---------- 2. Back to top button ----------

const backToTopButton = document.querySelector(".back-to-top");

// Show the button only after scrolling down 500px
window.addEventListener("scroll", function () {
  backToTopButton.hidden = window.scrollY < 500;
});

// Scroll to the top and move keyboard focus to the logo.
// People who turned off animations jump straight to the top instead.
backToTopButton.addEventListener("click", function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  document.querySelector(".brand").focus();
});
