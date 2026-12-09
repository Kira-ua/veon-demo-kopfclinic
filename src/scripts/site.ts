// Page behaviour: mobile menu (Esc, focus trap, closes after an anchor), header rule on scroll,
// sticky call button on phones (after the first screen, hidden over #contacts). Content works without it.

const header = document.querySelector<HTMLElement>("[data-header]");
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const toggleLabel = document.querySelector<HTMLElement>("[data-menu-label]");

function setMenu(open: boolean, returnFocus = true): void {
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", String(open));
  if (toggleLabel) toggleLabel.textContent = open ? "Закрити меню" : "Відкрити меню";
  menu.hidden = !open;
  document.documentElement.classList.toggle("menu-open", open);
  if (open) {
    menu.querySelector<HTMLElement>("a")?.focus();
  } else if (returnFocus) {
    toggle.focus();
  }
}

if (toggle && menu) {
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) =>
    a.addEventListener("click", () => setMenu(false, false)),
  );
  document.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setMenu(false);
      return;
    }
    if (e.key === "Tab") {
      const items = [toggle, ...Array.from(menu.querySelectorAll<HTMLElement>("a"))];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => {
    if (m.matches && !menu.hidden) setMenu(false, false);
  });
}

// Header rule appears once the page is scrolled.
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 4);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Sticky call button: visible after the hero, hidden while #contacts is on screen.
const sticky = document.querySelector<HTMLElement>("[data-sticky-call]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (sticky && hero && contacts && "IntersectionObserver" in window) {
  let pastHero = false;
  let atContacts = false;
  const update = () => sticky.classList.toggle("is-shown", pastHero && !atContacts);
  new IntersectionObserver(([e]) => {
    pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
    update();
  }).observe(hero);
  new IntersectionObserver(([e]) => {
    atContacts = e.isIntersecting;
    update();
  }, { rootMargin: "0px 0px -15% 0px" }).observe(contacts);
}
