import { esc, qs, qsa } from "../utils/dom.js";
import { sectionShell } from "../components/sectionShell.js";
import { renderProjectCard, renderProjectDetail } from "../components/projectCard.js";
import { openModal } from "../ui/modal.js";

function uniqueCategories(projects) {
  return ["All", ...new Set(projects.map((project) => project.category).filter(Boolean))];
}

function renderChip(category, index) {
  return `<button class="chip ${index === 0 ? "on" : ""}" type="button" data-category="${esc(category)}">${esc(category)}</button>`;
}

export function renderProjects(data) {
  const chips = uniqueCategories(data.projects).map(renderChip).join("");
  const cards = data.projects.map(renderProjectCard).join("");

  return sectionShell("projects", `
    <div class="toolbar">
      <div class="chips">${chips}</div>
      <input class="search" id="search" type="search" placeholder="Search projects…" aria-label="Search projects">
    </div>
    <div class="grid">${cards}</div>
    <p class="empty" id="empty">No project matches your search.</p>`);
}

export function mountProjects(data) {
  const state = { category: "All", query: "" };
  const cards = qsa("#projects .card");
  const chips = qsa("#projects .chip");
  const empty = qs("#empty");

  function applyFilters() {
    let visible = 0;

    cards.forEach((card) => {
      const matchesCategory = state.category === "All" || card.dataset.category === state.category;
      const matchesQuery = !state.query || card.dataset.search.includes(state.query);
      const show = matchesCategory && matchesQuery;
      card.classList.toggle("hide", !show);
      if (show) visible += 1;
    });

    empty.classList.toggle("show", visible === 0);
  }

  function openCard(card) {
    openModal(renderProjectDetail(data.projects[Number(card.dataset.index)]));
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      chips.forEach((other) => other.classList.toggle("on", other === chip));
      applyFilters();
    });
  });

  qs("#search").addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    applyFilters();
  });

  cards.forEach((card) => {
    card.addEventListener("click", () => openCard(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCard(card);
      }
    });
  });
}
