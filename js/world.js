// Pueblo ilustrado en perspectiva: 8 arquetipos orgánicos, faroles de hierro forjado, pinos nevados y parallax.
const KIND = [
  "cottage","shop","wide","shop","shop","cottage",
  "tower","cottage","wide","cinema","shop","cottage",
  "tower","shop","wide","cottage","wide","tower",
  "cottage","cottage","station","cottage","post","big"
];
const SPACING = 1.15, FINAL_Z = 24 * SPACING + 3, NCAM = FINAL_Z - 1.2;

// Paleta oficial de fachadas (Mulled Wine, Holly Leaf, Cinnamon Sugar, Frosty Silver, Eggnog Cream)
const PALETTE = [
  { wall:"#78211E", trim:"#D8C8B8", shutter:"#616852", door:"#3B1615" },
  { wall:"#616852", trim:"#D8C8B8", shutter:"#78211E", door:"#47241D" },
  { wall:"#BB9771", trim:"#4A251F", shutter:"#616852", door:"#78211E" },
  { wall:"#BEB3AC", trim:"#616852", shutter:"#78211E", door:"#572320" },
  { wall:"#8A3732", trim:"#D8C8B8", shutter:"#4E5542", door:"#3A1715" },
  { wall:"#C7B4A2", trim:"#78211E", shutter:"#616852", door:"#613025" }
];

