import { esc } from "../utils/dom.js";
import { sectionShell } from "../components/sectionShell.js";

export function renderAbout(data) {
  const paragraphs = data.about.map((text) => `<p>${esc(text)}</p>`).join("");
  const rows = data.info
    .map(([label, value]) => `<div class="row"><span>${esc(label)}</span><span>${esc(value)}</span></div>`)
    .join("");

  return sectionShell("about", `
    <div class="about">
      <div class="panel">${paragraphs}</div>
      <div class="panel">${rows}</div>
    </div>`);
}
