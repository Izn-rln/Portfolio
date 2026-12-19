import { sectionShell } from "../components/sectionShell.js";
import { renderAchievementFile } from "../components/achievementFile.js";

export function renderAchievements(data) {
  return sectionShell("achievements", `<div class="fgrid">${data.achievements.map(renderAchievementFile).join("")}</div>`);
}