let items = [], introC = -2.4, entered = false;
const svg = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${b}</svg>`;

function archWindow(x, y, w, h, delay, shutterColor, hasBox) {
  const rx = w / 2;
  let s = `<g class="win-group">`;
  if (shutterColor) {
    s += `<rect x="${x - 8}" y="${y + 4}" width="7" height="${h - 4}" rx="1.5" fill="${shutterColor}" stroke="#2B1514" stroke-width="1"/>`;
    s += `<rect x="${x + w + 1}" y="${y + 4}" width="7" height="${h - 4}" rx="1.5" fill="${shutterColor}" stroke="#2B1514" stroke-width="1"/>`;
  }
  s += `<path d="M${x} ${y + h} V${y + rx} A${rx} ${rx} 0 0 1 ${x + w} ${y + rx} V${y + h} Z" fill="#2C1A17" stroke="#3B1D1A" stroke-width="2.2"/>`;
  s += `<path class="win" d="M${x + 2} ${y + h - 2} V${y + rx} A${rx - 2} ${rx - 2} 0 0 1 ${x + w - 2} ${y + rx} V${y + h - 2} Z" style="animation-delay:${delay}s"/>`;
  // Mullions
  s += `<path d="M${x + w/2} ${y + 2} V${y + h - 2} M${x + 2} ${y + h * 0.54} H${x + w - 2}" stroke="#3B1D1A" stroke-width="1.8" opacity=".85"/>`;
  // Snowy windowsill
  s += `<path d="M${x - 4} ${y + h} Q${x + w/2} ${y + h - 3} ${x + w + 4} ${y + h} Q${x + w + 2} ${y + h + 5} ${x + w/2} ${y + h + 4.5} Q${x - 2} ${y + h + 5} ${x - 4} ${y + h} Z" fill="url(#snow-shade)"/>`;
  if (hasBox) {
    s += `<rect x="${x - 3}" y="${y + h + 2}" width="${w + 6}" height="8" rx="2" fill="#4A2721"/>`;
    s += `<path d="M${x} ${y + h + 2} Q${x + w*0.25} ${y + h - 4} ${x + w*0.5} ${y + h + 1} Q${x + w*0.75} ${y + h - 5} ${x + w} ${y + h + 2}Z" fill="#616852"/>`;
    s += `<circle cx="${x + w*0.3}" cy="${y + h}" r="1.8" fill="#78211E"/><circle cx="${x + w*0.7}" cy="${y + h - 1}" r="1.8" fill="#78211E"/>`;
  }
  return s + `</g>`;
}

function wreath(cx, cy, r = 9) {
  return `<g class="wreath">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#4D5740" stroke-width="4.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#616852" stroke-width="2.5" stroke-dasharray="3 2"/>
    <circle cx="${cx - r*0.6}" cy="${cy - r*0.5}" r="1.7" fill="#78211E"/>
    <circle cx="${cx + r*0.6}" cy="${cy - r*0.4}" r="1.7" fill="#78211E"/>
    <circle cx="${cx}" cy="${cy + r*0.8}" r="1.7" fill="#BB9771"/>
    <path d="M${cx} ${cy - r + 1} l-4 -4 3 1 1 -3 1 3 3 -1z" fill="#78211E"/>
  </g>`;
}

function garland(x1, y1, x2, y2, sag = 12) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag;
  return `<g class="garland">
    <path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#4F5842" stroke-width="5" stroke-linecap="round"/>
    <path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#616852" stroke-width="2.5" stroke-dasharray="4 3"/>
    <circle class="bulb" cx="${x1 + (x2 - x1)*0.22}" cy="${y1 + sag*0.45}" r="2.2" fill="#F2CF8D"/>
    <circle class="bulb" cx="${mx}" cy="${my - 2}" r="2.4" fill="#E8C284" style="animation-delay:.7s"/>
    <circle class="bulb" cx="${x1 + (x2 - x1)*0.78}" cy="${y2 + sag*0.45}" r="2.2" fill="#F2CF8D" style="animation-delay:1.3s"/>
  </g>`;
}

function chimney(x, y, delay) {
  return `<g>
    <rect x="${x}" y="${y}" width="22" height="44" rx="2" fill="#6D2622" stroke="#3B1513" stroke-width="1.4"/>
    <path d="M${x} ${y+10}h22M${x} ${y+20}h22M${x} ${y+30}h22M${x+11} ${y+10}v10M${x+6} ${y+20}v10M${x+16} ${y+20}v10" stroke="#3B1513" stroke-width=".9" opacity=".5"/>
    <path d="M${x-4} ${y+2} Q${x+11} ${y-5} ${x+26} ${y+2} Q${x+24} ${y+8} ${x+11} ${y+7} Q${x-2} ${y+8} ${x-4} ${y+2}Z" fill="url(#snow-shade)"/>
    <circle class="smoke" cx="${x+11}" cy="${y-6}" r="5.5" fill="#D8C8B8" style="animation-delay:${delay}s"/>
    <circle class="smoke" cx="${x+15}" cy="${y-12}" r="7.5" fill="#BEB3AC" style="animation-delay:${delay + 2.3}s"/>
  </g>`;
}

function doorBlock(cx, baseY, doorColor, hasSteps, hasWreath) {
  const dw = 38, dh = 66, x = cx - dw / 2, y = baseY - dh;
  let s = `<g>`;
  // Warm stone surround
  s += `<path d="M${x - 4} ${baseY} V${y + 18} A23 23 0 0 1 ${x + dw + 4} ${y + 18} V${baseY} Z" fill="#442521"/>`;
  // Paneled wooden door
  s += `<path d="M${x} ${baseY} V${y + 19} A19 19 0 0 1 ${x + dw} ${y + 19} V${baseY} Z" fill="${doorColor}" stroke="#261210" stroke-width="1.6"/>`;
  // Inner wood panels
  s += `<rect x="${x + 7}" y="${y + 34}" width="10" height="22" rx="1.5" fill="none" stroke="#BB9771" stroke-width="1" opacity=".5"/>`;
  s += `<rect x="${x + 21}" y="${y + 34}" width="10" height="22" rx="1.5" fill="none" stroke="#BB9771" stroke-width="1" opacity=".5"/>`;
  // Small glowing door pane
  s += `<path class="win" d="M${cx - 8} ${y + 24} A8 8 0 0 1 ${cx + 8} ${y + 24} Z" opacity=".9"/>`;
  // Brass doorknob
  s += `<circle cx="${x + dw - 8}" cy="${y + 42}" r="2.2" fill="#E8C284"/>`;
  if (hasWreath) s += wreath(cx, y + 36, 7.5);
  if (hasSteps) {
    s += `<rect x="${x - 7}" y="${baseY - 5}" width="${dw + 14}" height="6" rx="2" fill="#BEB3AC" stroke="#4A3832" stroke-width="1"/>`;
    s += `<path d="M${x - 8} ${baseY - 5} Q${cx} ${baseY - 8} ${x + dw + 8} ${baseY - 5}Z" fill="#EAE0D5"/>`;
  }
  return s + `</g>`;
}

function plaqueBlock(cx, cy, n) {
  return `<g class="plaque">
    <circle cx="${cx}" cy="${cy}" r="18" fill="#EFE6DA" stroke="#BB9771" stroke-width="2.6"/>
    <circle cx="${cx}" cy="${cy}" r="14.5" fill="none" stroke="#78211E" stroke-width=".9" stroke-dasharray="2 2"/>
    <text x="${cx}" y="${cy + 5.5}" text-anchor="middle" font-size="16" font-weight="600" fill="#78211E" font-family="Cinzel,Georgia,serif">${n}</text>
  </g>
  <g class="mark">
    <!-- Artisanal brass padlock when locked -->
    <g class="mk-lock" transform="translate(${cx + 15},${cy - 18})">
      <circle cx="0" cy="0" r="10" fill="#2A1716" stroke="#BB9771" stroke-width="1.4"/>
      <path d="M-3 -1v-2.5a3 3 0 0 1 6 0V-1" fill="none" stroke="#D8C8B8" stroke-width="1.5"/>
      <rect x="-4.5" y="-1" width="9" height="6.5" rx="1.4" fill="#BB9771"/>
      <circle cx="0" cy="2" r="1" fill="#2A1716"/>
    </g>
    <!-- Artisanal holly badge when opened -->
    <g class="mk-open" transform="translate(${cx + 15},${cy - 18})">
      <circle cx="0" cy="0" r="10" fill="#616852" stroke="#D8C8B8" stroke-width="1.4"/>
      <path d="M-5 1 Q-2 -4 0 0 Q2 -4 5 1 Q2 4 0 2 Q-2 4 -5 1Z" fill="#D8C8B8" opacity=".9"/>
      <circle cx="-1.5" cy="1.2" r="1.5" fill="#78211E"/>
      <circle cx="1.5" cy="1.2" r="1.5" fill="#78211E"/>
      <circle cx="0" cy="-0.8" r="1.5" fill="#78211E"/>
    </g>
  </g>`;
}

function bld(k, g) {
  const n = g.n;
  const pal = PALETTE[(n - 1) % PALETTE.length];
  const W = { wide:256, station:264, cinema:256, post:230, tower:164, big:236, shop:204 }[k] || 196;
  const H = { tower:316, shop:210, big:336, station:246, cinema:248, wide:238 }[k] || 236;
  const roofTop = k === "tower" ? 0 : k === "big" ? 4 : 14;
  const eaveY = k === "tower" ? 104 : k === "big" ? 102 : 84;
  const baseY = H + 68;
  const cx = W / 2;
  let b = "";

  // Chimney positioned organically behind the roof
  if (k !== "cinema" && (n % 3 !== 1 || k === "cottage" || k === "big")) {
    const chX = n % 2 ? W * 0.72 : W * 0.16;
    b += chimney(chX, roofTop + 12, (n % 5) * 0.9);
  }

  // Main facade body with slight hand-drawn taper & stone plinth
  const inset = 12;
  b += `<path d="M${inset + 2} ${eaveY} L${W - inset - 2} ${eaveY} L${W - inset} ${baseY} L${inset} ${baseY} Z" fill="${pal.wall}" stroke="#2B1514" stroke-width="1.8"/>`;
  b += `<path d="M${inset + 2} ${eaveY} L${W - inset - 2} ${eaveY} L${W - inset} ${baseY} L${inset} ${baseY} Z" fill="url(#plaster-tex)"/>`;

  // Stone foundation plinth
  b += `<rect x="${inset - 1}" y="${baseY - 26}" width="${W - inset * 2 + 2}" height="26" rx="2" fill="url(#stone-tex)" stroke="#2E1B18" stroke-width="1.2"/>`;

  // Half-timbered wooden framing on cottages, wide houses & big house
  if (k === "cottage" || k === "wide" || k === "big") {
    const midY = eaveY + (baseY - eaveY) * 0.46;
    b += `<g stroke="#3A1E1A" stroke-width="3.2" opacity=".68">
      <line x1="${inset + 1}" y1="${midY}" x2="${W - inset - 1}" y2="${midY}"/>
      <line x1="${inset + 6}" y1="${eaveY}" x2="${inset + 6}" y2="${baseY - 24}"/>
      <line x1="${W - inset - 6}" y1="${eaveY}" x2="${W - inset - 6}" y2="${baseY - 24}"/>
      <line x1="${inset + 6}" y1="${midY}" x2="${inset + 28}" y2="${eaveY + 4}"/>
      <line x1="${W - inset - 6}" y1="${midY}" x2="${W - inset - 28}" y2="${eaveY + 4}"/>
    </g>`;
  }

  // Organic curved/swayback roofs with sculpted overhanging snowdrifts
  if (k === "tower") {
    // Witch-hat storybook spire roof
    b += `<path d="M${cx} ${roofTop} Q${cx + 12} 54 ${W - 4} ${eaveY + 6} Q${cx} ${eaveY - 4} 4 ${eaveY + 6} Q${cx - 12} 54 ${cx} ${roofTop}Z" fill="url(#roof-shade)" stroke="#240F0E" stroke-width="1.8"/>`;
    b += `<path d="M${cx} ${roofTop} Q${cx + 12} 54 ${W - 4} ${eaveY + 6} Q${W*0.72} ${eaveY - 12} ${cx} ${eaveY - 2} Q${W*0.28} ${eaveY - 10} 4 ${eaveY + 6} Q${cx - 12} 54 ${cx} ${roofTop}Z" fill="url(#snow-shade)" opacity=".92"/>`;
    // Finial star
    b += `<path d="M${cx} ${roofTop - 8}v10" stroke="#BB9771" stroke-width="2"/><circle cx="${cx}" cy="${roofTop - 8}" r="3" fill="#E8C284"/>`;
  } else if (k === "cinema") {
    // Stepped vintage art-deco / storybook gable
    b += `<path d="M6 ${eaveY + 4} L16 ${eaveY - 28} Q${cx} ${roofTop - 6} ${W - 16} ${eaveY - 28} L${W - 6} ${eaveY + 4} Z" fill="url(#roof-shade)" stroke="#240F0E" stroke-width="1.8"/>`;
    b += `<path d="M6 ${eaveY + 4} Q${W*0.25} ${eaveY - 32} ${cx} ${roofTop + 8} Q${W*0.75} ${eaveY - 32} ${W - 6} ${eaveY + 4} Q${W*0.72} ${eaveY - 10} ${cx} ${eaveY - 16} Q${W*0.28} ${eaveY - 10} 6 ${eaveY + 4}Z" fill="url(#snow-shade)"/>`;
  } else {
    // Swayback European cottage / mansard roof
    const peak = roofTop + (k === "shop" ? 14 : 4);
    b += `<path d="M2 ${eaveY + 8} Q${W*0.28} ${peak + 28} ${cx} ${peak} Q${W*0.72} ${peak + 28} ${W - 2} ${eaveY + 8} Q${cx} ${eaveY - 2} 2 ${eaveY + 8}Z" fill="url(#roof-shade)" stroke="#240F0E" stroke-width="1.8"/>`;
    // Thick organic snow blanket with icicle scallops
    b += `<path d="M2 ${eaveY + 8} Q${W*0.28} ${peak + 28} ${cx} ${peak} Q${W*0.72} ${peak + 28} ${W - 2} ${eaveY + 8}
      Q${W*0.84} ${eaveY + 18} ${W*0.68} ${eaveY + 6}
      Q${cx} ${eaveY + 16} ${W*0.32} ${eaveY + 6}
      Q${W*0.16} ${eaveY + 18} 2 ${eaveY + 8}Z" fill="url(#snow-shade)"/>`;
  }

  // Dormer window on wide, station, and big houses
  if (k === "wide" || k === "big") {
    b += `<g>
      <path d="M${cx - 22} ${eaveY - 10} L${cx} ${eaveY - 38} L${cx + 22} ${eaveY - 10} Z" fill="${pal.wall}" stroke="#2B1514" stroke-width="1.5"/>
      <path d="M${cx - 25} ${eaveY - 8} L${cx} ${eaveY - 41} L${cx + 25} ${eaveY - 8}" fill="none" stroke="url(#snow-shade)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle class="win" cx="${cx}" cy="${eaveY - 18}" r="8" stroke="#3B1D1A" stroke-width="1.8"/>
    </g>`;
  }

  // Windows tailored per archetype
  const winY1 = eaveY + 26;
  const winY2 = eaveY + 94;
  if (k === "tower") {
    b += archWindow(cx - 16, winY1, 32, 46, (n % 5) * 0.6, pal.shutter, true);
    b += archWindow(cx - 15, winY2 + 12, 30, 42, (n % 4) * 0.8, null, false);
    // Wrought-iron Juliet balcony
    b += `<path d="M${cx - 26} ${winY1 + 48} H${cx + 26} M${cx - 24} ${winY1 + 36} H${cx + 24} M${cx - 20} ${winY1 + 36}v12 M${cx - 10} ${winY1 + 36}v12 M${cx} ${winY1 + 36}v12 M${cx + 10} ${winY1 + 36}v12 M${cx + 20} ${winY1 + 36}v12" stroke="#261413" stroke-width="1.8"/>`;
  } else if (k === "shop") {
    b += archWindow(30, winY1, 28, 36, (n % 6) * 0.5, pal.shutter, false);
    b += archWindow(W - 58, winY1, 28, 36, (n % 4) * 0.7, pal.shutter, false);
    // Scalloped striped Christmas shop awning
    const awY = baseY - 96;
    b += `<path d="M12 ${awY} H${W - 12} L${W - 4} ${awY + 22} Q${W*0.8} ${awY + 30} ${W*0.66} ${awY + 22} Q${cx} ${awY + 30} ${W*0.34} ${awY + 22} Q${W*0.2} ${awY + 30} 4 ${awY + 22}Z" fill="#EFE6DA" stroke="#3B1A17" stroke-width="1.4"/>`;
    for (let sx = 24; sx < W - 20; sx += 26) {
      b += `<path d="M${sx} ${awY} h12 l3 22 h-14z" fill="#78211E" opacity=".88"/>`;
    }
    // Shopfront glowing display window
    b += `<rect x="26" y="${baseY - 62}" width="46" height="36" rx="4" fill="#2C1A17" stroke="#BB9771" stroke-width="2"/>`;
    b += `<rect class="win" x="29" y="${baseY - 59}" width="40" height="30" rx="2"/>`;
    b += `<path d="M49 ${baseY - 59}v30M29 ${baseY - 44}h40" stroke="#3B1D1A" stroke-width="1.5"/>`;
  } else if (k === "cinema") {
    // Vintage marquee with glowing bulbs
    const mqY = eaveY + 30;
    b += `<rect x="${cx - 72}" y="${mqY}" width="144" height="38" rx="5" fill="#471615" stroke="#BB9771" stroke-width="3"/>`;
    b += `<rect x="${cx - 66}" y="${mqY + 5}" width="132" height="28" rx="3" fill="#78211E" stroke="#E8C284" stroke-width="1"/>`;
    b += `<text x="${cx}" y="${mqY + 24}" text-anchor="middle" fill="#F6DFB0" font-size="16" letter-spacing="3" font-family="Cinzel,Georgia,serif">CINE</text>`;
    for (let bx = cx - 64; bx <= cx + 64; bx += 16) {
      b += `<circle class="bulb" cx="${bx}" cy="${mqY + 2}" r="2.2" fill="#F8E2B4" style="animation-delay:${(bx % 5) * 0.3}s"/>`;
      b += `<circle class="bulb" cx="${bx}" cy="${mqY + 36}" r="2.2" fill="#F8E2B4" style="animation-delay:${(bx % 4) * 0.4}s"/>`;
    }
    // Poster frames flanking entrance
    b += `<rect x="28" y="${baseY - 76}" width="32" height="44" rx="2" fill="#2B1514" stroke="#BB9771" stroke-width="2"/>`;
    b += `<rect class="win" x="32" y="${baseY - 72}" width="24" height="36" rx="1"/>`;
    b += `<rect x="${W - 60}" y="${baseY - 76}" width="32" height="44" rx="2" fill="#2B1514" stroke="#BB9771" stroke-width="2"/>`;
    b += `<rect class="win" x="${W - 56}" y="${baseY - 72}" width="24" height="36" rx="1"/>`;
  } else if (k === "station") {
    // Storybook clock gable
    b += `<circle cx="${cx}" cy="${eaveY - 22}" r="22" fill="#EFE6DA" stroke="#3B1A17" stroke-width="3"/>`;
    b += `<circle cx="${cx}" cy="${eaveY - 22}" r="18" fill="none" stroke="#BB9771" stroke-width="1.2"/>`;
    b += `<path d="M${cx} ${eaveY - 22}v-12M${cx} ${eaveY - 22}l9 5" stroke="#3B1A17" stroke-width="2.2" stroke-linecap="round"/>`;
    b += archWindow(28, winY1 + 12, 34, 48, 0.4, pal.shutter, true);
    b += archWindow(W - 62, winY1 + 12, 34, 48, 1.2, pal.shutter, true);
    b += `<rect x="${cx - 58}" y="${eaveY + 12}" width="116" height="24" rx="3" fill="#3B1A17" stroke="#BB9771" stroke-width="1.8"/>`;
    b += `<text x="${cx}" y="${eaveY + 28}" text-anchor="middle" fill="#EFE6DA" font-size="12" letter-spacing="2.5" font-family="Cinzel,Georgia,serif">ESTACIÓN</text>`;
  } else if (k === "post") {
    b += archWindow(28, winY1 + 10, 30, 42, 0.3, pal.shutter, true);
    b += archWindow(W - 58, winY1 + 10, 30, 42, 1.1, pal.shutter, true);
    b += `<rect x="${cx - 50}" y="${eaveY + 8}" width="100" height="22" rx="3" fill="#616852" stroke="#D8C8B8" stroke-width="1.6"/>`;
    b += `<text x="${cx}" y="${eaveY + 23}" text-anchor="middle" fill="#EFE6DA" font-size="12" letter-spacing="2.5" font-family="Cinzel,Georgia,serif">CORREO</text>`;
    // Vintage burgundy pillar postbox
    b += `<g transform="translate(${W - 48},${baseY - 46})">
      <rect x="0" y="6" width="22" height="40" rx="4" fill="#78211E" stroke="#2E1110" stroke-width="1.5"/>
      <path d="M-2 8 Q11 -4 24 8 Z" fill="#5A1715"/>
      <path d="M-1 6 Q11 -2 23 6 Z" fill="url(#snow-shade)"/>
      <rect x="5" y="15" width="12" height="3" rx="1" fill="#2B1110"/>
    </g>`;
  } else {
    // cottage, wide, big
    const cols = k === "wide" || k === "big" ? 3 : 2;
    const span = W - 56;
    for (let i = 0; i < cols; i++) {
      const wx = 28 + i * (span / cols) + (span / cols - 28) / 2;
      b += archWindow(wx, winY1, 28, 40, ((n * 3 + i) % 7) * 0.45, pal.shutter, i === 1 || cols === 2);
    }
    if (k === "big") {
      b += archWindow(30, winY2 + 24, 30, 42, 0.8, pal.shutter, true);
      b += archWindow(W - 60, winY2 + 24, 30, 42, 1.6, pal.shutter, true);
      b += garland(18, eaveY + 8, W - 18, eaveY + 8, 16);
    } else if (n % 2 === 0) {
      b += garland(20, eaveY + 6, W - 20, eaveY + 6, 12);
    }
  }

  // Door
  const doorX = k === "shop" ? cx + 28 : cx;
  b += doorBlock(doorX, baseY, pal.door, k !== "shop", k !== "cinema");

  // Warm snowbank hugging the base of the building
  b += `<path d="M2 ${baseY + 2} Q${W*0.25} ${baseY - 7} ${cx} ${baseY - 2} Q${W*0.78} ${baseY - 8} ${W - 2} ${baseY + 2} Z" fill="url(#snow-shade)" opacity=".88"/>`;

  // Plaque & artisanal status badge
  const plaqueY = k === "shop" ? baseY - 108 : baseY - 78;
  b += plaqueBlock(cx, plaqueY, n);

  return { w: W, h: baseY + 6, html: svg(W, baseY + 6, b) };
}

