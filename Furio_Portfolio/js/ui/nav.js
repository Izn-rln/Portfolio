import { esc, qs } from "../utils/dom.js";
import { NAV } from "../config/files.js";

export function initNav() {
  qs("#nav").innerHTML = NAV
    .map(({ id, label }) => `<a href="#${esc(id)}" data-section="${esc(id)}">${esc(label)}</a>`)
    .join("");
}
