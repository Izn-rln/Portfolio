const SPIKES = 10;

function spikes() {
  let markup = "";

  for (let i = 0; i < SPIKES; i += 1) {
    const angle = (i * Math.PI) / (SPIKES / 2);
    const x1 = Math.round(50 + Math.cos(angle) * 24);
    const y1 = Math.round(44 + Math.sin(angle) * 24);
    const x2 = Math.round(50 + Math.cos(angle) * 36);
    const y2 = Math.round(44 + Math.sin(angle) * 36);
    markup += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><circle cx="${x2}" cy="${y2}" r="3.5"/>`;
  }

  return markup;
}

export function virusSprite() {
  return `
    <svg class="vir" viewBox="0 0 100 112" aria-hidden="true">
      <g class="lg l"><path d="M42 68V92h-9"/></g>
      <g class="lg r"><path d="M58 68V92h9"/></g>
      <g class="vb">
        <g class="sp">${spikes()}</g>
        <circle cx="50" cy="44" r="25" class="bd"/>
        <ellipse cx="41" cy="42" rx="6" ry="7" class="ey"/>
        <ellipse cx="59" cy="42" rx="6" ry="7" class="ey"/>
        <circle cx="43" cy="43" r="3" class="pu"/>
        <circle cx="57" cy="43" r="3" class="pu"/>
        <path d="M32 31l14 6M68 31l-14 6" class="br"/>
        <path d="M38 56l4 6 4-6 4 6 4-6 4 6 4-6" class="mo"/>
      </g>
    </svg>`;
}