// Ornate wrought-iron Victorian streetlamp
function wroughtLamp() {
  const w = 54, h = 166;
  const b = `
    <circle class="lg" cx="27" cy="30" r="34" fill="url(#lamp-halo)"/>
    <!-- Base & fluted post -->
    <path d="M18 164 Q27 156 36 164 Z" fill="#2A1817"/>
    <path d="M22 162 L24 128 H30 L32 162 Z" fill="#2E1B1A"/>
    <rect x="25.2" y="46" width="3.6" height="84" fill="#2A1817"/>
    <!-- Decorative wrought-iron scroll brackets -->
    <path d="M27 56 C16 56 14 44 21 42 M27 56 C38 56 40 44 33 42" fill="none" stroke="#2A1817" stroke-width="2" stroke-linecap="round"/>
    <!-- Tapered lantern glass -->
    <polygon points="19,20 35,20 32,42 22,42" fill="url(#win-glow)" stroke="#2A1817" stroke-width="1.8"/>
    <line x1="27" y1="20" x2="27" y2="42" stroke="#2A1817" stroke-width="1.2"/>
    <!-- Lantern cupola & snow cap -->
    <path d="M16 20 Q27 9 38 20 Z" fill="#2A1817"/>
    <path d="M18 19 Q27 11 36 19 Q27 17 18 19 Z" fill="url(#snow-shade)"/>
    <circle cx="27" cy="10" r="2" fill="#BB9771"/>
  `;
  return { w, h, html: svg(w, h, b) };
}

