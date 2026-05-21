const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const utilityNav = document.querySelector(".utility-nav");
const navLinks = document.querySelectorAll(".site-nav a, .utility-nav a");

function setMenuState(isOpen) {
  toggle.setAttribute("aria-expanded", String(isOpen));
  nav.classList.toggle("is-open", isOpen);
  utilityNav.classList.toggle("is-open", isOpen);
}

toggle?.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  setMenuState(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 840px)").matches) {
      setMenuState(false);
    }
  });
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  if (!target.closest(".site-header")) {
    setMenuState(false);
  }
});
