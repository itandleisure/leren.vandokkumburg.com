// Letters overtrekken: de letter staat licht in beeld en het kind trekt hem met de vinger na,
// lijntje voor lijntje. Een groen bolletje met een nummer laat zien waar je begint, een pijltje
// welke kant je op gaat. Overgenomen uit het spel "Letters schrijven" in Games.
//
// Elke letter is een lijst lijntjes (in de volgorde waarin je ze schrijft); elk lijntje is een
// rij punten in een vak van 100 breed en 140 hoog (y = 0 is de bovenkant van de hoofdletter).

const boog = (cx, cy, rx, ry, a0, a1, n = 24) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });

export const LIJNTJES = {
  A: [[[50, 5], [10, 135]], [[50, 5], [90, 135]], [[25, 90], [75, 90]]],
  B: [[[15, 5], [15, 135]], [[15, 5], [52, 5], ...boog(52, 37, 32, 32, -90, 90), [15, 69]], [[15, 69], [56, 69], ...boog(56, 102, 33, 33, -90, 90), [15, 135]]],
  C: [boog(55, 70, 42, 64, -40, -320)],
  D: [[[15, 5], [15, 135]], [[15, 5], [40, 5], ...boog(40, 70, 45, 65, -90, 90), [15, 135]]],
  E: [[[15, 5], [15, 135]], [[15, 5], [85, 5]], [[15, 70], [72, 70]], [[15, 135], [85, 135]]],
  F: [[[15, 5], [15, 135]], [[15, 5], [85, 5]], [[15, 70], [72, 70]]],
  G: [[...boog(55, 70, 42, 64, -40, -315), [85, 80], [55, 80]]],
  H: [[[15, 5], [15, 135]], [[85, 5], [85, 135]], [[15, 70], [85, 70]]],
  I: [[[50, 5], [50, 135]]],
  J: [[[70, 5], [70, 100], ...boog(42, 100, 28, 32, 0, 180)]],
  K: [[[15, 5], [15, 135]], [[85, 5], [15, 78]], [[38, 56], [85, 135]]],
  L: [[[15, 5], [15, 135], [85, 135]]],
  M: [[[10, 135], [10, 5], [50, 85], [90, 5], [90, 135]]],
  N: [[[15, 135], [15, 5], [85, 135], [85, 5]]],
  O: [boog(50, 70, 42, 64, -90, -450, 32)],
  P: [[[15, 5], [15, 135]], [[15, 5], [55, 5], ...boog(55, 38, 33, 33, -90, 90), [15, 71]]],
  Q: [boog(50, 70, 42, 64, -90, -450, 32), [[58, 100], [92, 138]]],
  R: [[[15, 5], [15, 135]], [[15, 5], [55, 5], ...boog(55, 38, 33, 33, -90, 90), [15, 71]], [[45, 71], [88, 135]]],
  S: [[...boog(50, 38, 35, 33, -25, -270), ...boog(50, 103, 37, 32, -90, 155).slice(1)]],
  T: [[[10, 5], [90, 5]], [[50, 5], [50, 135]]],
  U: [[[15, 5], [15, 95], ...boog(50, 95, 35, 40, 180, 0), [85, 5]]],
  V: [[[10, 5], [50, 135], [90, 5]]],
  W: [[[5, 5], [27, 135], [50, 40], [73, 135], [95, 5]]],
  X: [[[12, 5], [88, 135]], [[88, 5], [12, 135]]],
  Y: [[[10, 5], [50, 70]], [[90, 5], [50, 70], [50, 135]]],
  Z: [[[12, 5], [88, 5], [12, 135], [88, 135]]],
};
LIJNTJES["Ñ"] = [...LIJNTJES.N, Array.from({ length: 13 }, (_, i) => [22 + i * 4.7, -20 - 8 * Math.sin((i / 12) * Math.PI * 2)])];