// Asymmetrical snow-covered pine tree (regular & grand finale tree)
function snowyTree(big) {
  const w = big ? 280 : 108, h = big ? 380 : 154;
  const cx = w / 2;
  let b = "";
  if (big) {
    b += `<circle cx="${cx}" cy="${h * 0.52}" r="145" fill="url(#tree-halo)"/>`;
  }
  // Trunk & snowy base mound
  b += `<path d="M${cx - (big ? 14 : 6)} ${h - 4} L${cx - (big ? 9 : 4)} ${h - (big ? 40 : 18)} H${cx + (big ? 9 : 4)} L${cx + (big ? 14 : 6)} ${h - 4} Z" fill="#3B211A"/>`;
  b += `<ellipse cx="${cx}" cy="${h - 4}" rx="${big ? 58 : 24}" ry="${big ? 10 : 5}" fill="url(#snow-shade)" opacity=".75"/>`;

  const tiers = big ? 7 : 4;
  for (let i = tiers - 1; i >= 0; i--) {
    const t = i / tiers;
    const topY = (big ? 30 : 12) + t * (h - (big ? 105 : 44));
    const botY = topY + (big ? 78 : 42);
    const hw = (big ? 34 : 15) + t * (big ? 94 : 34);
    const skew = (i % 2 ? 1 : -1) * (big ? 5 : 2.5);
    const shade = i % 2 ? "#555D47" : "#444B39";
    // Organic drooping pine boughs
    b += `<path d="M${cx + skew * 0.4} ${topY}
      Q${cx + hw * 0.45} ${topY + (botY - topY) * 0.55} ${cx + hw + skew} ${botY}
      Q${cx + hw * 0.4} ${botY - 10} ${cx} ${botY + 4}
      Q${cx - hw * 0.4} ${botY - 10} ${cx - hw + skew} ${botY}
      Q${cx - hw * 0.45} ${topY + (botY - topY) * 0.55} ${cx + skew * 0.4} ${topY} Z" fill="${shade}" stroke="#2A3024" stroke-width="1.2"/>`;
    // Soft snow resting on branch tips
    b += `<path d="M${cx + skew * 0.4} ${topY + 2}
      Q${cx + hw * 0.45} ${topY + (botY - topY) * 0.45} ${cx + hw * 0.86 + skew} ${botY - 6}
      Q${cx + hw * 0.4} ${botY - 18} ${cx} ${botY - 10}
      Q${cx - hw * 0.4} ${botY - 18} ${cx - hw * 0.86 + skew} ${botY - 6}
      Q${cx - hw * 0.45} ${topY + (botY - topY) * 0.45} ${cx + skew * 0.4} ${topY + 2} Z" fill="url(#snow-shade)" opacity=".72"/>`;

    if (big) {
      // Draped golden garland & warm glowing ornaments
      b += `<path d="M${cx - hw * 0.72} ${botY - 14} Q${cx} ${botY + 2} ${cx + hw * 0.72} ${botY - 16}" fill="none" stroke="#BB9771" stroke-width="1.6" opacity=".75"/>`;
      for (let j = 0; j < 4; j++) {
        const bx = cx + (j - 1.5) * hw * 0.44;
        const by = botY - 10 - Math.abs(j - 1.5) * 4;
        const col = (i + j) % 3 === 0 ? "#78211E" : "#F5D99D";
        b += `<circle class="${col === '#78211E' ? '' : 'bulb'}" cx="${bx}" cy="${by}" r="${col === '#78211E' ? 4.2 : 3.2}" fill="${col}" style="animation-delay:${(i + j) % 5 * 0.4}s"/>`;
      }
    }
  }

  if (big) {
    // 8-pointed golden storybook star
    b += `<g transform="translate(${cx},24)">
      <circle cx="0" cy="0" r="18" fill="url(#lamp-halo)"/>
      <path d="M0-14 L3.2-3.2 L14 0 L3.2 3.2 L0 14 L-3.2 3.2 L-14 0 L-3.2-3.2 Z" fill="#F6DEA9" stroke="#BB9771" stroke-width="1"/>
      <path d="M0-8 L2-2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2-2 Z" fill="#FFF4D6" transform="rotate(45)"/>
    </g>`;
  }
  return { w, h, html: svg(w, h, b) };
}

