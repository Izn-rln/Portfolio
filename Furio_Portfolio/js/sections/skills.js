import { esc, clamp } from "../utils/dom.js";
import { sectionShell } from "../components/sectionShell.js";

function renderSkill([name, level]) {
  const value = clamp(Number(level) || 0, 0, 100);

  return `
    <div class="sk">
      <div class="top"><span>${esc(name)}</span><em>Lv.${Math.round(value / 10)}</em></div>
      <div class="track"><div class="fill" style="--w:${value}%"></div></div>
    </div>`;
}

export function renderSkills(data) {
  return sectionShell("skills", `<div class="panel skills">${data.skills.map(renderSkill).join("")}</div>`);
}
