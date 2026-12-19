import { qs, safeUrl } from "../utils/dom.js";
import { showToast } from "./toast.js";

export function initMusic(data) {
  const button = qs("#mus");
  const source = safeUrl(data.music);

  if (!source) {
    button.style.display = "none";
    return;
  }

  const audio = new Audio(source);
  audio.loop = true;
  audio.volume = 0.4;
  button.style.display = "block";

  const refresh = () => {
    button.textContent = audio.paused ? "♪" : "❚❚";
  };

  audio.addEventListener("play", refresh);
  audio.addEventListener("pause", refresh);

  button.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => showToast("Tap again to play"));
    else audio.pause();
  });
}