function buildWorld() {
  const wd = $("#world");
  GIFTS.forEach((g, i) => {
    const o = bld(KIND[i], g);
    const el = document.createElement("button");
    el.className = "place";
    el.setAttribute("aria-label", `Regalo ${g.n}: ${g.title}`);
    el.style.cssText = `width:${o.w}px;height:${o.h}px`;
    el.innerHTML = o.html;
    const it = { el, g, w: o.w, h: o.h, z: 2 + i * SPACING, side: i % 2 ? 1 : -1, click: true };
    el.onclick = () => {
      const d = it.z - camera() + 1;
      if (d > 3.2) {
        scrollTo({ top: (it.z - 1.6) / NCAM * maxScroll(), behavior: "smooth" });
      } else {
        zoomOpen(it);
      }
    };
    wd.append(el);
    items.push(it);
  });

  // Alternating wrought-iron streetlamps & snowy pines along the lane
  for (let z = 1; z < FINAL_Z; z += 0.72) {
    [-1, 1].forEach((sd, k) => {
      const o = ((z * 10) | 0) % 3 === 0 ? snowyTree(false) : wroughtLamp();
      const el = document.createElement("div");
      el.className = "deco";
      el.style.cssText = `width:${o.w}px;height:${o.h}px`;
      el.innerHTML = o.html;
      wd.append(el);
      items.push({ el, w: o.w, h: o.h, z: z + k * 0.34, side: sd * 0.62, deco: true });
    });
  }

  // Grand illuminated Christmas tree at the square
  const t = snowyTree(true);
  const el = document.createElement("div");
  el.className = "deco";
  el.style.cssText = `width:${t.w}px;height:${t.h}px`;
  el.innerHTML = t.html;
  wd.append(el);
  items.push({ el, w: t.w, h: t.h, z: FINAL_Z + 1.1, side: 0, big: 1, deco: true });
  render();
}

