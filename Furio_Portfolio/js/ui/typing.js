const TYPE_DELAY = 70;
const ERASE_DELAY = 35;
const HOLD_DELAY = 1600;

export function startTyping(element, words) {
  if (!element || !words.length) return;

  let wordIndex = 0;
  let charIndex = 0;
  let erasing = false;

  function step() {
    const word = words[wordIndex];
    element.textContent = word.slice(0, charIndex);

    if (!erasing && charIndex >= word.length) {
      erasing = true;
      setTimeout(step, HOLD_DELAY);
      return;
    }

    if (erasing && charIndex <= 0) {
      erasing = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    charIndex += erasing ? -1 : 1;
    setTimeout(step, erasing ? ERASE_DELAY : TYPE_DELAY);
  }

  step();
}
