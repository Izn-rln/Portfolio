import { qs } from "../utils/dom.js";

let backdrop = null;
let body = null;

export function openModal(markup) {
  body.innerHTML = markup;
  backdrop.classList.add("open");
}

export function closeModal() {
  backdrop.classList.remove("open");
}

export function initModal() {
  backdrop = qs("#modal");
  body = qs("#mbody");

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop || event.target.classList.contains("x")) closeModal();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}