const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
const camera = () => Math.max(introC, scrollY / maxScroll() * NCAM);
let tick = false;

function frame() {
  tick = false;
  const vw = innerWidth, vh = innerHeight, c = camera();
  const isMobile = vw < 600;
  const base = isMobile ? Math.min(vw * 0.5, 200) : Math.min(vw * 0.44, 240);
  const spread = isMobile ? 0.31 : 0.27;

  // Gentle depth parallax on sky & hills
  const progress = Math.max(0, Math.min(1, c / NCAM));
  const sky = $("#sky-layer"), hills = $("#hills-layer");
  if (sky) sky.style.transform = `translate3d(0,${progress * -18}px,0)`;
  if (hills) hills.style.transform = `translate3d(0,${progress * 22}px,0) scale(${1 + progress * 0.06})`;

  // Fade out scroll cue once user starts walking
  const hint = $("#scrollHint");
  if (hint && entered && scrollY > 40) hint.classList.add("gone");

  for (const it of items) {
    const d = it.z - c + 1, e = it.el;
    if (d < 0.5 || d > 17) {
      if (e.style.opacity != "0") { e.style.opacity = 0; e.style.visibility = "hidden"; }
      continue;
    }
    const a = Math.min(1, (17 - d) / 5, (d - 0.5) / 0.5);
    const s = (it.big ? base * 1.48 : base) / it.w / d;
    const x = vw / 2 + it.side * vw * spread / d;
    const y = vh * 0.41 + vh * 0.44 / d;
    e.style.visibility = "visible";
    e.style.opacity = a;
    e.style.zIndex = 1000 - Math.round(d * 20);
    e.style.transform = `translate3d(${x - it.w / 2}px,${y - it.h}px,0) scale(${s})`;
  }
}

