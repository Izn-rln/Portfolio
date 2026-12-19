import data from "../data.js";
import { qs } from "./utils/dom.js";
import { renderHero, mountHero } from "./sections/hero.js";
import { renderFiles } from "./sections/files.js";
import { renderAbout } from "./sections/about.js";
import { renderSkills } from "./sections/skills.js";
import { renderProjects, mountProjects } from "./sections/projects.js";
import { renderAchievements } from "./sections/achievements.js";
import { renderJourney } from "./sections/journey.js";
import { renderContact, mountContact } from "./sections/contact.js";
import { initModal } from "./ui/modal.js";
import { initNav } from "./ui/nav.js";
import { initScrollEffects } from "./ui/scrollEffects.js";
import { initReveal } from "./ui/reveal.js";
import { initMusic } from "./ui/music.js";
import { applyBackdrop, startConstellation } from "./ui/background.js";
import { startTyping } from "./ui/typing.js";

function fillChrome() {
  qs("#logo").textContent = data.short;
  qs("#fn").textContent = data.name;
  qs("#yr").textContent = new Date().getFullYear();
  document.title = `${data.name} · Portfolio`;
}

function renderPage() {
  qs("#app").innerHTML = [
    renderHero(data),
    renderFiles(),
    renderAbout(data),
    renderSkills(data),
    renderProjects(data),
    renderAchievements(data),
    renderJourney(data),
    renderContact(data)
  ].join("");
}

function start() {
  fillChrome();
  renderPage();
  mountHero(data);
  mountProjects(data);
  mountContact(data);
  initModal();
  initNav();
  initReveal();
  initScrollEffects();
  initMusic(data);
  applyBackdrop(data);
  startConstellation(qs("#bg"));
  startTyping(qs("#ty"), data.roles);
}

start();
