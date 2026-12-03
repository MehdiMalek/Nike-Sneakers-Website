// Mobile navigation toggle
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");

function setMenuOpen(open) {
  menuBtn.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("no-scroll", open);
}

menuBtn.addEventListener("click", () => {
  setMenuOpen(menuBtn.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenuOpen(false);
});