const req = () => { if (!tick) { tick = true; requestAnimationFrame(frame); } };
addEventListener("scroll", req, { passive: true });
addEventListener("resize", req);

function render() {
  if (!items.length) { buildWorld(); return; }
  items.forEach(it => {
    if (!it.g) return;
    const s = status(it.g);
    it.el.classList.remove("locked", "avail", "opened");
    it.el.classList.add(s);
  });
  const hc = $("#hudCount");
  if (hc && typeof opened !== "undefined") hc.textContent = `${opened.size} / ${GIFTS.length}`;
  req();
}

function enterVillage() {
  entered = true;
  const w = $("#welcome");
  w.classList.add("out");
  document.body.classList.add("go");
  const hud = $("#hud"), hint = $("#scrollHint");
  if (hud) hud.hidden = false;
  if (hint) hint.hidden = false;
  const t0 = performance.now();
  const f = t => {
    const p = Math.min(1, (t - t0) / 2400);
    introC = -2.4 * (1 - (1 - Math.pow(1 - p, 3)));
    req();
    p < 1 ? requestAnimationFrame(f) : (introC = -9, w.hidden = true);
  };
  requestAnimationFrame(f);
}

function zoomOpen(it) {
  const st = $("#stage"), r = it.el.getBoundingClientRect();
  st.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height * 0.7}px`;
  st.style.transition = "transform .55s ease-in,opacity .55s";
  st.style.transform = "scale(2.35)";
  st.style.opacity = 0.2;
  setTimeout(() => {
    openGift(it.g);
    st.style.transition = "none";
    st.style.transform = "";
    st.style.opacity = 1;
  }, 520);
}
