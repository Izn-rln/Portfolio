import { virusSprite } from "../components/sprite.js";

export function createWalker(container) {
  container.innerHTML = virusSprite();

  const leftLeg = container.querySelector(".lg.l");
  const rightLeg = container.querySelector(".lg.r");
  const body = container.querySelector(".vb");
  let phase = 0;

  return function move(progress, distance) {
    phase += Math.abs(distance) / 18;
    const swing = Math.sin(phase);

    container.style.left = `${progress * (window.innerWidth - 28)}px`;
    leftLeg.style.transform = `rotate(${swing * 32}deg)`;
    rightLeg.style.transform = `rotate(${-swing * 32}deg)`;
    body.style.transform = `translateY(${-Math.abs(swing) * 4}px)`;
  };
}
