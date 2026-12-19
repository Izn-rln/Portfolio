import { esc, safeUrl, stars } from "../utils/dom.js";

function renderTags(tags) {
  return tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("");
}

function renderCover(project) {
  const image = safeUrl(project.image);
  if (!image) return "";
  return `<div class="th" style="background-image:url('${esc(encodeURI(image))}')"></div>`;
}

export function renderProjectCard(project, index) {
  const searchable = [project.title, project.summary, project.category, ...project.tags]
    .join(" ")
    .toLowerCase();

  return `
    <article class="panel card" tabindex="0" data-index="${index}" data-category="${esc(project.category)}" data-search="${esc(searchable)}">
      ${renderCover(project)}
      <div class="rar">${stars(project.rating)}</div>
      <h3>${esc(project.title)}</h3>
      <p>${esc(project.summary)}</p>
      ${renderTags(project.tags)}
    </article>`;
}

export function renderProjectDetail(project) {
  const link = safeUrl(project.link);
  const image = safeUrl(project.image);
  const video = safeUrl(project.video);
  const file = safeUrl(project.file);

  let media = "";
  if (image) media = `<img class="pm" src="${esc(image)}" alt="${esc(project.title)}">`;
  else if (video) media = `<video class="pm" src="${esc(video)}" controls playsinline></video>`;

  const actions = [];
  if (link) actions.push(`<a class="btn" href="${esc(link)}" target="_blank" rel="noopener">View Project</a>`);
  if (file) actions.push(`<a class="btn alt" href="${esc(file)}" download>Download file</a>`);
  if (image && video) actions.push(`<a class="btn alt" href="${esc(video)}" target="_blank" rel="noopener">Watch video</a>`);
  if (!actions.length) actions.push(`<span style="color:var(--soft)">Project link coming soon.</span>`);

  return `
    <button class="x" aria-label="Close">×</button>
    ${media}
    <div class="rar">${stars(project.rating)}</div>
    <h2 style="margin:6px 0 12px;font-size:26px">${esc(project.title)}</h2>
    <p style="color:#c3c8da;white-space:pre-line">${esc(project.description)}</p>
    ${renderTags(project.tags)}
    <div class="cta">${actions.join("")}</div>`;
}