// Per taal: het alfabet op volgorde, hoe je de letter uitspreekt en een woord met plaatje.
export const ALFABET = {
  nl: {
    taal: "nl-NL",
    letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
    namen: { A: "a", B: "bee", C: "cee", D: "dee", E: "ee", F: "ef", G: "gee", H: "haa", I: "ie", J: "jee", K: "kaa", L: "el", M: "em", N: "en", O: "oo", P: "pee", Q: "kuu", R: "er", S: "es", T: "tee", U: "uu", V: "vee", W: "wee", X: "iks", Y: "ypsilon", Z: "zet" },
    van: "van",
    woorden: { A: ["aap", "🐒"], B: ["bal", "⚽"], C: ["cadeau", "🎁"], D: ["dino", "🦖"], E: ["eend", "🦆"], F: ["fiets", "🚲"], G: ["giraf", "🦒"], H: ["huis", "🏠"], I: ["inktvis", "🐙"], J: ["jas", "🧥"], K: ["kat", "🐱"], L: ["leeuw", "🦁"], M: ["maan", "🌙"], N: ["neus", "👃"], O: ["olifant", "🐘"], P: ["paard", "🐴"], Q: ["quiz", "❓"], R: ["raket", "🚀"], S: ["slang", "🐍"], T: ["taart", "🎂"], U: ["uil", "🦉"], V: ["vis", "🐟"], W: ["walvis", "🐳"], X: ["xylofoon", "🎶"], Y: ["yoghurt", "🥣"], Z: ["zon", "☀️"] },
  },
  es: {
    taal: "es-ES",
    letters: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split(""),
    namen: { A: "a", B: "be", C: "ce", D: "de", E: "e", F: "efe", G: "ge", H: "hache", I: "i", J: "jota", K: "ka", L: "ele", M: "eme", N: "ene", "Ñ": "eñe", O: "o", P: "pe", Q: "cu", R: "erre", S: "ese", T: "te", U: "u", V: "uve", W: "uve doble", X: "equis", Y: "ye", Z: "zeta" },
    van: "de",
    woorden: { A: ["abeja", "🐝"], B: ["bebé", "👶"], C: ["casa", "🏠"], D: ["dado", "🎲"], E: ["elefante", "🐘"], F: ["foca", "🦭"], G: ["gato", "🐱"], H: ["hada", "🧚"], I: ["isla", "🏝️"], J: ["jirafa", "🦒"], K: ["kiwi", "🥝"], L: ["luna", "🌙"], M: ["mono", "🐒"], N: ["nube", "☁️"], "Ñ": ["ñu", "🐃"], O: ["oso", "🐻"], P: ["pato", "🦆"], Q: ["queso", "🧀"], R: ["rana", "🐸"], S: ["sol", "☀️"], T: ["toro", "🐂"], U: ["uva", "🍇"], V: ["vaca", "🐄"], W: ["wifi", "📶"], X: ["xilófono", "🎶"], Y: ["yoyó", "🪀"], Z: ["zapato", "👟"] },
  },
};

// Punten om de 2,5 eenheden, zodat de vinger het lijntje stapje voor stapje kan volgen.
function verdeel(punten) {
  const uit = [punten[0]];
  for (let i = 1; i < punten.length; i++) {
    const [ax, ay] = punten[i - 1], [bx, by] = punten[i];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 2.5));
    for (let k = 1; k <= n; k++) uit.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
  }
  return uit;
}

const KLEUREN = ["#e17055", "#0984e3", "#00b894", "#e1a948", "#6c5ce7", "#fd79a8"];
// Het tekenvak: 100 breed, van y = -35 (ruimte voor het golfje van de Ñ) tot 145.
const VAK = { x0: -10, x1: 110, y0: -35, y1: 150 };

