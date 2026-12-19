import { esc } from "../utils/dom.js";
import { sectionShell } from "../components/sectionShell.js";

function renderEvent([period, title, place]) {
  return `
    <div class="ev">
      <small>${esc(period)}</small>
      <h3>${esc(title)}</h3>
      <p>${esc(place)}</p>
    </div>`;
}

export function renderJourney(data) {
  return sectionShell("journey", `<div class="tl">${data.journey.map(renderEvent).join("")}</div>`);
}
