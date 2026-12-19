import { qs } from "../utils/dom.js";

let timer = null;

export function showToast(message) {
  const element = qs("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => element.classList.remove("show"), 2200);
}