// Zet het overtrekken op een <canvas>. `bijStap(nr)` na elk lijntje, `klaar()` als de letter af is.
// Geeft een functie terug die alles weer opruimt.
export function overtrek(canvas, letter, { bijStap = () => {}, klaar = () => {}, tik = () => {} } = {}) {
  const lijnen = (LIJNTJES[letter] || []).map(verdeel);
  const ctx = canvas.getContext("2d");
  let nr = 0, stand = 0, af = false, spoor = [], t = 0, raf = 0, B = 0, H = 0;

  function maat() {
    const r = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    B = r.width; H = r.height;
    canvas.width = Math.round(B * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function geo() {
    const s = Math.min(B / (VAK.x1 - VAK.x0), H / (VAK.y1 - VAK.y0));
    return { s, ox: (B - 100 * s) / 2, oy: (H - (VAK.y1 - VAK.y0) * s) / 2 - VAK.y0 * s };
  }
  const P = (g, p) => [g.ox + p[0] * g.s, g.oy + p[1] * g.s];
  function pad(g, punten, tot) {
    ctx.beginPath();
    const n = tot == null ? punten.length : tot + 1;
    for (let i = 0; i < n; i++) { const [a, b] = P(g, punten[i]); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }
    if (n === 1) { const [a, b] = P(g, punten[0]); ctx.lineTo(a + 0.1, b); }
    ctx.stroke();
  }

  function teken() {
    const g = geo();
    ctx.clearRect(0, 0, B, H);
    // schrijflijnen: bovenlijn, stippellijn in het midden, onderlijn
    ctx.strokeStyle = "#dfe6e9"; ctx.lineWidth = 2;
    for (const y of [5, 70, 135]) {
      ctx.setLineDash(y === 70 ? [8, 8] : []);
      const [, yy] = P(g, [0, y]);
      ctx.beginPath(); ctx.moveTo(8, yy); ctx.lineTo(B - 8, yy); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const dik = Math.max(18, 13 * g.s);
    // de letter licht in beeld, met een stippellijn in het midden
    ctx.strokeStyle = "#e6e1f7"; ctx.lineWidth = dik * 1.3;
    lijnen.forEach((l) => pad(g, l));
    ctx.strokeStyle = "#a29bfe"; ctx.lineWidth = Math.max(2, 1.4 * g.s); ctx.setLineDash([2, 10]);
    lijnen.forEach((l) => pad(g, l));
    ctx.setLineDash([]);
    // al getrokken lijntjes in kleur
    ctx.lineWidth = dik;
    for (let i = 0; i < nr; i++) { ctx.strokeStyle = KLEUREN[i % KLEUREN.length]; pad(g, lijnen[i]); }
    if (!af && lijnen[nr]) {
      const l = lijnen[nr];
      ctx.strokeStyle = KLEUREN[nr % KLEUREN.length];
      if (stand > 0) pad(g, l, stand);
      // groen startbolletje met nummer, en een pijltje welke kant op
      const [sx, sy] = P(g, l[stand]), r = Math.max(15, 7 * g.s) * (1 + 0.12 * Math.sin(t * 5));
      ctx.fillStyle = "#00b894"; ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill();
      if (stand === 0) {
        ctx.fillStyle = "#fff"; ctx.font = `800 ${r * 1.1}px Nunito, system-ui, sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(nr + 1, sx, sy + 1);
      }
      if (l.length > 4 && stand < l.length - 2) {
        const k = Math.min(l.length - 1, stand + 8), a = P(g, l[stand]), b = P(g, l[k]);
        const hoek = Math.atan2(b[1] - a[1], b[0] - a[0]), L = r * 1.2;
        ctx.save();
        ctx.translate((a[0] + b[0]) / 2 + Math.cos(hoek) * r * 1.4, (a[1] + b[1]) / 2 + Math.sin(hoek) * r * 1.4);
        ctx.rotate(hoek);
        ctx.fillStyle = "rgba(0,184,148,.85)";
        ctx.beginPath(); ctx.moveTo(L * 0.6, 0); ctx.lineTo(-L * 0.4, -L * 0.5); ctx.lineTo(-L * 0.4, L * 0.5); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }
    if (spoor.length > 1) {
      ctx.strokeStyle = "rgba(9,132,227,.25)"; ctx.lineWidth = 8; ctx.beginPath();
      spoor.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
      ctx.stroke();
    }
  }
  function lus() { t += 1 / 60; teken(); raf = requestAnimationFrame(lus); }

  // Vinger volgen: alleen vooruit langs het huidige lijntje, binnen een marge.
  function volg(e) {
    if (af || !lijnen[nr]) return;
    const r = canvas.getBoundingClientRect(), g = geo();
    const lx = (e.clientX - r.left - g.ox) / g.s, ly = (e.clientY - r.top - g.oy) / g.s;
    const l = lijnen[nr], marge = 17;
    if (l.length <= 2) { if (Math.hypot(lx - l[0][0], ly - l[0][1]) < marge * 1.4) volgende(); return; }
    if (stand === 0 && Math.hypot(lx - l[0][0], ly - l[0][1]) > marge * 1.5) return;
    let beste = -1, bd = 1e9;
    for (let i = stand; i < Math.min(l.length, stand + 14); i++) {
      const d = Math.hypot(lx - l[i][0], ly - l[i][1]);
      if (d < marge && d < bd + 3) { bd = d; beste = i; }
    }
    if (beste > stand) { stand = beste; if (stand % 6 === 0) tik(stand); }
    if (stand >= l.length - 3) volgende();
  }
  function volgende() {
    nr++; stand = 0;
    bijStap(nr);
    if (nr >= lijnen.length) { af = true; spoor = []; klaar(); }
  }

  let neer = false;
  const plek = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const opNeer = (e) => { neer = true; try { canvas.setPointerCapture(e.pointerId); } catch {} spoor = [plek(e)]; volg(e); e.preventDefault(); };
  const opBeweeg = (e) => { if (!neer) return; spoor.push(plek(e)); if (spoor.length > 40) spoor.shift(); volg(e); e.preventDefault(); };
  const opLos = () => { neer = false; spoor = []; };
  canvas.style.touchAction = "none";
  canvas.addEventListener("pointerdown", opNeer);
  canvas.addEventListener("pointermove", opBeweeg);
  canvas.addEventListener("pointerup", opLos);
  canvas.addEventListener("pointercancel", opLos);
  const ro = new ResizeObserver(() => { maat(); teken(); });
  ro.observe(canvas);
  maat();
  lus();

  return () => { cancelAnimationFrame(raf); ro.disconnect(); };
}
