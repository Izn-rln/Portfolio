import { esc, safeUrl, qs } from "../utils/dom.js";
import { renderStat } from "../components/stat.js";
import { copyText } from "../utils/clipboard.js";

function renderDetails(info) {
  return info
    .slice(0, 4)
    .map(([label, value]) => `<div><b>${esc(label)}</b><span>${esc(value)}</span></div>`)
    .join("");
}

function renderLinks(links) {
  return links
    .map(([label, , href]) => `<a href="${esc(safeUrl(href) || "#")}" target="_blank" rel="noopener">${esc(label)}</a>`)
    .join("");
}

export function renderHero(data) {
  const unlocked = data.achievements.filter((item) => !item.locked).length;
  const photo = esc(safeUrl(data.photo) || "me.png");
  const cv = safeUrl(data.cv);

  return `
    <div id="hero">
      <div class="wrapx hgrid">
        <div class="hl">
          <div class="eyebrow">SYSTEM ONLINE · PLAYER PROFILE</div>
          <h1>${esc(data.name)}</h1>
          <div class="role"><span id="ty"></span><span class="cur"></span></div>
          <div class="det">${renderDetails(data.info)}</div>
          <div class="stats">
            ${renderStat(data.projects.length, "Projects")}
            ${renderStat(data.skills.length, "Skills")}
            ${renderStat(unlocked, "Achievements")}
            ${renderStat(data.gwa, "GWA")}
          </div>
          <div class="cta">
            <a class="btn" href="#files">Open the files ▼</a>
            ${cv ? `<a class="btn alt" href="${esc(cv)}" download>Download CV</a>` : ""}
            <button class="btn alt" id="cp" type="button">Copy Email</button>
          </div>
          <div class="pills">${renderLinks(data.links)}</div>
        </div>
        <div class="pho">
          <img id="me" src="${photo}" alt="${esc(data.name)}">
          <div class="ph" style="display:none">
            <b>Add your photo</b>
            <small>Save it as <u>me.png</u> next to index.html (or change <u>photo</u> in data.js)</small>
          </div>
        </div>
      </div>
    </div>`;
}

export function mountHero(data) {
  const image = qs("#me");
  const placeholder = qs(".ph");

  image.addEventListener("error", () => {
    image.style.display = "none";
    placeholder.style.display = "grid";
  });

  qs("#cp").addEventListener("click", () => copyText(data.email, "Email copied"));
}
