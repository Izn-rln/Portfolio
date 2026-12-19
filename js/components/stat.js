import { esc } from "../utils/dom.js";

export function renderStat(value, label) {
  return `<div class="stat"><b>${esc(value)}</b><span>${esc(label)}</span></div>`;
}
