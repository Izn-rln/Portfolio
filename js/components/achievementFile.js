import { esc, pad } from "../utils/dom.js";

export function renderAchievementFile(achievement, index) {
  const status = achievement.locked ? "🔒 locked" : "unlocked";

  return `
    <div class="file ${achievement.locked ? "lock" : ""}">
      <span class="fi">${esc(achievement.icon)}</span>
      <b>${esc(achievement.name)}</b>
      <small>achievement_${pad(index + 1)}.ach<br>${status}</small>
    </div>`;
}
