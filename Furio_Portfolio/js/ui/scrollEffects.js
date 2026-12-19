import { qs, qsa } from "../utils/dom.js";
import { NAV } from "../config/files.js";
import { createWalker } from "./walker.js";

export function initScrollEffects() {
  const bar = qs("#xpf");
  const links = qsa("nav a");
  const topButton = qs("#top");
  const moveWalker = createWalker(qs("#walker"));
  let lastY = window.scrollY;
  let ticking = false;

  function currentSection() {
    let current = NAV[0].id;

    NAV.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element && element.getBoundingClientRect().top < window.innerHeight * 0.35) current = id;
    });

    return current;
  }

  function update() {
    ticking = false;
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight || 1;
    const progress = window.scrollY / max;
    const active = currentSection();

    bar.style.width = `${progress * 100}%`;
    moveWalker(progress, window.scrollY - lastY);
    lastY = window.scrollY;

    links.forEach((link) => link.classList.toggle("on", link.dataset.section === active));
    topButton.classList.toggle("show", window.scrollY > 600);
  }

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );

  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  update();
}
