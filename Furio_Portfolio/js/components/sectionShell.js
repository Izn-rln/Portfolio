import { esc } from "../utils/dom.js";
import { FILES } from "../config/files.js";

export function sectionShell(id, inner) {
  const meta = FILES.find((item) => item.id === id);

  return `
    <section id="${esc(id)}" class="sec rv">
      <div class="wrapx">
        <div class="fh">
          <span class="ic" style="--c:${meta.color}">${meta.icon}</span>
          <div>
            <small>FILE · ${esc(meta.file)}</small>
            <h2>${esc(meta.title)}</h2>
          </div>
        </div>
        ${inner}
      </div>
    </section>`;
}
