const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
};

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
});

document.querySelectorAll(".header-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "メニューを開く");
  });
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
