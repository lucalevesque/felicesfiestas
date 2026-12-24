const $ = s => document.querySelector(s), KEY = "olcv-opened";
const esc = t => String(t).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const para = t => esc(t).replace(/\n/g, "<br>");
let opened = new Set();
try { opened = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...opened])); } catch (e) {} };

// Fecha/hora "de pared" en la zona horaria configurada: YYYY-MM-DDTHH:MM
function nowTZ() {
  const p = {};
  new Intl.DateTimeFormat("en-CA", {
    timeZone: CONFIG.timezone,
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date()).forEach(x => p[x.type] = x.value);
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

const isAvail = g => g.n == 24 ? nowTZ() >= g.unlock : (g.n <= CONFIG.availableFromStart || nowTZ() >= g.unlock);
//{const isAvail = () => true;

const status = g => opened.has(g.n) ? "opened" : isAvail(g) ? "avail" : "locked";
const img = (src, cls = "") => `<div class="ph ${cls}"><img src="${src}" alt="" onerror="this.remove()"><span>📷 ${esc(src.split("/").pop())}</span></div>`;
const ext = (u, t) => u ? `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : "";

// Pequeños adornos ilustrados para las escenas de los regalos
const SVG_ORN = {
  divider: `<svg class="orn-div" viewBox="0 0 180 18" width="140" height="14" aria-hidden="true"><path d="M8 9h66M106 9h66" stroke="currentColor" stroke-width=".9" opacity=".45"/><path d="M90 2l2.2 4.8L97 9l-4.8 2.2L90 16l-2.2-4.8L83 9l4.8-2.2z" fill="currentColor" opacity=".8"/></svg>`,
  vinyl: `<svg class="vinyl-svg" viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
    <circle cx="60" cy="60" r="56" fill="#231413" stroke="#BB9771" stroke-width="2"/>
    <circle cx="60" cy="60" r="46" fill="none" stroke="#3D2624" stroke-width="1.2"/>
    <circle cx="60" cy="60" r="36" fill="none" stroke="#3D2624" stroke-width="1.2"/>
    <circle cx="60" cy="60" r="28" fill="none" stroke="#3D2624" stroke-width="1"/>
    <circle cx="60" cy="60" r="20" fill="#78211E" stroke="#E8C284" stroke-width="1.5"/>
    <circle cx="60" cy="60" r="4.5" fill="#EFE6DA"/>
  </svg>`,
  candle: `<svg class="candle-svg" viewBox="0 0 80 96" width="64" height="78" aria-hidden="true">
    <ellipse cx="40" cy="24" rx="22" ry="18" fill="#E8C284" opacity=".25" class="candle-halo"/>
    <path class="flame" d="M40 8 Q47 20 40 30 Q33 20 40 8 Z" fill="#F7DC9E"/>
    <path class="flame" d="M40 15 Q43 22 40 28 Q37 22 40 15 Z" fill="#FFF7DF"/>
    <line x1="40" y1="29" x2="40" y2="35" stroke="#3B1A17" stroke-width="1.5"/>
    <rect x="28" y="35" width="24" height="46" rx="3" fill="#EFE6DA" stroke="#BB9771" stroke-width="1.2"/>
    <path d="M28 40 Q34 45 36 39 Q40 48 44 40 Q48 44 52 39" fill="none" stroke="#D8C8B8" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="40" cy="83" rx="24" ry="5" fill="#BB9771" stroke="#6E4F33" stroke-width="1.2"/>
  </svg>`,
  quill: `<svg class="quill-svg" viewBox="0 0 90 36" width="84" height="32" aria-hidden="true">
    <path d="M8 28 Q34 22 76 6 Q64 20 40 24 Q24 27 8 28 Z" fill="#D8C8B8" opacity=".88"/>
    <path d="M4 30 Q36 22 80 5" fill="none" stroke="#BB9771" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  seal: `<svg class="seal-svg" viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
    <circle cx="24" cy="24" r="20" fill="#78211E" stroke="#531412" stroke-width="2"/>
    <circle cx="24" cy="24" r="14" fill="none" stroke="#BB9771" stroke-width="1.2" opacity=".75"/>
    <path d="M24 15l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z" fill="#E8C284"/>
  </svg>`,
  cookie: `<svg class="cookie-svg" viewBox="0 0 110 86" width="96" height="76" aria-hidden="true">
    <path d="M16 54 C12 28 36 12 55 18 C74 12 98 28 94 54 C91 70 72 72 58 60 C56 58 54 58 52 60 C38 72 19 70 16 54 Z" fill="#C99E6D" stroke="#7A5230" stroke-width="2"/>
    <path d="M55 18 Q55 40 55 58" fill="none" stroke="#8F6138" stroke-width="2" stroke-linecap="round"/>
    <path d="M28 36 Q40 26 52 34" fill="none" stroke="#E8C89B" stroke-width="2.5" opacity=".7" stroke-linecap="round"/>
  </svg>`,
  stamp: `<div class="post-stamp" aria-hidden="true"><span>CORREO</span><b>DIC</b></div>`
};

const R = {
  song: g => `<div class="scene-song">
    <p class="scene-lead">${para(g.text)}</p>
    <div class="vinyl-wrap">${SVG_ORN.vinyl}</div>
    <h3 class="song-title">${esc(g.song)}</h3>
    <p class="song-artist">${esc(g.artist)}</p>
    ${ext(g.url, "Escuchar canción")}
  </div>`,

  photo: g => g.style == "album"
    ? `<div class="album">${g.imgs.map((i, idx) => `<figure style="--rot:${idx % 2 ? 1.4 : -1.4}deg">${img(i.img)}<figcaption>${esc(i.cap)}</figcaption></figure>`).join("")}</div><p class="scene-lead">${para(g.text)}</p>`
    : `<div class="pic ${g.style}">${g.style === "postal" ? SVG_ORN.stamp : ""}${img(g.img)}</div><p class="scene-lead">${para(g.text)}</p>`,

  cross: g => `<div class="scene-parlor">
    <p class="scene-lead">${esc(g.text)}</p>
    <div class="cgrid"></div>
    <ol class="clues">${g.words.map(w => `<li>${esc(w.clue)} <small>(${w.dir == "A" ? "→" : "↓"} ${w.answer.length})</small></li>`).join("")}</ol>
    <button class="btn check">Validar respuestas</button>
    <p class="msg"></p>
  </div>`,

  voucher: g => `<div class="ticket vale">
    <span class="ticket-kicker">VALE ARTESANAL · PUEBLO DE DICIEMBRE</span>
    ${g.img ? img(g.img) : ""}
    <div class="deco-emblem">${g.deco || "✦"}</div>
    <h3>${esc(g.head)}</h3>
    <p>${para(g.text)}</p>
  </div>`,

  link: g => `<div class="scene-link">
    ${g.img ? `<div class="pic frame">${img(g.img)}</div>` : ""}
    <p class="scene-lead">${para(g.text)}</p>
    ${g.embed ? `<iframe src="${esc(g.url)}" loading="lazy"></iframe>` : ""}
    ${ext(g.url, "Abrir sorpresa")}
  </div>`,

  notes: g => `<div class="notes">${g.items.map((t, i) => `<div class="note" style="--r:${i % 2 ? 1.2 : -1.2}deg"><span class="note-num">${i + 1}</span><div>${para(t)}</div></div>`).join("")}</div>`,

  movies: g => `<div class="scene-cinema">
    <span class="marquee-tag">FUNCIÓN DE DICIEMBRE · CINE DEL PUEBLO</span>
    <p class="scene-lead">${para(g.text)}</p>
    <div class="movies">${g.movies.map(m => `<article class="movie-card">${img(m.img, "poster")}<b>${esc(m.title)}</b><small>${esc(m.desc)}</small>${ext(m.url, "Ver")}</article>`).join("")}</div>
  </div>`,

  recipe: g => `<div class="scene-recipe">
    <span class="recipe-kicker">RECETARIO DE INVIERNO</span>
    ${img(g.img)}
    <h3>${esc(g.name)}</h3>
    <p class="scene-lead">${para(g.text)}</p>
    <div class="recipe-cols">
      <div><h4>Ingredientes</h4><ul>${g.ingredients.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>
      <div><h4>Preparación</h4><ol>${g.steps.map(i => `<li>${esc(i)}</li>`).join("")}</ol></div>
    </div>
  </div>`,

scene: g => `<div class="scene-film">
    <div class="filmstrip">${
      g.vid
        ? `<video src="${esc(g.vid)}" controls playsinline preload="metadata"></video>`
        : img(g.img)
    }</div>
    <h3>${esc(g.name)}</h3>
    <p class="scene-lead">${para(g.text)}</p>
    ${ext(g.url, "Ver escena")}
  </div>`,

  sudoku: g => `<div class="scene-parlor">
    <p class="scene-lead">${esc(g.text)}</p>
    <div class="sgrid"></div>
    <button class="btn check">Validar tablero</button>
    <p class="msg"></p>
  </div>`,

  poem: g => `<div class="night">
    <div class="candle">${SVG_ORN.candle}</div>
    <div class="paper poem-paper">${para(g.text)}</div>
    <div class="quill">${SVG_ORN.quill}</div>
  </div>`,

  ticket: g => `<div class="ticket rail-ticket">
    <span class="ticket-kicker">ESTACIÓN DEL PUEBLO · BOLETO PARA DOS</span>
    <h3>${esc(g.dest)}</h3>
    <p class="rail-phrase">${esc(g.phrase)}</p>
    <div class="stub">${esc(g.date)}</div>
  </div>
  <button class="btn" onclick="window.print()">Imprimir boleto</button>`,

 fortune: g => `<div class="scene-fortune">
    <div id="cookie" class="cookie" role="button" tabindex="0">
      ${SVG_ORN.cookie}
      <small>Tocá para abrir tu predicción</small>
    </div>
    <div id="slip" class="paper fortune-slip" hidden>
      <p class="fortune-text">${para(g.text)}</p>
      ${(g.imgs || g.vid) ? `
        <div class="baby-keepsake">
          <div class="baby-banner" aria-hidden="true">☁️ ✦ 🧸 ✦ ☁️</div>
          ${g.imgs ? `
            <div class="baby-photos">
              ${g.imgs.map((src, i) => `
                <figure class="baby-polaroid" style="--r:${i % 2 ? 2.5 : -2.5}deg">
                  <span class="baby-tape" aria-hidden="true"></span>
                  ${img(src)}
                </figure>
              `).join("")}
            </div>
          ` : ""}
          ${g.vid ? `
            <div class="baby-video-box">
              <div class="baby-video-frame">
                <video src="${esc(g.vid)}" controls playsinline preload="metadata"></video>
              </div>
              ${g.vidCaption ? `<p class="baby-caption">🍼 ${esc(g.vidCaption)} ✨</p>` : ""}
            </div>
          ` : ""}
        </div>
      ` : ""}
    </div>
  </div>`,

  letter: g => `<div class="paper letter">
    <div class="letter-crest">${SVG_ORN.seal}</div>
    ${para(g.text)}
  </div>`,

envelope: g => `<div id="env" class="env" role="button" tabindex="0" aria-label="Abrir sobre de Navidad">
    <div class="flap"></div>
    <div class="env-seal">${SVG_ORN.seal}</div>
    <span class="env-hint">Tocá el sello para abrir</span>
  </div>
  <div id="fin" class="paper letter final-letter" hidden>
    ${para(g.text)}
    ${g.img ? `<div class="final-ring">${img(g.img)}</div>` : ""}
  </div>`
};

function openGift(g) {
  const s = status(g);
  if (s == "locked") {
    show(`<div class="locked-scene">
      <div class="locked-emblem">✦</div>
      <h3>Todavía no es el momento</h3>
      ${SVG_ORN.divider}
      <p>Esta casita iluminará sus ventanas el <strong>${g.unlock.slice(8, 10)} de diciembre${g.n == 24 ? " a las 00:00" : ""}</strong>. Volvé entonces.</p>
    </div>`, { type: "locked", n: g.n });
    return;
  }
  opened.add(g.n);
  save();
  show(`<header class="scene-head">
    <span class="scene-day">Día ${g.n} de diciembre</span>
    <h2>${esc(g.title)}</h2>
    ${SVG_ORN.divider}
  </header>${R[g.type](g)}`, g);
  render();
}
function show(html, g) {
  $("#content").innerHTML = html;
  $("#modal").hidden = false;
  $(".panel").scrollTop = 0;
  $(".panel").dataset.t = g ? g.type : "";
  if (!g || g.type === "locked") return;
  const c = $("#content");
  if (g.type == "cross") initCross(c, g);
  if (g.type == "sudoku") initSudoku(c, g);
  if (g.booking) {
    const saved = localStorage.getItem("olcv-cena-fecha") || "";
    const box = document.createElement("div");
    box.className = "booking-box";
    box.innerHTML = `
      <label for="cenaDt">Elegí fecha y hora:</label>
      <input type="datetime-local" id="cenaDt" value="${saved}">
      <button type="button" class="btn-save-dt">Agendar</button>
      <p class="dt-msg">${saved ? "Agendado para: " + saved.replace("T", " a las ") + " hs" : ""}</p>
    `;
    box.querySelector(".btn-save-dt").onclick = () => {
      const val = box.querySelector("#cenaDt").value;
      if (!val) return;
      localStorage.setItem("olcv-cena-fecha", val);
      box.querySelector(".dt-msg").textContent = "Agendado para: " + val.replace("T", " a las ") + " hs ✨ (¡mandame captura!)";
    };
    (c.querySelector(".vale") || c).appendChild(box);
  }
  const rev = (a, b) => {
    const x = $(a);
    if (!x) return;
    const f = () => { x.classList.add("open"); $(b).hidden = false; };
    x.onclick = f;
    x.onkeydown = e => (e.key == "Enter" || e.key == " ") && (e.preventDefault(), f());
  };
  rev("#cookie", "#slip");
  rev("#env", "#fin");
}

$("#wTitle").textContent = CONFIG.welcomeTitle;
$("#wText").textContent = CONFIG.welcomeText;
$("#enter").onclick = enterVillage;
const closeModal = () => {
  $("#modal").querySelectorAll("video").forEach(v => v.pause());
  $("#modal").hidden = true;
};
$("#back").onclick = closeModal;
$("#modal").onclick = e => { if (e.target.id == "modal") closeModal(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#modal").hidden) $("#modal").hidden = true; });

if (CONFIG.musicUrl) {
  const a = new Audio(CONFIG.musicUrl);
  a.loop = true;
  const m = $("#music");
  m.hidden = false;
  m.onclick = () => {
    if (a.paused) { a.play(); m.textContent = "♪ Pausar"; }
    else { a.pause(); m.textContent = "♪ Música"; }
  };
}

setInterval(render, 60000);
render();

// Nieve ambiental en 3 planos de profundidad (lejos, medio y primer plano suave)
(() => {
  const c = $("#snow"), x = c.getContext("2d");
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  let flakes = [];
  const rs = () => {
    c.width = innerWidth;
    c.height = innerHeight;
    const count = Math.min(95, Math.max(40, (innerWidth / 12) | 0));
    flakes = Array.from({ length: count }, () => {
      const depth = Math.random(); // 0 = far, 1 = near
      return {
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        r: 0.9 + depth * 2.4,
        v: 0.25 + depth * 0.75,
        drift: 0.15 + depth * 0.35,
        phase: Math.random() * Math.PI * 2,
        a: 0.35 + depth * 0.5
      };
    });
  };
  rs();
  addEventListener("resize", rs);
  (function tick() {
    x.clearRect(0, 0, c.width, c.height);
    for (const p of flakes) {
      p.y += p.v;
      p.x += Math.sin(p.y / 48 + p.phase) * p.drift;
      if (p.y > c.height + 6) { p.y = -6; p.x = Math.random() * c.width; }
      if (p.x > c.width + 6) p.x = -6;
      if (p.x < -6) p.x = c.width + 6;
      x.fillStyle = `rgba(235, 224, 212, ${p.a})`;
      x.beginPath();
      x.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      x.fill();
    }
    requestAnimationFrame(tick);
  })();
})();
