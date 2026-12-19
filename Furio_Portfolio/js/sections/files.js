import { esc } from "../utils/dom.js";
import { FILES } from "../config/files.js";

function renderTile(item) {
  return `
    <a class="tile" href="#${esc(item.id)}">
      <span class="ic" style="--c:${item.color}">${item.icon}</span>
      <em>${esc(item.file)}</em>
      <span>${esc(item.note)}</span>
      <small>TAP TO OPEN</small>
    </a>`;
}

export function renderFiles() {
  return `
    <section id="files" class="sec rv">
      <div class="wrapx">
        <div class="eyebrow">THIS PC › PORTFOLIO</div>
        <h2>Open a file</h2>
        <div class="tiles">${FILES.map(renderTile).join("")}</div>
      </div>
    </section>`;
}
