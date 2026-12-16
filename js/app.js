import { NIVEAUS, NIVELES_ES as NIVELES_BASIS, ALBUMS, BONUS_MINUTEN } from "./woorden.js";
import * as opslag from "./opslag.js";
import * as sync from "./sync.js";
import { spreek, spreekReeks, spreekTweeKeer, kanSpreken, wachtOpStem } from "./spraak.js";
import { hakNL, silabasES } from "./hakken.js";
import { KLANKEN, KLANK_NIVEAUS, SILABAS as SILABAS_BASIS, SILABA_NIVEAUS as SILABA_BASIS, SILABARIO } from "./klanken.js";
import { ES_WOORDEN, ES_LEESWOORDEN, bouwNivelesES, bouwSilabas } from "./es-woorden.js";
import { ALFABET, overtrek } from "./overtrekken.js";
import { abrirLectura, lecturaSub } from "./leesroute.js";
import { LECCIONES } from "./lectura.js";
import { abrirInfantil, infantilSub, AANTAL_PASOS, pasoTitel } from "./infantil.js";
import * as leerstof from "./instellingen.js";
import { VOOR } from "./catalogus.js";
import { toonLeerstof } from "./leerstof-beheer.js";
import { REKEN_NIVEAUS, maakSom, maakTelvraag, startNiveau, tafelOpties } from "./rekenen.js";
import { openRekenmachine, REKENMACHINE_ICOON } from "./rekenmachine.js";
import { maakTelraam } from "./telraam.js";
import { openCijferen } from "./cijferen.js";
import { openKlok, KLOK_ICOON } from "./klok.js";
import { lof } from "./lof.js";
import { tekenIcoon, tegelKleur, knopIcoon } from "./iconen.js";

const app = document.getElementById("app");

// ---------- hulpjes ----------
const schud = (lijst) => {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const willekeurig = (lijst) => lijst[Math.floor(Math.random() * lijst.length)];
// Versienummer: ophogen bij elke wijziging die live gaat (staat onderaan het beginscherm).
export const VERSIE = 69;

// Sterren in het huidige stickerboek, bijv. "23/160" (10 per sticker, 16 stickers per boek).
// Hoeveel sterren per sticker en stickers per boek kiest een ouder per kind (Leerstof per kind).
const perSticker = () => leerstof.stickerboek().sterren;
const sterTeller = (v) => `${Math.min(v.stickers.length, albumVan(v).stickers.length) * perSticker() + (v.sterren % perSticker())}/${albumVan(v).stickers.length * perSticker()}`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---------- leerlijnen voor lezen ----------
// Nederlands volgt de groepen, Spaans de cursos (zie docs/LEERLIJN.md).
// Spaans: de niveaus en sílabas worden aangevuld uit de grote woordenbank (es-woorden.js).
const NIVELES_ES = bouwNivelesES(NIVELES_BASIS);
const SILABAS = bouwSilabas(SILABAS_BASIS);
const SILABA_NIVEAUS = [
  SILABA_BASIS[0],
  { ...SILABA_BASIS[1], letters: Object.keys(SILABAS).filter((s) => SILABAS[s].length >= 4 || SILABA_BASIS[1].letters.includes(s)) },
  { nr: 3, naam: "Muchas sílabas", keuzes: 4, letters: Object.keys(SILABAS).filter((s) => SILABAS[s].length >= 3) },
];

// Spaanse woorden die dit kind kort geleden zag, over alle spellen heen, zodat ze niet steeds terugkomen.
const RECENT_ES_MAX = 150;
const recentSleutel = (kindId) => `leren.recentES.${kindId}`;
function recentES(kindId) {
  try { return JSON.parse(localStorage.getItem(recentSleutel(kindId))) || []; } catch { return []; }
}
function zagES(kindId, woord) {
  const lijst = recentES(kindId).filter((w) => w !== woord);
  lijst.push(woord);
  try { localStorage.setItem(recentSleutel(kindId), JSON.stringify(lijst.slice(-RECENT_ES_MAX))); } catch {}
}
// Kies uit `items` iets wat niet recent was; lukt dat niet, dan het langst geleden geziene.
function kiesVers(items, sleutel, recent) {
  const r = new Map(recent.map((w, i) => [w, i]));
  const vers = items.filter((i) => !r.has(sleutel(i)));
  if (vers.length) return willekeurig(vers);
  return [...items].sort((a, b) => r.get(sleutel(a)) - r.get(sleutel(b)))[0];
}

const LIJNEN = {
  nl: { id: "nl", niveaus: NIVEAUS, taal: "nl-NL" },
  es: { id: "es", niveaus: NIVELES_ES, taal: "es-ES" },
};
const OMHOOG_NA = 15; // pas na 15 vragen kijken of het niveau omhoog kan…
const OMHOOG_GOED = 13; // …en dan moeten er 13 in één keer goed zijn

// Spel-id per leerlijn, voor de niveaugrenzen die een ouder per kind kan kiezen (instellingen.js).
const LEES_SPEL = { nl: "lees", es: "leer" };
const leesGrens = (lijnId, nr) => leerstof.begrens(LEES_SPEL[lijnId], LIJNEN[lijnId].niveaus.length, nr);
function leesStand(kindId, lijnId) {
  const st = opslag.voortgang(kindId).lezen?.[lijnId] || { niveau: null, geschiedenis: [] };
  return { ...st, niveau: leesGrens(lijnId, st.niveau) };
}
function zetLeesStand(kindId, lijnId, stand) {
  const lezen = { ...(opslag.voortgang(kindId).lezen || {}) };
  lezen[lijnId] = { ...leesStand(kindId, lijnId), ...stand };
  lezen[lijnId].niveau = leesGrens(lijnId, lezen[lijnId].niveau);
  opslag.wijzigVoortgang(kindId, { lezen });
}
const niveauVan = (lijnId, nr) => LIJNEN[lijnId].niveaus.find((n) => n.nr === nr);

// Uitleg in het Nederlands en het Spaans, elk met een vlaggetje ervoor.
function tweetalig(nl, es, klasse = "opdracht") {
  return `<div class="tweetalig ${klasse}"><p>🇳🇱 ${nl}</p><p class="es">🇪🇸 ${es}</p></div>`;
}
// Alleen de Spaanse regel, onder een Nederlandse kop.
const esOnder = (tekst) => `<p class="ondertitel">🇪🇸 ${tekst}</p>`;

// Vlag-emoji (🇳🇱 🇪🇸) toont niet elk apparaat (Windows laat bijv. alleen letters zien); daarom kleine SVG-vlaggen.
const VLAG_SVG = {
  "🇳🇱": '<svg class="vlag" viewBox="0 0 9 6" role="img" aria-label="Nederlands"><rect width="9" height="2" fill="#AE1C28"/><rect y="2" width="9" height="2" fill="#fff"/><rect y="4" width="9" height="2" fill="#21468B"/></svg>',
  "🇪🇸": '<svg class="vlag" viewBox="0 0 9 6" role="img" aria-label="Español"><rect width="9" height="6" fill="#AA151B"/><rect y="1.5" width="9" height="3" fill="#F1BF00"/></svg>',
};
const vlaggen = (html) => String(html).replace(/🇳🇱|🇪🇸/g, (v) => VLAG_SVG[v]);

// Spellen met een animatie (zoals overtrekken) zetten hier hun opruimfunctie neer.
let opruimen = null;
function toon(html) {
  if (opruimen) { opruimen(); opruimen = null; }
  app.innerHTML = vlaggen(html);
  window.scrollTo(0, 0);
}

function melding(html, ms = 1800) {
  const el = document.createElement("div");
  el.className = "melding";
  el.innerHTML = vlaggen(html);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

// ---------- geen inlog ----------
// Leren gebruikt de inlog van familie.vandokkumburg.com: iedereen speelt met zijn eigen account.
function schermGeenInlog() {
  toon(`
    <h1>📖 Leren</h1>
    ${tweetalig("Log eerst in via de familiepagina.", "Primero inicia sesión en la página de la familia.", "uitleg")}
    <a class="groot" href="https://familie.vandokkumburg.com/?terug=${encodeURIComponent(location.href)}">🏠 Naar inloggen</a>
    ${versieRegel()}
  `);
  koppelUpdates();
}

// ---------- vakken en spellen ----------
// Elk vak is een blokje met spellen. Een nieuw vak of spel toevoegen = hier
// een regel bijzetten en een functie schrijven die het spel start.
// `sub` mag een functie zijn die de voortgang krijgt; `jongEerst` zet een spel
// bovenaan bij kinderen onder de 6.
const leesSpel = (lijnId, id, titel, icoon) => ({
  id,
  titel,
  icoon,
  sub: (v) => {
    const nr = leesGrens(lijnId, v.lezen?.[lijnId]?.niveau);
    const n = nr && niveauVan(lijnId, nr);
    return n ? `${n.groep} · ${n.naam}` : "Begin met een korte test";
  },
  start: (kindId) => (leesStand(kindId, lijnId).niveau ? speelLezen(kindId, lijnId) : startToets(kindId, lijnId)),
  niveaus: {
    lijst: LIJNEN[lijnId].niveaus.map((n) => ({ nr: n.nr, label: `${n.groep} · ${n.naam}`, uitleg: n.uitleg })),
    huidig: (kindId) => leesStand(kindId, lijnId).niveau,
    kies: (kindId, nr) => zetLeesStand(kindId, lijnId, { niveau: nr, geschiedenis: [] }),
    toets: (kindId) => startToets(kindId, lijnId),
  },
});

const VAKKEN = [
  {
    id: "nl",
    titel: "Nederlands",
    icoon: "🇳🇱",
    spellen: [
      leesSpel("nl", "lees", "Lees het woord", "📖"),
      {
        id: "klank",
        titel: "Klankenspel",
        icoon: "🔤",
        sub: () => "groep 1-2 · Met welke letter begint het?",
        jongEerst: true,
        start: (kindId) => speelKlanken(kindId, "nl"),
      },
      {
        id: "nl-overtrekken",
        titel: "Letters overtrekken",
        icoon: "✏️",
        sub: () => "Trek het alfabet na met je vinger",
        jongEerst: true,
        start: (kindId) => lettersKiezen(kindId, "nl"),
      },
    ],
  },
  {
    id: "es",
    titel: "Spaans",
    icoon: "🇪🇸",
    spellen: [
      {
        id: "es-infantil",
        titel: "Mis primeras letras",
        icoon: "🐣",
        sub: (v) => infantilSub(v),
        jongEerst: true,
        start: (kindId) => abrirInfantil({
          kindId, app, toon, esc, spreek, spreekReeks, geefSter, tweetalig, opslag, piep, klap,
          naam: opslag.kind(kindId)?.naam, esOuder: magSchuiven(), terug: () => terugNaarVak(kindId),
          zetOpruimen: (fn) => (opruimen = fn),
        }),
      },
      {
        id: "es-lectura",
        titel: "Aprende a leer",
        icoon: "📚",
        sub: (v) => lecturaSub(v),
        start: (kindId) => abrirLectura({ kindId, app, toon, esc, spreek, spreekReeks, geefSter, melding, tweetalig, opslag, esOuder: magSchuiven(), terug: () => terugNaarVak(kindId) }),
      },
      leesSpel("es", "leer", "Leer la palabra", "📖"),
      {
        id: "silabas",
        titel: "Sílabas",
        icoon: "🔤",
        sub: () => "Infantil · ¿Con qué sílaba empieza?",
        jongEerst: true,
        start: (kindId) => speelKlanken(kindId, "es"),
      },
      {
        id: "silabario",
        titel: "MA ME MI MO MU",
        icoon: "🔠",
        sub: () => "Infantil · Escucha y toca la sílaba",
        jongEerst: true,
        start: (kindId) => silabarioKiezen(kindId),
      },
      {
        id: "palmadas",
        titel: "Palmadas",
        icoon: "👏",
        sub: () => "Infantil · Klap het woord in stukjes",
        jongEerst: true,
        start: (kindId) => speelPalmadas(kindId),
      },
      {
        id: "es-overtrekken",
        titel: "Letras",
        icoon: "✏️",
        sub: () => "Repasa el abecedario con el dedo",
        jongEerst: true,
        start: (kindId) => lettersKiezen(kindId, "es"),
      },
      {
        id: "es-woordjes",
        titel: "Woordjes",
        icoon: "🗣️",
        sub: () => "Hoor het Spaanse woord en kies het plaatje",
        start: (kindId) => speelSpaans(kindId),
      },
    ],
  },
  {
    id: "reken",
    titel: "Rekenen",
    icoon: "🔢",
    spellen: [
      {
        id: "tellen",
        titel: "Tellen",
        icoon: "🍎",
        sub: () => "groep 1-2 · Infantil · Hoeveel zie je er?",
        jongEerst: true,
        start: (kindId) => speelTellen(kindId),
      },
      {
        id: "sommen",
        titel: "Sommen",
        icoon: "➕",
        sub: (v) => {
          const n = REKEN_NIVEAUS.find((x) => x.nr === rekenGrens(v.rekenNiveau));
          return n ? `${n.groep} · ${n.curso} · ${n.naam}` : "Plus, min, keer en delen";
        },
        start: (kindId) => speelSommen(kindId),
        niveaus: {
          lijst: REKEN_NIVEAUS.map((n) => ({ nr: n.nr, label: `${n.groep} · ${n.curso} · ${n.naam}`, uitleg: n.es })),
          huidig: (kindId) => rekenGrens(opslag.voortgang(kindId).rekenNiveau),
          kies: (kindId, nr) => opslag.wijzigVoortgang(kindId, { rekenNiveau: nr, rekenGeschiedenis: [] }),
        },
      },
      {
        id: "tafels",
        titel: "Tafels",
        icoon: "✖️",
        sub: () => "Kies een tafel en zie hem groeien: 0×6, 1×6 … 10×6",
        start: (kindId) => tafelsKiezen(kindId),
      },
      {
        id: "telraam",
        titel: "Telraam",
        icoon: "🧮",
        sub: () => "Kralen schuiven: plus en min met rijen van 10",
        start: (kindId) => telraamMenu(kindId),
      },
      {
        id: "cijferen",
        titel: "Onder elkaar",
        icoon: "🧾",
        sub: () => "Cijferend aftrekken (lenen) en optellen (onthouden)",
        start: (kindId) => openCijferen({
          app, toon, piep, tweetalig, terug: () => terugNaarVak(kindId),
          geefSter: () => geefSter(kindId), sterren: () => sterTeller(opslag.voortgang(kindId)),
          zetOpruimen: (fn) => (opruimen = fn),
        }),
      },
      {
        id: "klok",
        titel: "Klokkijken",
        icoon: KLOK_ICOON,
        sub: () => "Hoe laat is het? · ¿Qué hora es?",
        start: (kindId) => openKlok({
          kindId, app, toon, esc, spreek, spreekReeks, wachtOpStem, piep, opslag, tweetalig,
          geefSter: () => geefSter(kindId), sterren: () => sterTeller(opslag.voortgang(kindId)), terug: () => terugNaarVak(kindId),
        }),
      },
      {
        id: "rekenrace",
        titel: "Rekenrace",
        icoon: "🏁",
        sub: () => "Zo veel mogelijk sommen in 60 seconden",
        start: (kindId) => rekenraceMenu(kindId),
      },
      {
        id: "rekenmachine",
        titel: "Rekenmachine",
        icoon: REKENMACHINE_ICOON,
        sub: () => "Plus, min, keer en delen · Calculadora",
        start: (kindId) => openRekenmachine({ app, toon, piep, terug: () => terugNaarVak(kindId), zetOpruimen: (fn) => (opruimen = fn) }),
      },
    ],
  },
];

// Bij welke fase (Beginner/Gevorderd) elk spel hoort, staat in catalogus.js.
for (const vak of VAKKEN) for (const s of vak.spellen) {
  s.voor = VOOR[s.id] || "beide";
  if (!VOOR[s.id]) console.warn(`Spel ${s.id} staat niet in js/catalogus.js`);
}

let huidigVak = null;
const terugNaarVak = (kindId) => (huidigVak ? schermVak(kindId, huidigVak) : schermMenu(kindId));

// ---------- volgorde van de blokjes (door ouders aan te passen) ----------
// Per apparaat bewaard in localStorage: { menu: ["reken", "nl", ...], reken: ["tafels", ...] }.
// Blokjes die er later bijkomen en nog niet in de bewaarde lijst staan, komen achteraan.
const VOLGORDE_SLEUTEL = "leren.volgorde";
function bewaardeVolgorde(scherm) {
  try { return (JSON.parse(localStorage.getItem(VOLGORDE_SLEUTEL)) || {})[scherm] || null; } catch { return null; }
}
function bewaarVolgorde(scherm, ids) {
  let alles = {};
  try { alles = JSON.parse(localStorage.getItem(VOLGORDE_SLEUTEL)) || {}; } catch {}
  alles[scherm] = ids;
  try { localStorage.setItem(VOLGORDE_SLEUTEL, JSON.stringify(alles)); } catch {}
}
function opVolgorde(scherm, items) {
  const lijst = bewaardeVolgorde(scherm);
  if (!lijst) return items;
  const plek = (id) => { const i = lijst.indexOf(id); return i < 0 ? lijst.length : i; };
  return items.map((x, i) => [x, i]).sort((a, b) => plek(a[0].id) - plek(b[0].id) || a[1] - b[1]).map(([x]) => x);
}
const magSchuiven = () => ingelogd?.rol === "ouder";

// Schuifstand: de kaarten in `bak` kun je verslepen (muis of vinger) of met ◀ ▶ een plekje opschuiven.
// Bij "Klaar" wordt de nieuwe volgorde bewaard en het scherm opnieuw getekend.
function schuifKnop() {
  if (!magSchuiven()) return "";
  return `<button class="link schuifknop" id="schuifknop">${knopIcoon("volgorde")}Volgorde aanpassen</button>`;
}
function koppelSchuiven(scherm, teken) {
  const knop = document.getElementById("schuifknop");
  if (!knop) return;
  const bak = app.querySelector(".spellen");
  knop.onclick = () => {
    if (bak.classList.contains("schuiven")) {
      bewaarVolgorde(scherm, [...bak.querySelectorAll("[data-id]")].map((k) => k.dataset.id));
      melding("✅ Volgorde bewaard", 1200);
      return teken();
    }
    bak.classList.add("schuiven");
    knop.classList.add("klaar");
    knop.textContent = "✓ Klaar, volgorde bewaren";
    knop.insertAdjacentHTML("beforebegin", `<p class="teller schuifuitleg">Sleep de blokjes naar hun plek, of tik op ◀ ▶.</p>`);
    bak.querySelectorAll("[data-id]").forEach((kaart) => {
      kaart.disabled = false;
      kaart.insertAdjacentHTML("afterbegin", `<span class="schuifpijlen"><span class="pijl" data-r="-1">◀</span><span class="pijl" data-r="1">▶</span></span>`);
    });
    bak.addEventListener("click", (e) => {
      const pijl = e.target.closest(".pijl");
      if (!pijl) return;
      const kaart = pijl.closest("[data-id]");
      if (pijl.dataset.r === "-1" && kaart.previousElementSibling) bak.insertBefore(kaart, kaart.previousElementSibling);
      if (pijl.dataset.r === "1" && kaart.nextElementSibling) bak.insertBefore(kaart.nextElementSibling, kaart);
    });
    let sleep = null;
    bak.addEventListener("pointerdown", (e) => {
      const kaart = e.target.closest("[data-id]");
      if (!kaart || e.target.closest(".pijl")) return;
      sleep = kaart;
      kaart.classList.add("sleept");
      kaart.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
    bak.addEventListener("pointermove", (e) => {
      if (!sleep) return;
      const onder = document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.("[data-id]")).find((k) => k && k !== sleep && bak.contains(k));
      if (!onder) return;
      const kaarten = [...bak.children];
      if (kaarten.indexOf(onder) > kaarten.indexOf(sleep)) onder.after(sleep); else onder.before(sleep);
    });
    const los = () => { sleep?.classList.remove("sleept"); sleep = null; };
    bak.addEventListener("pointerup", los);
    bak.addEventListener("pointercancel", los);
  };
}
const inSchuifstand = () => !!app.querySelector(".spellen.schuiven");

// ---------- scherm: voortgang van iedereen (alleen ouders, uit Supabase) ----------
async function schermOverzicht(kindId) {
  toon(`<button class="terug" id="terug">← Terug</button><h1>📊 Voortgang</h1><p class="uitleg">Even ophalen…</p>`);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
  const rijen = await sync.overzicht();
  const tijd = (t) => (t ? new Date(t).toLocaleString("nl-NL", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "nog niet");
  const regel = (label, waarde) => (waarde ? `<p><strong>${label}:</strong> ${waarde}</p>` : "");
  const kaart = (r) => {
    const v = r.data || {};
    const nl = v.lezen?.nl?.niveau && niveauVan("nl", v.lezen.nl.niveau);
    const es = v.lezen?.es?.niveau && niveauVan("es", v.lezen.es.niveau);
    const rk = REKEN_NIVEAUS.find((x) => x.nr === v.rekenNiveau);
    const hecho = v.lectura?.hecho || {};
    const stappen = Object.keys(hecho).length;
    const volgende = LECCIONES.find((l) => !hecho[l.nr]);
    const pasos = v.infantil?.hecho || {};
    const nPasos = Object.keys(pasos).length;
    const volgPaso = Array.from({ length: AANTAL_PASOS }, (_, i) => i + 1).find((nr) => !pasos[nr]);
    const letters = (v.overtrekKlaar?.nl?.length || 0) + (v.overtrekKlaar?.es?.length || 0);
    return `<div class="uitlegvak">
      <h2 style="margin:.2rem 0">${esc(r.naam || "?")} <small style="color:#636e72;font-weight:400">· bijgewerkt ${tijd(r.bijgewerkt)}</small></h2>
      ${r.data ? `
      ${regel("⭐ Sterren", `${v.sterren || 0} · ${v.stickers?.length || 0} stickers in dit boek · ${v.volleBoeken || 0} volle boeken`)}
      ${regel("🐣 Mis primeras letras", nPasos ? `${nPasos} van ${AANTAL_PASOS} stappen${volgPaso ? ` · volgende: ${esc(pasoTitel(volgPaso))}` : " · klaar!"}` : "")}
      ${regel("📚 Aprende a leer", stappen ? `${stappen} van ${LECCIONES.length} stappen${volgende ? ` · volgende: ${esc(volgende.titulo)}` : " · klaar!"}` : "")}
      ${regel("📖 Lees het woord", nl ? `${nl.groep} · ${esc(nl.naam)}` : "")}
      ${regel("📖 Leer la palabra", es ? `${es.groep} · ${esc(es.naam)}` : "")}
      ${regel("➕ Sommen", rk ? `${rk.groep} · ${esc(rk.naam)}` : "")}
      ${regel("✏️ Letters overgetrokken", letters ? `${letters}` : "")}` : `<p>Nog geen voortgang op de server. Die komt zodra ${esc(r.naam || "hij of zij")} Leren opent.</p>`}
    </div>`;
  };
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>📊 Voortgang</h1>
    ${rijen ? rijen.filter((r) => r.rol === "kind" || r.data).map(kaart).join("") : `<p class="uitleg">Kon de voortgang niet ophalen. Is er internet?</p>`}
  `);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
}

// ---------- scherm: leerstof per kind (alleen ouders; zelfde scherm als in Beheer, zie leerstof-beheer.js) ----------
function schermLeerstof(kindId) {
  toon(`<button class="terug" id="terug">← Terug</button><h1>👪 Leerstof per kind</h1><div class="uitlegvak" id="leerstofvak"></div>`);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
  toonLeerstof(document.getElementById("leerstofvak"));
}

// ---------- scherm: vak kiezen ----------
function schermMenu(kindId) {
  huidigVak = null;
  const k = opslag.kind(kindId);
  const v = opslag.voortgang(kindId);
  const vakken = VAKKEN.map((vak) => ({ ...vak, spellen: vak.spellen.filter((s) => leerstof.zichtbaar(vak.id, s)) })).filter((vak) => vak.spellen.length);
  const blokken = opVolgorde("menu", [...vakken, { id: "album" }]);
  const kaarten = blokken.map(
    (vak) => vak.id === "album" ? `
      <button class="spelkaart" id="album" data-id="album" ${tegelKleur("album")}>
        <span class="icoon">${tekenIcoon("album", "🏅")}</span>
        <span class="titel">Stickerboek</span>
        <span class="sub">${albumVan(v).naam} · ${Math.min(v.stickers.length, albumVan(v).stickers.length)} van ${albumVan(v).stickers.length}</span>
      </button>` : `
      <button class="spelkaart vakkaart" data-vak="${vak.id}" data-id="${vak.id}" ${tegelKleur(vak.id)} ${vak.binnenkort ? "disabled" : ""}>
        <span class="icoon">${tekenIcoon(vak.id, vak.icoon)}</span>
        <span class="titel">${vak.titel}</span>
        <span class="sub">${vak.binnenkort ? "Komt binnenkort" : `${vak.spellen.length} ${vak.spellen.length === 1 ? "spel" : "spellen"}`}</span>
      </button>`
  ).join("");
  toon(`
    <a class="terug familie" href="https://familie.vandokkumburg.com/">🏠 Familie</a>
    <h1>${k.avatar} Hoi ${esc(k.naam)}!</h1>
    <p class="teller">⭐ ${sterTeller(v)} in dit stickerboek · ${v.stickers.length} stickers</p>
    ${mijnProfiel(kindId) ? speeltijdRegel() : ""}
    ${tweetalig("Wat wil je leren?", "¿Qué quieres aprender?")}
    <div class="spellen">
      ${kaarten}
    </div>
    ${schuifKnop()}
    ${magSchuiven() ? `<button class="link" id="overzicht">${knopIcoon("voortgang")}Voortgang van de kinderen</button><button class="link" id="leerstof">${knopIcoon("leerstof")}Leerstof per kind</button>` : ""}
    ${versieRegel()}
  `);
  document.getElementById("album").onclick = () => inSchuifstand() || schermAlbum(kindId);
  const ov = document.getElementById("overzicht");
  if (ov) ov.onclick = () => schermOverzicht(kindId);
  const ls = document.getElementById("leerstof");
  if (ls) ls.onclick = () => schermLeerstof(kindId);
  koppelUpdates();
  koppelSchuiven("menu", () => schermMenu(kindId));
  app.querySelectorAll("[data-vak]").forEach((b) => (b.onclick = () => inSchuifstand() || schermVak(kindId, b.dataset.vak)));
}

// ---------- scherm: spellen binnen een vak ----------
function schermVak(kindId, vakId) {
  huidigVak = vakId;
  const k = opslag.kind(kindId);
  const v = opslag.voortgang(kindId);
  const vak = VAKKEN.find((x) => x.id === vakId);
  if (!vak) return schermMenu(kindId);
  let spellen = vak.spellen.filter((s) => leerstof.zichtbaar(vak.id, s));
  if (bewaardeVolgorde(vakId)) spellen = opVolgorde(vakId, spellen);
  else if (k.leeftijd < 6) spellen = [...spellen.filter((s) => s.jongEerst), ...spellen.filter((s) => !s.jongEerst)];
  toon(`
    <button class="terug" id="terug">← Vakken</button>
    <h1>${vak.icoon} ${vak.titel}</h1>
    <p class="teller">⭐ ${sterTeller(v)} in dit stickerboek</p>
    <div class="spellen">
      ${spellen
        .map(
          (s, i) => `
      <button class="spelkaart" data-spel="${s.id}" data-id="${s.id}" ${tegelKleur(s.id, i)}>
        <span class="icoon">${tekenIcoon(s.id, s.icoon)}</span>
        <span class="titel">${s.titel}</span>
        <span class="sub">${s.sub(v)}</span>
      </button>`
        )
        .join("")}
    </div>
    ${schuifKnop()}
    <div class="niveaulinks">
      ${spellen
        .filter((s) => s.niveaus)
        .map((s) => `<button class="link" data-niveaus="${s.id}">${knopIcoon("niveau")}Niveau kiezen: ${s.titel}</button>`)
        .join("")}
    </div>
  `);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
  koppelSchuiven(vakId, () => schermVak(kindId, vakId));
  app.querySelectorAll("[data-spel]").forEach((b) => (b.onclick = () => inSchuifstand() || vak.spellen.find((s) => s.id === b.dataset.spel).start(kindId)));
  app.querySelectorAll("[data-niveaus]").forEach(
    (b) => (b.onclick = () => schermNiveaus(kindId, vakId, vak.spellen.find((s) => s.id === b.dataset.niveaus)))
  );
}

// ---------- scherm: niveau kiezen (voor ouders) ----------
function schermNiveaus(kindId, vakId, spel) {
  const huidig = spel.niveaus.huidig(kindId);
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>${spel.icoon} ${spel.titel}</h1>
    ${tweetalig("Kies een niveau", "Elige un nivel")}
    <div class="niveaulijst">
      ${spel.niveaus.lijst
        .filter((n) => { const g = leerstof.grenzen(spel.id, spel.niveaus.lijst.length); return n.nr >= g.min && n.nr <= g.max; })
        .map(
          (n) => `<button class="niveaukeuze ${n.nr === huidig ? "gekozen" : ""}" data-nr="${n.nr}">
            <strong>${n.nr}. ${n.label}</strong><span>${n.uitleg}</span></button>`
        )
        .join("")}
    </div>
    ${spel.niveaus.toets ? `<button class="link" id="toets">${knopIcoon("toets")}Test opnieuw doen</button>` : ""}
  `);
  document.getElementById("terug").onclick = () => schermVak(kindId, vakId);
  app.querySelectorAll("[data-nr]").forEach(
    (b) =>
      (b.onclick = () => {
        spel.niveaus.kies(kindId, Number(b.dataset.nr));
        schermVak(kindId, vakId);
      })
  );
  const toets = document.getElementById("toets");
  if (toets) toets.onclick = () => spel.niveaus.toets(kindId);
}

// ---------- scherm: stickerboek ----------
// Het album van nu, ingekort tot het aantal stickers per boek dat voor dit kind is ingesteld.
const albumVan = (v) => {
  const a = ALBUMS[(v.boek || 0) % ALBUMS.length];
  return { ...a, stickers: a.stickers.slice(0, leerstof.stickerboek().perBoek) };
};

function schermAlbum(kindId) {
  const v = opslag.voortgang(kindId);
  const album = albumVan(v);
  const vakjes = album.stickers.map((s) => `<div class="vakje ${v.stickers.includes(s) ? "" : "leeg"}">${v.stickers.includes(s) ? s : "?"}</div>`).join("");
  const nog = perSticker() - (v.sterren % perSticker());
  const vol = v.volleBoeken || 0;
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>Stickerboek ${(v.boek || 0) + 1}: ${album.naam}</h1>
    ${esOnder(`Álbum ${(v.boek || 0) + 1}: ${album.es}`)}
    ${tweetalig(
      `${Math.min(v.stickers.length, album.stickers.length)} van ${album.stickers.length} vrijgespeeld · nog ${nog} ⭐ tot je volgende sticker`,
      `${Math.min(v.stickers.length, album.stickers.length)} de ${album.stickers.length} conseguidas · faltan ${nog} ⭐ para la próxima`,
      "teller"
    )}
    ${boekMinuten() ? tweetalig(`Boek vol = ${boekMinuten()} minuten extra spelletjes!`, `Álbum lleno = ¡${boekMinuten()} minutos más de juegos!`, "teller") : ""}
    <div class="album">${vakjes}</div>
    ${vol ? `<p class="teller">🏆 Al ${vol} ${vol === 1 ? "boek" : "boeken"} vol · ${vol} ${vol === 1 ? "álbum lleno" : "álbumes llenos"}</p>` : ""}
  `);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
}

// ---------- een vraag: woord + drie plaatjes ----------
function maakVraag(lijnId, nr, recent, kindId = null) {
  const items = niveauVan(lijnId, nr).items;
  let goed;
  if (lijnId === "es" && kindId) {
    goed = kiesVers(items, (i) => i.nl, [...recentES(kindId), ...recent]);
    zagES(kindId, goed.nl);
  } else {
    const kandidaten = items.filter((i) => !recent.includes(i.nl));
    goed = willekeurig(kandidaten.length ? kandidaten : items);
  }
  const fout = schud(items.filter((i) => i.plaatje !== goed.plaatje)).slice(0, 2);
  return { goed, opties: schud([goed, ...fout]) };
}

// Hakken in stukjes voor het woord dat gelezen moet worden.
// soort "klank" = losse klanken (m-aa-n), "greep" = klankgroepen of sílabas (ap-pel, Eu-ro-pa).
function hakDelen(lijnId, item, zin) {
  if (zin) return null;
  if (lijnId === "es") return { delen: silabasES(item.nl), soort: "greep" };
  const delen = hakNL(item);
  return { delen, soort: item.hak ? "greep" : "klank" };
}

function toonVraag({ kop, vraag, zin = false, flits, onAntwoord, onTerug, taal = "nl-NL", voorlezen = false, hakken = null }) {
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div>${kop}</div>
    </div>
    <div class="woordvak leesvraag">
      <div class="woord ${zin ? "zin" : ""}" id="woord">${esc(vraag.goed.nl)}</div>
      <button class="link verborgen" id="nogeens">👀 Nog eens zien</button>
      ${hakken && hakken.delen.length > 1 ? `<button class="link hakknop" id="hakken">✂️ Hakken en plakken · Separar y juntar</button>` : ""}
    </div>
    ${zin ? tweetalig("Welk plaatje past bij de zin?", "¿Qué dibujo va con la frase?") : tweetalig("Welk plaatje hoort bij het woord?", "¿Qué dibujo va con la palabra?")}
    <div class="opties">
      ${vraag.opties.map((o, i) => `<button class="optie" data-i="${i}">${o.plaatje}</button>`).join("")}
    </div>
    <button class="luisterknop verborgen" id="luister">🔊 Luister</button>
  `);
  document.getElementById("terug").onclick = onTerug;

  const woordEl = document.getElementById("woord");
  const nogEl = document.getElementById("nogeens");
  if (flits) {
    const duur = 1200;
    setTimeout(() => {
      woordEl.classList.add("weg");
      nogEl.classList.remove("verborgen");
    }, duur + (zin ? 1500 : 0));
    nogEl.onclick = () => {
      woordEl.classList.remove("weg");
      nogEl.classList.add("verborgen");
    };
  }

  const hakKnop = document.getElementById("hakken");
  if (hakKnop) hakKnop.onclick = () => hakEnPlak(woordEl, vraag.goed.nl, hakken, taal);

  const luister = document.getElementById("luister");
  luister.onclick = () => spreek(vraag.goed.nl, taal);
  if (voorlezen) {
    luister.classList.remove("verborgen");
    spreek(vraag.goed.nl, taal);
  }

  let eersteKeer = true;
  app.querySelectorAll(".optie").forEach((b) => {
    b.onclick = () => {
      const keuze = vraag.opties[Number(b.dataset.i)];
      if (keuze === vraag.goed) {
        b.classList.add("goed");
        woordEl.classList.remove("weg");
        app.querySelectorAll(".optie").forEach((x) => (x.disabled = true));
        spreek(vraag.goed.nl, taal);
        onAntwoord(eersteKeer);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        woordEl.classList.remove("weg");
        if (kanSpreken()) luister.classList.remove("verborgen");
        if (voorlezen) spreek(vraag.goed.nl, taal);
      }
    };
  });
}

// Laat het woord in stukjes zien (hakken), lees de stukjes voor, en schuif ze daarna
// weer aan elkaar (plakken) terwijl het hele woord klinkt. Tik op een stukje om het te horen.
function hakEnPlak(woordEl, woord, hakken, taal) {
  woordEl.classList.remove("weg", "geplakt");
  woordEl.innerHTML = hakken.delen
    .map((d) => (d === " " ? `<span class="hakspatie"></span>` : `<button class="hakstuk">${esc(d)}</button>`))
    .join("");
  woordEl.classList.add("gehakt");
  woordEl.querySelectorAll(".hakstuk").forEach((b) => (b.onclick = () => spreek(b.textContent, taal)));
  const stukken = hakken.delen.filter((d) => d !== " ");
  // Lettergrepen klinken goed los; losse letters niet altijd, dus dan alleen het hele woord.
  const reeks = hakken.soort === "greep" ? stukken.map((d) => [d, taal]) : [];
  spreekReeks([...reeks, [woord, taal]]);
  const wacht = hakken.soort === "greep" ? 900 * stukken.length + 300 : 1600;
  setTimeout(() => woordEl.classList.add("geplakt"), wacht);
}

// ---------- instaptoets ----------
// Per niveau 3 woorden. Alle 3 goed: door naar het volgende niveau.
// Bij de eerste fout stopt de test en begint het kind op dat niveau.
const TOETS_PER_NIVEAU = 3;

function startToets(kindId, lijnId) {
  const k = opslag.kind(kindId);
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>Even kijken wat je al kunt</h1>
    ${esOnder("Vamos a ver lo que ya sabes")}
    ${tweetalig(
      `${esc(k.naam)}, je krijgt een paar woorden te lezen. Tik op het plaatje dat erbij hoort. Het wordt steeds een beetje moeilijker. Geeft niks als je iets niet weet!`,
      "Vas a leer unas palabras. Toca el dibujo que va con cada palabra. Poco a poco será más difícil. ¡No pasa nada si no sabes alguna!",
      "uitleg"
    )}
    <button class="groot" id="start">Start</button>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  const { min } = leerstof.grenzen(LEES_SPEL[lijnId], LIJNEN[lijnId].niveaus.length);
  document.getElementById("start").onclick = () => toetsVraag(kindId, lijnId, { nr: min, vraagNr: 0, goed: 0, recent: [] });
}

function toetsVraag(kindId, lijnId, t) {
  const lijn = LIJNEN[lijnId];
  const vraag = maakVraag(lijnId, t.nr, t.recent);
  const { min, max } = leerstof.grenzen(LEES_SPEL[lijnId], lijn.niveaus.length);
  const bolletjes = lijn.niveaus.filter((n) => n.nr >= min && n.nr <= max).map((n) => `<span class="bol ${n.nr < t.nr ? "klaar" : n.nr === t.nr ? "nu" : ""}"></span>`).join("");
  toonVraag({
    kop: `<span class="bolletjes">${bolletjes}</span>`,
    vraag,
    hakken: hakDelen(lijnId, vraag.goed, !!niveauVan(lijnId, t.nr).zin),
    zin: !!niveauVan(lijnId, t.nr).zin,
    flits: false,
    taal: lijn.taal,
    onTerug: () => terugNaarVak(kindId),
    onAntwoord: (inEenKeer) => {
      setTimeout(() => {
        if (!inEenKeer) return eindToets(kindId, lijnId, t.nr);
        const s = { ...t, vraagNr: t.vraagNr + 1, goed: t.goed + 1, recent: [...t.recent, vraag.goed.nl] };
        if (s.vraagNr < TOETS_PER_NIVEAU) return toetsVraag(kindId, lijnId, s);
        if (s.nr < leerstof.grenzen(LEES_SPEL[lijnId], lijn.niveaus.length).max) return toetsVraag(kindId, lijnId, { nr: s.nr + 1, vraagNr: 0, goed: 0, recent: [] });
        eindToets(kindId, lijnId, s.nr);
      }, 900);
    },
  });
}

function eindToets(kindId, lijnId, nr) {
  nr = leesGrens(lijnId, nr);
  zetLeesStand(kindId, lijnId, { niveau: nr, geschiedenis: [] });
  const niv = niveauVan(lijnId, nr);
  toon(`
    <h1>🎉 Goed gedaan!</h1>
    ${esOnder("¡Muy bien!")}
    <p class="uitleg">Jij begint bij <strong>niveau ${niv.nr}: ${niv.naam}</strong> (${niv.groep}).<br>${niv.uitleg}.</p>
    <button class="groot" id="spelen">Spelen!</button>
  `);
  document.getElementById("spelen").onclick = () => speelLezen(kindId, lijnId);
}

// ---------- het spel zelf ----------
function speelLezen(kindId, lijnId, recent = []) {
  const v = opslag.voortgang(kindId);
  const lijn = LIJNEN[lijnId];
  const stand = leesStand(kindId, lijnId);
  const niv = niveauVan(lijnId, stand.niveau);
  const flits = !!v.flits && !niv.zin;
  const vraag = maakVraag(lijnId, stand.niveau, recent, kindId);
  toonVraag({
    kop: `<span>${niv.groep} · ${niv.naam} · ⭐ ${sterTeller(v)}</span>
          ${niv.zin ? "" : `<label class="flits"><input type="checkbox" id="flits" ${flits ? "checked" : ""}> ⚡ Flits</label>`}`,
    vraag,
    hakken: hakDelen(lijnId, vraag.goed, !!niv.zin),
    zin: !!niv.zin,
    flits,
    taal: lijn.taal,
    onTerug: () => terugNaarVak(kindId),
    onAntwoord: (inEenKeer) => {
      verwerkAntwoord(kindId, lijnId, inEenKeer);
      setTimeout(() => speelLezen(kindId, lijnId, [...recent, vraag.goed.nl].slice(-6)), 1200);
    },
  });
  const flitsEl = document.getElementById("flits");
  if (flitsEl)
    flitsEl.onchange = (e) => {
      opslag.wijzigVoortgang(kindId, { flits: e.target.checked });
      speelLezen(kindId, lijnId, recent);
    };
}

// Eén ster per goed antwoord (in één keer); elke 10 sterren een sticker.
// Bij elke sticker zie je hoe ver je bent ("3 van 16"). Is het boek vol, dan krijg je
// 15 minuten extra speeltijd in Games en begint er een nieuw boek.
function geefSter(kindId) {
  const v = opslag.voortgang(kindId);
  const sterren = v.sterren + 1;
  opslag.wijzigVoortgang(kindId, { sterren });
  speeltijdGoed(kindId, sterren % perSticker() === 0);
  if (sterren % perSticker() !== 0) return;

  const album = albumVan(v);
  // Heeft een ouder het boek kleiner gemaakt dan wat het kind al had, dan is het boek nu vol.
  const nieuw = album.stickers.find((s) => !v.stickers.includes(s)) || album.stickers[album.stickers.length - 1];
  const stickers = [...v.stickers, nieuw];
  const aantal = stickers.filter((s) => album.stickers.includes(s)).length, totaal = album.stickers.length;

  if (aantal < totaal) {
    opslag.wijzigVoortgang(kindId, { stickers });
    melding(
      `<div class="groot-icoon">${nieuw}</div>Nieuwe sticker!<br><strong>${aantal} van ${totaal}</strong> vrijgespeeld
       <br><small>🇪🇸 ¡${aantal} de ${totaal} conseguidas!</small>`,
      2800
    );
    return;
  }

  // Boek vol: beloning en een nieuw boek
  const boek = (v.boek || 0) + 1;
  opslag.wijzigVoortgang(kindId, { stickers: [], boek, volleBoeken: (v.volleBoeken || 0) + 1 });
  const bonus = mijnProfiel(kindId) && boekMinuten() ? speeltijd.bonus(boekMinuten()) : null;
  feestVolBoek(album, nieuw, ALBUMS[boek % ALBUMS.length], bonus?.stand);
}

function feestVolBoek(oud, laatste, nieuw, stand) {
  const el = document.createElement("div");
  el.className = "feest";
  el.innerHTML = vlaggen(`
    <div class="feestkaart">
      <div class="groot-icoon">🎉${laatste}🎉</div>
      <h2>Je stickerboek is vol!</h2>
      <p class="es">🇪🇸 ¡Tu álbum está lleno!</p>
      ${boekMinuten() ? `<p class="bonus">🎮 +${boekMinuten()} minuten spelletjes</p>
      <p class="es">🇪🇸 +${boekMinuten()} minutos de juegos</p>` : ""}
      ${stand?.beperkt ? `<p>Je hebt nu nog ${minuten(stand.tegoedSec)} speeltijd in Games.</p>` : ""}
      <p>Nieuw boek · Álbum nuevo: <strong>${nieuw.naam}</strong> ${nieuw.stickers.slice(0, 3).join("")}</p>
      <button class="groot" id="feestok">Hoera! · ¡Bien!</button>
    </div>`);
  document.body.appendChild(el);
  [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => piep(f, 0.18), i * 160));
  spreek(boekMinuten() ? `¡Tu álbum está lleno! ${boekMinuten()} minutos más de juegos.` : "¡Tu álbum está lleno!", "es-ES");
  el.querySelector("#feestok").onclick = () => el.remove();
}

// Minuten voor een vol stickerboek: per kind in te stellen in Beheer (familie), anders 15.
const boekMinuten = () => speeltijd?.stand()?.boekMin ?? BONUS_MINUTEN;

// ---------- speeltijd: goede antwoorden leveren extra gameminuten op ----------
// Alleen voor een ingelogd kind dat op zijn eigen profiel speelt. Werkt ook offline.
let speeltijd = null;
async function startSpeeltijd() {
  if (ingelogd?.rol !== "kind" || speeltijd) return;
  try {
    const m = await import("https://familie.vandokkumburg.com/speeltijd.js");
    speeltijd = await m.speeltijd();
    if (speeltijd) speeltijd.op(() => { const el = document.getElementById("speeltijd"); if (el) el.outerHTML = speeltijdRegel(); });
    if (speeltijd) telLeertijd();
  } catch (e) {
    console.warn("Speeltijd niet beschikbaar", e);
  }
}
// Leertijd: elke seconde dat het scherm aan is en het kind de laatste 30 seconden iets heeft gedaan, telt mee.
// Is de leertijd van vandaag af (rooster in Beheer: "Eerst leren"), dan komt de gewone speeltijd vrij.
function telLeertijd() {
  let actief = 0, laatst = Date.now();
  for (const ev of ["pointerdown", "keydown", "touchstart"]) addEventListener(ev, () => (actief = Date.now()), { passive: true, capture: true });
  setInterval(() => {
    const nu = Date.now(), d = Math.min(5, (nu - laatst) / 1000);
    laatst = nu;
    if (document.visibilityState !== "visible" || nu - actief > 30000 || !mijnProfiel(opslag.laatsteKind())) return;
    const voor = speeltijd.stand();
    const na = speeltijd.leer(d);
    if (voor.leerNogSec > 0 && na && na.leerNogSec <= 0) {
      melding(`<div class="groot-icoon">📚✅</div>Je leertijd zit erop!<br>Je mag nu ${na.dagMin} minuten gamen.`, 4000);
      spreek(`Goed gedaan! Je leertijd zit erop. Je mag nu ${na.dagMin} minuten gamen.`);
    }
  }, 1000);
}
const mijnProfiel = (kindId) => speeltijd && ingelogd && opslag.kind(kindId)?.userId === ingelogd.id;
function speeltijdGoed(kindId, ookSticker) {
  if (!mijnProfiel(kindId)) return;
  const r = speeltijd.goed();
  if (!r.beloondMin) return;
  const tekst = r.wasOp ? "Je mag weer gamen!" : `${r.beloondMin} minuten extra speeltijd!`;
  setTimeout(() => {
    melding(`<div class="groot-icoon">🎮</div>+${r.beloondMin} minuten speeltijd!<br>${r.wasOp ? "Je mag weer gamen!" : "Goed gedaan!"}`, 3500);
    spreek(tekst);
  }, ookSticker ? 2600 : 900);
}
const minuten = (sec) => (sec % 60 ? `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` : `${sec / 60} min`);
function speeltijdRegel() {
  const s = speeltijd?.stand();
  if (!s || !s.beperkt) return '<p id="speeltijd" hidden></p>';
  if (s.leerNogSec > 0)
    return `<p id="speeltijd" class="speeltijd op">📚 Eerst nog <b>${minuten(Math.ceil(s.leerNogSec))}</b> leren, dan krijg je ${s.dagMin} minuten speeltijd.`
      + (s.tegoedSec > 0 ? ` Je hebt al ${minuten(s.tegoedSec)} verdiend. <a href="https://familie.vandokkumburg.com/games/">Naar Games</a>` : "") + "</p>";
  const nog = !s.minPerBeloning ? `Vol stickerboek = +${boekMinuten()} min.` : s.maxBereikt ? "Je hebt vandaag alle extra minuten verdiend." : `Nog ${s.nogGoed} goed voor +${s.minPerBeloning} min.`;
  return s.tegoedSec > 0
    ? `<p id="speeltijd" class="speeltijd">🎮 Nog <b>${minuten(s.tegoedSec)}</b> speeltijd · ${nog} <a href="https://familie.vandokkumburg.com/games/">Naar Games</a></p>`
    : `<p id="speeltijd" class="speeltijd op">🎮 Speeltijd op. ${nog}</p>`;
}

// Niveau omhoog na 15 vragen met 13 in één keer goed; terug bij 4 fout van de laatste 6.
function volgendNiveau(nr, geschiedenis, max) {
  const laatste6 = geschiedenis.slice(-6);
  if (geschiedenis.length >= OMHOOG_NA && geschiedenis.filter(Boolean).length >= OMHOOG_GOED && nr < max) return nr + 1;
  if (laatste6.length === 6 && laatste6.filter(Boolean).length <= 2 && nr > 1) return nr - 1;
  return nr;
}

function verwerkAntwoord(kindId, lijnId, inEenKeer) {
  if (inEenKeer) geefSter(kindId);
  const stand = leesStand(kindId, lijnId);
  let geschiedenis = [...stand.geschiedenis, inEenKeer].slice(-OMHOOG_NA);
  const nr = leesGrens(lijnId, volgendNiveau(stand.niveau, geschiedenis, LIJNEN[lijnId].niveaus.length));
  if (nr !== stand.niveau) {
    geschiedenis = [];
    const n = niveauVan(lijnId, nr);
    melding(nr > stand.niveau ? `🚀 Knap! Door naar ${n.naam}` : `Even een stapje terug: ${n.naam}`, 2500);
  }
  zetLeesStand(kindId, lijnId, { niveau: nr, geschiedenis });
}

// ---------- klankenspel (NL: beginletter) en sílabas (ES: beginlettergreep) ----------
// Alles wordt voorgelezen, zodat een kind dat nog niet leest zelf kan spelen.
const KLANK_SOORTEN = {
  nl: { data: KLANKEN, niveaus: KLANK_NIVEAUS, taal: "nl-NL", sleutel: "klank", nl: "Met welke letter begint het?", es: "¿Con qué letra empieza?", goed: "Goed zo!" },
  es: { data: SILABAS, niveaus: SILABA_NIVEAUS, taal: "es-ES", sleutel: "silaba", nl: "Met welke lettergreep begint het?", es: "¿Con qué sílaba empieza?", goed: "¡Muy bien!" },
};

function speelKlanken(kindId, soortId, recent = []) {
  const soort = KLANK_SOORTEN[soortId];
  const v = opslag.voortgang(kindId);
  const nr = v[soort.sleutel + "Niveau"] || 1;
  const niv = soort.niveaus.find((n) => n.nr === nr);

  const letter = willekeurig(niv.letters.filter((l) => !recent.slice(-2).includes(l)));
  let woord;
  if (soortId === "es") {
    woord = kiesVers(soort.data[letter], (x) => x.w, recentES(kindId));
    zagES(kindId, woord.w);
  } else woord = willekeurig(soort.data[letter]);
  const andere = schud(niv.letters.filter((l) => l !== letter)).slice(0, niv.keuzes - 1);
  const opties = schud([letter, ...andere]);

  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>⭐ ${sterTeller(v)}</span></div>
    </div>
    <button class="woordvak klankplaatje" id="luister" aria-label="Luister nog eens">
      <span class="plaatje">${woord.p}</span>
      <span class="luister">🔊</span>
    </button>
    ${tweetalig(soort.nl, soort.es)}
    <div class="opties letters keuzes-${niv.keuzes}">
      ${opties.map((l) => `<button class="optie letter" data-l="${l}">${l}</button>`).join("")}
    </div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  // Alleen het woord, even wachten, en nog een keer: "kat … kat".
  const zegWoord = () => spreekTweeKeer(woord.w, 1500, soort.taal);
  document.getElementById("luister").onclick = zegWoord;
  zegWoord();

  let eersteKeer = true;
  app.querySelectorAll(".letter").forEach((b) => {
    b.onclick = () => {
      if (b.dataset.l === letter) {
        b.classList.add("goed");
        app.querySelectorAll(".letter").forEach((x) => (x.disabled = true));
        spreekReeks([[lof(soort.taal), soort.taal], [woord.w, soort.taal]]);
        verwerkKlank(kindId, soort, eersteKeer);
        setTimeout(() => speelKlanken(kindId, soortId, [...recent, letter].slice(-4)), 1800);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        zegWoord();
      }
    };
  });
}

function verwerkKlank(kindId, soort, inEenKeer) {
  if (inEenKeer) geefSter(kindId);
  const v = opslag.voortgang(kindId);
  const nrSleutel = soort.sleutel + "Niveau", gsSleutel = soort.sleutel + "Geschiedenis";
  const oud = v[nrSleutel] || 1;
  let geschiedenis = [...(v[gsSleutel] || []), inEenKeer].slice(-OMHOOG_NA);
  const nr = volgendNiveau(oud, geschiedenis, soort.niveaus.length);
  if (nr !== oud) {
    geschiedenis = [];
    if (nr > oud) melding(`🚀 Knap! Nu met ${soort.niveaus[nr - 1].keuzes} keuzes`, 2500);
  }
  opslag.wijzigVoortgang(kindId, { [nrSleutel]: nr, [gsSleutel]: geschiedenis });
}

// ---------- Spaans Infantil: MA ME MI MO MU (silabario) ----------
// Kies een letter. De vijf lettergrepen staan in hoofdletters in beeld (MA ME MI MO MU).
// Het spel zegt er één ("mi … mi") en het kind tikt de goede tegel. 10 vragen per letter.
// Een letter die af is krijgt een ster in het overzicht (voortgang: silabarioKlaar).
const SILABARIO_RONDE = 10;
const silabarioId = (r) => r.letra || "vocales";
const silabarioNaam = (r) => r.naam || Object.keys(r.voorbeelden).map((s) => s.toUpperCase()).join(" ");
const silabarioKlaar = (kindId) => opslag.voortgang(kindId).silabarioKlaar || [];

function silabarioKiezen(kindId) {
  const klaar = new Set(silabarioKlaar(kindId));
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>🔠 MA ME MI MO MU</h1>
    ${tweetalig("Kies een letter. Luister en tik op het goede stukje.", "Elige una letra. Escucha y toca la sílaba.")}
    <div class="silabariokeuze">
      ${SILABARIO.map((r, i) => `
        <button class="silabarioknop${klaar.has(silabarioId(r)) ? " klaar" : ""}" data-i="${i}">
          <strong>${r.letra ? r.letra.toUpperCase() : "A E I O U"}</strong>
          <span>${r.letra ? silabarioNaam(r) : "vocales"}</span>
          ${klaar.has(silabarioId(r)) ? '<span class="lettster">⭐</span>' : ""}
        </button>`).join("")}
    </div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  app.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => speelSilabario(kindId, Number(b.dataset.i))));
}

function speelSilabario(kindId, nr) {
  const reeks = SILABARIO[nr];
  const grepen = Object.keys(reeks.voorbeelden);
  // Elke lettergreep twee keer, door elkaar, en nooit twee keer dezelfde achter elkaar.
  let volgorde;
  do volgorde = schud([...grepen, ...grepen]).slice(0, SILABARIO_RONDE);
  while (volgorde.some((g, i) => g === volgorde[i - 1]));
  // Per lettergreep de voorbeeldwoorden door elkaar, zodat het tweede keer een ander woord is.
  const stapels = Object.fromEntries(grepen.map((g) => [g, schud([...reeks.voorbeelden[g]])]));
  // Om en om: eerst het stukje horen ("mi … mi"), dan een plaatje met woord ("¿Con qué sílaba empieza micrófono?").
  const vragen = volgorde.map((g, i) => {
    const [woord, plaatje] = stapels[g].shift() || reeks.voorbeelden[g][0];
    return { g, woord, plaatje, metWoord: i % 2 === 1 };
  });
  let vraagNr = 0, goedInEenKeer = 0;
  let gestopt = false;
  const later = (f, ms) => setTimeout(() => gestopt || f(), ms);

  const scherm = () => {
    const v = opslag.voortgang(kindId);
    toon(`
      <div class="spelkop">
        <button class="terug" id="terug">← Terug</button>
        <div><span class="bolletjes">${vragen.map((_, i) => `<span class="bol ${i < vraagNr ? "klaar" : i === vraagNr ? "nu" : ""}"></span>`).join("")}</span><span>⭐ ${sterTeller(v)}</span></div>
      </div>
      <button class="woordvak silabariovraag" id="luister" aria-label="Luister nog eens">
        <span class="groot-oor">🔊</span>
        <span class="voorbeeld" id="voorbeeld"></span>
      </button>
      ${vragen[vraagNr]?.metWoord
        ? tweetalig("Met welk stukje begint het?", "¿Con qué sílaba empieza?")
        : tweetalig("Welk stukje hoor je?", "¿Qué sílaba oyes?")}
      <div class="silabariotegels">
        ${grepen.map((g) => `<button class="optie tegel" data-g="${g}">${g.toUpperCase()}</button>`).join("")}
      </div>
    `);
    document.getElementById("terug").onclick = () => { gestopt = true; silabarioKiezen(kindId); };
  };

  // Eerst alle vijf voorlezen met de tegel die oplicht (zoals de juf het rijtje opzegt).
  const rijtje = (klaar) => {
    const tegels = [...app.querySelectorAll(".tegel")];
    tegels.forEach((t) => (t.disabled = true));
    grepen.forEach((g, i) => later(() => {
      tegels.forEach((t, j) => t.classList.toggle("licht", i === j));
      spreek(g, "es-ES");
    }, 300 + i * 900));
    later(() => {
      tegels.forEach((t) => { t.classList.remove("licht"); t.disabled = false; });
      klaar();
    }, 300 + grepen.length * 900);
  };

  const vraag = () => {
    if (vraagNr >= vragen.length) return einde();
    scherm();
    const { g, woord, plaatje, metWoord } = vragen[vraagNr];
    const zeg = () => spreekTweeKeer(metWoord ? woord : g, 1200, "es-ES");
    if (metWoord) {
      document.querySelector("#luister .groot-oor").textContent = plaatje;
      document.getElementById("voorbeeld").textContent = woord.toUpperCase();
    }
    document.getElementById("luister").onclick = zeg;
    let eersteKeer = true;
    app.querySelectorAll(".tegel").forEach((b) => {
      b.onclick = () => {
        if (b.dataset.g === g) {
          b.classList.add("goed");
          app.querySelectorAll(".tegel").forEach((x) => (x.disabled = true));
          if (eersteKeer) { geefSter(kindId); goedInEenKeer++; }
          document.querySelector("#luister .groot-oor").textContent = "🔊";
          const rest = woord.slice(g.length);
          document.getElementById("voorbeeld").innerHTML = `${plaatje} <b>${esc(woord.slice(0, g.length).toUpperCase())}</b>${esc(rest.toUpperCase())}`;
          spreekReeks([[lof("es"), "es-ES"], [`${g}, de ${woord}`, "es-ES"]]);
          vraagNr++;
          Promise.all([wachtOpStem(), new Promise((k) => setTimeout(k, 1500))]).then(() => later(vraag, 0));
        } else {
          b.classList.add("fout");
          b.disabled = true;
          eersteKeer = false;
          zeg();
        }
      };
    });
    if (vraagNr === 0) rijtje(zeg);
    else zeg();
  };

  const einde = () => {
    const klaar = silabarioKlaar(kindId);
    if (!klaar.includes(silabarioId(reeks))) opslag.wijzigVoortgang(kindId, { silabarioKlaar: [...klaar, silabarioId(reeks)] });
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => piep(f, 0.15), i * 120));
    const volgende = nr + 1 < SILABARIO.length ? nr + 1 : null;
    toon(`
      <h1>🎉 ¡Muy bien!</h1>
      <div class="woordvak"><div class="woord">${silabarioNaam(reeks)}</div></div>
      ${tweetalig(`${goedInEenKeer} van de ${vragen.length} in één keer goed`, `${goedInEenKeer} de ${vragen.length} a la primera`, "teller")}
      ${volgende !== null ? `<button class="groot" id="volgende">Siguiente: ${silabarioNaam(SILABARIO[volgende])} ➜</button><br>` : ""}
      <button class="link" id="nog">🔁 Otra vez</button>
      <button class="link" id="kies">Elegir letra</button>
    `);
    spreek(lof("es"), "es-ES");
    if (volgende !== null) document.getElementById("volgende").onclick = () => speelSilabario(kindId, volgende);
    document.getElementById("nog").onclick = () => speelSilabario(kindId, nr);
    document.getElementById("kies").onclick = () => silabarioKiezen(kindId);
  };

  vraag();
}

// ---------- Spaans Infantil: palmadas (woorden in lettergrepen klappen) ----------
// Je ziet een plaatje en hoort het woord. Tik op 👏 bij elk stukje (ca-sa = 2 keer) en druk op Listo.
// Goed: de lettergrepen verschijnen en worden voorgelezen. Fout: het spel klapt het één keer voor.
const KLAP_WOORDEN = ES_LEESWOORDEN.map((w) => ({ ...w, delen: silabasES(w.es) })).filter((w) => w.delen.length <= 4);
const KLAP_AANTALLEN = [1, 2, 2, 3, 3, 4]; // vaker 2 en 3 lettergrepen, soms 1 of 4

// Een klapgeluidje: een kort ruisje.
function klap() {
  try {
    const ctx = (piep.ctx = piep.ctx || new (window.AudioContext || window.webkitAudioContext)());
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4);
    const bron = ctx.createBufferSource(), g = ctx.createGain();
    g.gain.value = 0.5;
    bron.buffer = buf; bron.connect(g); g.connect(ctx.destination); bron.start();
  } catch (e) { /* geen geluid beschikbaar */ }
}

function speelPalmadas(kindId) {
  const v = opslag.voortgang(kindId);
  const aantal = willekeurig(KLAP_AANTALLEN);
  const w = kiesVers(KLAP_WOORDEN.filter((x) => x.delen.length === aantal), (x) => x.es, recentES(kindId));
  zagES(kindId, w.es);
  let geklapt = 0, eersteKeer = true, bezig = false;

  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>⭐ ${sterTeller(v)}</span></div>
    </div>
    <button class="woordvak klankplaatje" id="luister" aria-label="Luister nog eens">
      <span class="plaatje">${w.plaatje}</span>
      <span class="luister">🔊</span>
    </button>
    ${tweetalig("Klap het woord! Tik op de handen bij elk stukje.", "¡Da una palmada en cada sílaba!")}
    <div class="klaprij" id="klaprij"></div>
    <button class="klapknop" id="klap" aria-label="Klap">👏</button>
    <div class="klapknoppen">
      <button class="link verborgen" id="opnieuw">🔁 Opnieuw · Otra vez</button>
      <button class="groot verborgen" id="listo">✔️ Listo</button>
    </div>
  `);
  const rij = document.getElementById("klaprij"), klapKnop = document.getElementById("klap");
  const listo = document.getElementById("listo"), opnieuw = document.getElementById("opnieuw");
  const zegWoord = () => spreek(w.es, "es-ES");
  const later = (f, ms) => setTimeout(() => app.contains(rij) && f(), ms); // niet meer als het kind al weg is
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  document.getElementById("luister").onclick = () => bezig || zegWoord();
  zegWoord();

  const leeg = () => {
    geklapt = 0;
    rij.innerHTML = "";
    listo.classList.add("verborgen");
    opnieuw.classList.add("verborgen");
  };

  klapKnop.onclick = () => {
    if (bezig || geklapt >= 8) return;
    klap();
    geklapt++;
    rij.insertAdjacentHTML("beforeend", `<span class="klaphand">👏</span>`);
    klapKnop.classList.remove("tik"); void klapKnop.offsetWidth; klapKnop.classList.add("tik");
    listo.classList.remove("verborgen");
    opnieuw.classList.remove("verborgen");
  };
  opnieuw.onclick = () => bezig || leeg();

  // Het woord voorklappen: per lettergreep een klap, een tegel en de lettergreep hardop.
  const voorklappen = (klaar) => {
    bezig = true;
    rij.innerHTML = "";
    w.delen.forEach((d, i) => later(() => {
      klap();
      rij.insertAdjacentHTML("beforeend", `<span class="klapgreep">${esc(d.toUpperCase())}</span>`);
      spreek(d, "es-ES");
    }, 400 + i * 1000));
    later(() => { spreek(w.es, "es-ES"); bezig = false; klaar(); }, 400 + w.delen.length * 1000 + 200);
  };

  listo.onclick = () => {
    if (bezig) return;
    listo.classList.add("verborgen");
    opnieuw.classList.add("verborgen");
    if (geklapt === aantal) {
      if (eersteKeer) geefSter(kindId);
      klapKnop.disabled = true;
      voorklappen(() => {
        melding(`${w.plaatje} ${w.delen.map((d) => esc(d.toUpperCase())).join("-")} = ${aantal} 👏`, 1800);
        later(() => speelPalmadas(kindId), 2000);
      });
    } else {
      eersteKeer = false;
      rij.classList.add("fout");
      spreek("Escucha", "es-ES");
      later(() => {
        rij.classList.remove("fout");
        voorklappen(() => later(() => {
          leeg();
          spreek("¡Ahora tú!", "es-ES");
        }, 1200));
      }, 900);
    }
  };
}

// ---------- Letters overtrekken ----------
// Kies een letter uit het alfabet (Nederlands A–Z, Spaans A–Z met Ñ) en trek hem na met je vinger.
// Een letter die af is krijgt een ster in het overzicht (voortgang: overtrekKlaar.nl / .es).
function overtrekKlaar(kindId, taal) {
  return opslag.voortgang(kindId).overtrekKlaar?.[taal] || [];
}
function lettersKiezen(kindId, taal) {
  const abc = ALFABET[taal], klaar = new Set(overtrekKlaar(kindId, taal));
  const es = taal === "es";
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>✏️ ${es ? "Letras" : "Letters overtrekken"}</h1>
    ${es ? tweetalig("Kies een letter en trek hem na.", "Elige una letra y repásala con el dedo.") : tweetalig("Kies een letter en trek hem na met je vinger.", "Elige una letra y repásala con el dedo.")}
    <div class="letterkeuze">
      ${abc.letters.map((l) => `<button class="letterknop${klaar.has(l) ? " klaar" : ""}" data-l="${l}">${l}${klaar.has(l) ? '<span class="lettster">⭐</span>' : ""}</button>`).join("")}
    </div>
    <p class="teller">${klaar.size} / ${abc.letters.length} ⭐</p>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  app.querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => speelOvertrekken(kindId, taal, b.dataset.l)));
}

function speelOvertrekken(kindId, taal, letter) {
  const abc = ALFABET[taal], [woord, plaatje] = abc.woorden[letter];
  const v = opslag.voortgang(kindId);
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← ${taal === "es" ? "Letras" : "Letters"}</button>
      <div><span>⭐ ${sterTeller(v)}</span></div>
    </div>
    <div class="overtrekkop">
      <button class="overtrekletter" id="luister" aria-label="Luister">${letter} <span>🔊</span></button>
      <div class="overtrekwoord"><span class="plaatje">${plaatje}</span><span>${esc(woord)}</span></div>
    </div>
    <div class="overtrekvak"><canvas id="doek"></canvas></div>
    <p class="teller" id="stand">${taal === "es" ? "Empieza en el punto verde" : "Begin bij het groene bolletje"}</p>
    <div class="overtrekknoppen">
      <button class="link" id="opnieuw">🔁 ${taal === "es" ? "Otra vez" : "Opnieuw"}</button>
    </div>
  `);
  const zeg = () => spreek(`${abc.namen[letter]}. ${abc.namen[letter]} ${abc.van} ${woord}`, abc.taal);
  document.getElementById("terug").onclick = () => lettersKiezen(kindId, taal);
  document.getElementById("luister").onclick = zeg;
  document.getElementById("opnieuw").onclick = () => speelOvertrekken(kindId, taal, letter);
  spreek(abc.namen[letter], abc.taal);

  opruimen = overtrek(document.getElementById("doek"), letter, {
    tik: (n) => piep(420 + n * 3, 0.03, "triangle", 0.04),
    bijStap: (n) => piep(660 + n * 80, 0.12),
    klaar: () => {
      [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => piep(f, 0.15), i * 120));
      const lijst = overtrekKlaar(kindId, taal);
      const nieuw = !lijst.includes(letter);
      if (nieuw) {
        const alles = { ...(opslag.voortgang(kindId).overtrekKlaar || {}) };
        alles[taal] = [...lijst, letter];
        opslag.wijzigVoortgang(kindId, { overtrekKlaar: alles });
      }
      geefSter(kindId);
      zeg();
      const i = abc.letters.indexOf(letter), laatste = i === abc.letters.length - 1;
      const es = taal === "es";
      document.getElementById("stand").innerHTML = `🎉 ${es ? "¡Muy bien!" : "Goed gedaan!"} <b>${letter}</b> ${abc.van} <b>${esc(woord)}</b> ${plaatje}`;
      document.querySelector(".overtrekknoppen").innerHTML = `
        <button class="groot" id="volgende">${laatste ? (es ? "🏆 ¡Terminado!" : "🏆 Klaar!") : (es ? "Siguiente letra ➜" : "Volgende letter ➜")}</button><br>
        <button class="link" id="nog">🔁 ${es ? "Otra vez" : "Nog een keer"}</button>
        <button class="link" id="kies">${es ? "Elegir letra" : "Kies een letter"}</button>`;
      document.getElementById("volgende").onclick = () => (laatste ? lettersKiezen(kindId, taal) : speelOvertrekken(kindId, taal, abc.letters[i + 1]));
      document.getElementById("nog").onclick = () => speelOvertrekken(kindId, taal, letter);
      document.getElementById("kies").onclick = () => lettersKiezen(kindId, taal);
      // Zorg dat de knoppen in beeld komen (op het tekenvak zelf kun je niet scrollen).
      document.querySelector(".overtrekknoppen").scrollIntoView({ behavior: "smooth", block: "end" });
    },
  });
}

// ---------- Spaans: woordjes ----------
// Het Spaanse woord staat in beeld en wordt voorgelezen; kies het plaatje.
// Gebruikt de Spaanse vertalingen bij de Nederlandse woorden in woorden.js.
const SPAANSE_WOORDEN = ES_WOORDEN; // ca. 500 woorden in 14 thema's

function speelSpaans(kindId, recent = []) {
  const v = opslag.voortgang(kindId);
  const goedItem = kiesVers(SPAANSE_WOORDEN, (i) => i.es, [...recentES(kindId), ...recent]);
  zagES(kindId, goedItem.es);
  const fout = schud(SPAANSE_WOORDEN.filter((i) => i.plaatje !== goedItem.plaatje && i.es !== goedItem.es)).slice(0, 2);
  const naarVraag = (i) => ({ nl: i.es, plaatje: i.plaatje });
  const goed = naarVraag(goedItem);
  const vraag = { goed, opties: schud([goed, ...fout.map(naarVraag)]) };
  toonVraag({
    kop: `<span>🇪🇸 Spaans · ⭐ ${sterTeller(v)}</span>`,
    vraag,
    hakken: { delen: silabasES(goedItem.es), soort: "greep" },
    flits: false,
    taal: "es-ES",
    voorlezen: true,
    onTerug: () => terugNaarVak(kindId),
    onAntwoord: (inEenKeer) => {
      if (inEenKeer) geefSter(kindId);
      melding(`${goedItem.plaatje} ${esc(goedItem.es)} = ${esc(goedItem.nl)}`, 1500);
      spreek(goedItem.es, "es-ES");
      setTimeout(() => speelSpaans(kindId, [...recent, goedItem.es].slice(-8)), 1700);
    },
  });
}

// ---------- Rekenen ----------
// Na elk antwoord een korte uitleg in het Nederlands en het Spaans.
function uitlegBlok(uitleg, beeld = "") {
  return `<div class="uitlegvak">
      ${beeld ? `<div class="beeld">${beeld}</div>` : ""}
      <p>🇳🇱 ${uitleg.nl}</p>
      <p class="es">🇪🇸 ${uitleg.es}</p>
      <button class="link luisteruitleg" id="luisteruitleg">🔊 Escucha</button>
      <button class="groot" id="volgende">Volgende ▶</button>
    </div>`;
}

function toonUitleg(uitleg, beeld, volgende, voorlezen = true) {
  document.getElementById("uitleg").innerHTML = vlaggen(uitlegBlok(uitleg, beeld));
  document.getElementById("volgende").onclick = volgende;
  // Bij rekenen wordt alleen het Spaans voorgelezen; het Nederlands staat er als tekst.
  const lees = () => spreek(uitleg.es, "es-ES");
  document.getElementById("luisteruitleg").onclick = lees;
  if (voorlezen) lees();
}

function speelTellen(kindId) {
  const v = opslag.voortgang(kindId);
  const q = maakTelvraag(10);
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>⭐ ${sterTeller(v)}</span></div>
    </div>
    <div class="woordvak telvak">${Array(q.n).fill(`<span>${q.ding.p}</span>`).join("")}</div>
    ${tweetalig(`Hoeveel ${q.ding.nl} zie je?`, `¿${q.ding.m ? "Cuántos" : "Cuántas"} ${q.ding.es} ves?`)}
    <div class="opties">${q.opties.map((n) => `<button class="optie getal" data-n="${n}">${n}</button>`).join("")}</div>
    <div id="uitleg"></div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  const vraagNl = `Hoeveel ${q.ding.nl} zie je?`;
  const vraagEs = `¿${q.ding.m ? "Cuántos" : "Cuántas"} ${q.ding.es} ves?`;
  spreek(vraagEs, "es-ES");
  let eersteKeer = true;
  app.querySelectorAll(".getal").forEach((b) => {
    b.onclick = () => {
      if (Number(b.dataset.n) === q.n) {
        b.classList.add("goed");
        app.querySelectorAll(".getal").forEach((x) => (x.disabled = true));
        if (eersteKeer) geefSter(kindId);
        toonUitleg(q.uitleg, "", () => speelTellen(kindId));
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        spreek("Cuenta otra vez", "es-ES");
      }
    };
  });
}

function speelSommen(kindId) {
  const k = opslag.kind(kindId);
  let v = opslag.voortgang(kindId);
  const nu = rekenGrens(v.rekenNiveau || startNiveau(k.leeftijd));
  if (v.rekenNiveau !== nu) {
    opslag.wijzigVoortgang(kindId, { rekenNiveau: nu, rekenGeschiedenis: [] });
    v = opslag.voortgang(kindId);
  }
  const niv = REKEN_NIVEAUS.find((x) => x.nr === v.rekenNiveau);
  const q = maakSom(niv.nr);
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>${niv.groep} · ${niv.curso} · ⭐ ${sterTeller(v)}</span></div>
    </div>
    <div class="woordvak"><div class="woord som">${q.som} = ?</div></div>
    ${tweetalig("Reken uit en tik op het goede antwoord.", "Calcula y toca la respuesta correcta.")}
    <div class="opties vier">${q.opties.map((n) => `<button class="optie getal" data-n="${n}">${n}</button>`).join("")}</div>
    <button class="link" id="hulp">❓ Hulp · Ayuda</button>
    ${q.telraam ? `<button class="link" id="telraamknop">🧮 Telraam</button>` : ""}
    <div id="telraamhulp"></div>
    <div id="uitleg"></div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  const trKnop = document.getElementById("telraamknop");
  if (trKnop) trKnop.onclick = () => {
    trKnop.remove();
    maakTelraam(document.getElementById("telraamhulp"), { rijen: q.telraam, tik: kraalTik });
  };
  const hulp = document.getElementById("hulp");
  hulp.onclick = () => {
    hulp.remove();
    document.getElementById("uitleg").innerHTML = q.beeld ? `<div class="uitlegvak"><div class="beeld">${q.beeld}</div></div>` : "";
  };
  let eersteKeer = true;
  app.querySelectorAll(".getal").forEach((b) => {
    b.onclick = () => {
      if (Number(b.dataset.n) === q.antwoord) {
        b.classList.add("goed");
        app.querySelectorAll(".getal").forEach((x) => (x.disabled = true));
        hulp.remove();
        trKnop?.remove();
        verwerkReken(kindId, eersteKeer);
        toonUitleg(q.uitleg, q.beeld, () => speelSommen(kindId));
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
      }
    };
  });
}

function rekenGrens(nr) {
  return leerstof.begrens("sommen", REKEN_NIVEAUS.length, nr);
}

function verwerkReken(kindId, inEenKeer) {
  if (inEenKeer) geefSter(kindId);
  const v = opslag.voortgang(kindId);
  const oud = v.rekenNiveau;
  let geschiedenis = [...(v.rekenGeschiedenis || []), inEenKeer].slice(-OMHOOG_NA);
  const nr = rekenGrens(volgendNiveau(oud, geschiedenis, REKEN_NIVEAUS.length));
  if (nr !== oud) {
    geschiedenis = [];
    const n = REKEN_NIVEAUS[nr - 1];
    if (nr > oud) melding(`🚀 Niveau ${nr}: ${n.naam}<br><small>🇪🇸 ${n.es}</small>`, 2800);
  }
  opslag.wijzigVoortgang(kindId, { rekenNiveau: nr, rekenGeschiedenis: geschiedenis });
}

// ---------- Tafels: een tafel op volgorde, met een plaatje dat meegroeit ----------
// 0×t, 1×t … 10×t, telkens drie keuzes. Naast de som groeit een plaatje: bij elke
// goede som komt er een rijtje van t bolletjes bij, zodat je de stapjes van +t ziet.
// Eén ster per som die in één keer goed is. Naast elk rijtje zie je de pogingen: een rood
// bolletje per fout antwoord en een groen voor het goede, zodat je in één oogopslag ziet hoe het ging.

function tafelsKiezen(kindId) {
  const klaar = opslag.voortgang(kindId).tafelsKlaar || {};
  const tafels = Array.from({ length: 11 }, (_, i) => i);
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>✖️ Tafels</h1>
    ${tweetalig("Welke tafel wil je oefenen?", "¿Qué tabla quieres practicar?")}
    <div class="tafelkeuze">
      ${tafels.map((t) => `<button class="tafelknop" data-t="${t}"><strong>${t}</strong><span>${klaar[t] ? "⭐".repeat(Math.min(klaar[t], 3)) : "tafel van " + t}</span></button>`).join("")}
    </div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  app.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => speelTafel(kindId, Number(b.dataset.t))));
}

// Het plaatje: één rij per som, met t bolletjes (in groepjes van 5 om makkelijk te tellen).
// Rechts van de rij de pogingen: een rood bolletje per fout antwoord en een groen voor het goede.
// Een "spook"-rij is de som waar je nu mee bezig bent: stippellijn en nog geen totaal.
function tafelRij(i, t, fouten, extra = "") {
  const spook = extra.includes("spook");
  const bollen = Array.from({ length: i === 0 ? 0 : t }, (_, k) => `<span class="tbol${k === 4 && t > 5 ? " vijf" : ""}" style="--d:${k * 45}ms"></span>`).join("");
  const pogingen = '<span class="poging fout"></span>'.repeat(fouten) + (spook ? "" : '<span class="poging goed"></span>');
  return `<div class="tafelrij ${extra}">
      <span class="rijlabel">${i} × ${t}</span><span class="rijbollen">${bollen || '<span class="leegrij">niks</span>'}</span><span class="pogingen">${pogingen}</span><span class="rijtotaal">${spook ? "?" : i * t}</span>
    </div>`;
}

// `fouten`: per gemaakte som het aantal foute antwoorden. `bezig`: foute antwoorden bij de huidige som
// (null = geen spookrij tonen).
function tafelBeeld(t, fouten, { nieuw = false, bezig = null } = {}) {
  const klaar = fouten.length;
  const rijen = fouten.map((f, i) => tafelRij(i, t, f, nieuw && i === klaar - 1 ? "nieuw" : ""));
  if (bezig !== null && klaar <= 10) rijen.push(tafelRij(klaar, t, bezig, "spook"));
  const groepjes = Math.max(klaar - 1, 0);
  return `
    <div class="tafeltotaal"><span>${klaar === 0 ? "nog niks" : `${groepjes} ${groepjes === 1 ? "groepje" : "groepjes"} van ${t}`}</span><strong>${groepjes * t}</strong></div>
    <div class="tafelrijen">${rijen.join("") || `<p class="tafelleeg">Hier groeit de tafel van ${t}.<br>Er komen er steeds ${t} bij!</p>`}</div>`;
}

function speelTafel(kindId, t) {
  let sterren = 0;
  const fouten = []; // per som: hoe vaak eerst fout geantwoord (0 = in één keer goed)

  function vraag() {
    const stap = fouten.length;
    const v = opslag.voortgang(kindId);
    const opties = tafelOpties(stap, t);
    toon(`
      <div class="spelkop">
        <button class="terug" id="terug">← Stoppen</button>
        <div><span>Tafel van ${t} · ${stap + 1}/11 · ⭐ ${sterTeller(v)}</span></div>
      </div>
      <div class="tafelspel">
        <div class="tafelvraag">
          <div class="woordvak"><div class="woord som">${stap} × ${t} = ?</div></div>
          ${tweetalig("Tik op het goede antwoord.", "Toca la respuesta correcta.")}
          <div class="opties">${opties.map((n) => `<button class="optie getal" data-n="${n}">${n}</button>`).join("")}</div>
          <p class="tafelhint" id="hint"></p>
        </div>
        <div class="tafelbeeld" id="beeld">${tafelBeeld(t, fouten)}</div>
      </div>
    `);
    document.getElementById("terug").onclick = () => tafelsKiezen(kindId);
    let fout = 0;
    app.querySelectorAll(".getal").forEach((b) => {
      b.onclick = () => {
        if (Number(b.dataset.n) === stap * t) {
          b.classList.add("goed");
          app.querySelectorAll(".getal").forEach((x) => (x.disabled = true));
          if (fout === 0) { geefSter(kindId); sterren++; }
          piep(660); setTimeout(() => piep(880), 90);
          spreek(`${stap} por ${t}, ${stap * t}`, "es-ES");
          fouten.push(fout);
          document.getElementById("beeld").innerHTML = tafelBeeld(t, fouten, { nieuw: true });
          setTimeout(() => (fouten.length === 11 ? einde() : vraag()), 1400);
        } else {
          b.classList.add("fout");
          b.disabled = true;
          fout++;
          piep(220, 0.15, "sawtooth", 0.05);
          // Hint: laat zien welk rijtje erbij komt, met de rode bolletjes van de foute pogingen.
          document.getElementById("beeld").innerHTML = tafelBeeld(t, fouten, { bezig: fout });
          document.getElementById("hint").innerHTML = stap === 0 ? "0 keer iets is altijd 0!" : t === 0 ? "Er komt steeds 0 bij, dus het blijft 0." : `Kijk: er komen er ${t} bij. ${(stap - 1) * t} + ${t} = ?`;
        }
      };
    });
  }

  function einde() {
    const v = opslag.voortgang(kindId);
    const klaar = { ...(v.tafelsKlaar || {}) };
    klaar[t] = (klaar[t] || 0) + 1;
    opslag.wijzigVoortgang(kindId, { tafelsKlaar: klaar });
    const foutloos = fouten.every((f) => f === 0);
    const rij = fouten.map((f, i) => `<span class="${f ? "lijstfout" : "lijstgoed"}">${f ? "✗" : "✓"} ${i} × ${t} = <b>${i * t}</b></span>`).join("<br>");
    toon(`
      <h1>🎉 De tafel van ${t}!</h1>
      ${esOnder(`¡La tabla del ${t}!`)}
      <div class="tafelspel">
        <div class="tafelvraag">
          <div class="woordvak tafellijst">${rij}</div>
          <p class="teller">${foutloos ? "Alles in één keer goed! · ¡Todo bien a la primera!" : "Goed gedaan! · ¡Muy bien!"}<br>+${sterren} ⭐</p>
          <button class="groot" id="nog">🔁 Nog een keer</button><br>
          <button class="link" id="ander">Andere tafel kiezen</button>
        </div>
        <div class="tafelbeeld">${tafelBeeld(t, fouten)}</div>
      </div>
    `);
    document.getElementById("nog").onclick = () => speelTafel(kindId, t);
    document.getElementById("ander").onclick = () => tafelsKiezen(kindId);
  }

  vraag();
}

// ---------- Telraam: kralen schuiven in rijen van 10 ----------
// Vrij rekenen: een telraam van 20 of 100 om zelf sommen op te leggen (bijvoorbeeld naast
// sommen van school), het getal mag je verbergen. Sommen leggen: het spel geeft een plus- of
// minsom op het niveau van het kind; eerst het eerste getal leggen, dan erbij of eraf, en dan
// zelf aflezen hoeveel het is (het getal staat er dan niet bij). Eén ster als dat in één keer goed is.
// Het telraam zelf staat in js/telraam.js en is ook de 🧮-hulp bij Sommen.

function kraalTik(erbij) { piep(erbij ? 740 : 520, 0.04, "sine", 0.06); }

function telraamMenu(kindId) {
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>🧮 Telraam</h1>
    ${tweetalig("Wat wil je doen?", "¿Qué quieres hacer?")}
    <div class="spellen">
      <button class="spelkaart" id="vrij"><span class="icoon">🧮</span><span class="titel">Vrij rekenen</span><span class="sub">Schuif zelf de kralen: leg je som en reken hem uit</span></button>
      <button class="spelkaart" id="leggen"><span class="icoon">✋</span><span class="titel">Sommen leggen</span><span class="sub">Leg de som op het telraam en lees het antwoord af</span></button>
    </div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  document.getElementById("vrij").onclick = () => telraamVrij(kindId);
  document.getElementById("leggen").onclick = () => telraamSommen(kindId);
}

function telraamVrij(kindId, rijen = 10, zien = true) {
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Terug</button>
      <div><span>🧮 Telraam</span></div>
    </div>
    <div id="raam"></div>
    ${tweetalig("Tik op een kraal om hem te schuiven. Links tellen ze mee.", "Toca una bola para moverla. Las de la izquierda cuentan.")}
    <div class="trschakel">
      <button data-rijen="2" class="${rijen === 2 ? "aan" : ""}">Tot 20</button>
      <button data-rijen="10" class="${rijen === 10 ? "aan" : ""}">Tot 100</button>
      <button id="zien">${zien ? "🙈 Getal verbergen" : "👀 Getal laten zien"}</button>
    </div>
  `);
  document.getElementById("terug").onclick = () => telraamMenu(kindId);
  const raam = maakTelraam(document.getElementById("raam"), { rijen, totaalZien: zien, tik: kraalTik });
  app.querySelectorAll("[data-rijen]").forEach((b) => (b.onclick = () => telraamVrij(kindId, Number(b.dataset.rijen), zien)));
  const zienKnop = document.getElementById("zien");
  zienKnop.onclick = () => {
    zien = !zien;
    raam.toonTotaal(zien);
    zienKnop.textContent = zien ? "🙈 Getal verbergen" : "👀 Getal laten zien";
  };
}

// Een plus- of minsom op het niveau van het kind (bij keer- en deelniveaus: tot 100).
function telraamSom(kindId) {
  const nr = opslag.voortgang(kindId).rekenNiveau || startNiveau(opslag.kind(kindId)?.leeftijd);
  const niveau = [1, 2, 3, 4, 5, 7].includes(nr) ? nr : nr === 6 ? 5 : 7;
  return maakSom(niveau);
}

function telraamSommen(kindId) {
  const q = telraamSom(kindId);
  const [a, teken, b] = q.som.split(" ");
  const plus = teken === "+";
  const v = opslag.voortgang(kindId);
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>🧮 Sommen leggen · ⭐ ${sterTeller(v)}</span></div>
    </div>
    <div class="tafelspel">
      <div class="tafelvraag">
        <div class="woordvak"><div class="woord som">${q.som} = ?</div></div>
        <ol class="trstappen" id="stappen">
          <li class="nu">Leg ${a} kralen neer<br><small><i>Pon ${a} bolas</i></small></li>
          <li>${plus ? `Doe er ${b} bij` : `Haal er ${b} af`}<br><small><i>${plus ? `Añade ${b}` : `Quita ${b}`}</i></small></li>
          <li>Hoeveel is het nu?<br><small><i>¿Cuántas hay ahora?</i></small></li>
        </ol>
        <div class="opties vier verborgen" id="opties">${q.opties.map((n) => `<button class="optie getal" data-n="${n}">${n}</button>`).join("")}</div>
        <p class="tafelhint" id="hint"></p>
      </div>
      <div id="raam"></div>
    </div>
    <div id="uitleg"></div>
  `);
  document.getElementById("terug").onclick = () => telraamMenu(kindId);
  const stappen = [...app.querySelectorAll("#stappen li")];
  const hint = document.getElementById("hint");
  let stap = 0;
  let wacht = null;
  const naarStap = (n) => {
    stap = n;
    stappen.forEach((li, i) => { li.classList.toggle("klaar", i < n); li.classList.toggle("nu", i === n); });
    piep(660); setTimeout(() => piep(880), 90);
    hint.textContent = "";
    if (n === 2) document.getElementById("opties").classList.remove("verborgen");
  };
  // Het telraam laat het getal niet zien: het kind leest zelf af. Klopt het, dan na een tel de volgende stap.
  const doel = () => (stap === 0 ? Number(a) : q.antwoord);
  const raam = maakTelraam(document.getElementById("raam"), {
    rijen: q.antwoord > 20 || Number(a) > 20 ? 10 : 2,
    totaalZien: false,
    tik: kraalTik,
    onWijzig: (n) => {
      clearTimeout(wacht);
      if (stap < 2 && n === doel()) wacht = setTimeout(() => raam.totaal() === doel() && naarStap(stap + 1), 700);
    },
  });
  let eersteKeer = true;
  app.querySelectorAll(".getal").forEach((knop) => {
    knop.onclick = () => {
      if (Number(knop.dataset.n) === q.antwoord) {
        knop.classList.add("goed");
        app.querySelectorAll(".getal").forEach((x) => (x.disabled = true));
        stappen[2].classList.replace("nu", "klaar");
        raam.toonTotaal(true);
        if (eersteKeer) geefSter(kindId);
        toonUitleg(q.uitleg, "", () => telraamSommen(kindId));
      } else {
        knop.classList.add("fout");
        knop.disabled = true;
        eersteKeer = false;
        piep(220, 0.15, "sawtooth", 0.05);
        hint.textContent = "Tel eerst de volle rijen: 10, 20, 30 … en dan de losse kralen.";
      }
    };
  });
}

// ---------- Rekenrace: zo veel mogelijk sommen in 60 seconden ----------
// Overgenomen uit Games. Drie goed op rij = dubbele punten. Record per soort som;
// elke 5 punten levert een ster op voor het stickerboek.
const RACE_SOORTEN = [
  { id: "plus", nl: "Plus tot 20", es: "Sumas hasta 20" },
  { id: "min", nl: "Min tot 20", es: "Restas hasta 20" },
  { id: "keer", nl: "Tafels", es: "Tablas" },
  { id: "mix", nl: "Mix tot 100", es: "Mezcla hasta 100" },
];
const RACE_TIJD = 60;
let raceTimer = null;

function piep(freq, duur = 0.08, vorm = "triangle", volume = 0.1) {
  try {
    piep.ctx = piep.ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = piep.ctx.createOscillator(), g = piep.ctx.createGain();
    o.type = vorm; o.frequency.value = freq; g.gain.value = volume;
    o.connect(g); g.connect(piep.ctx.destination);
    o.start(); o.stop(piep.ctx.currentTime + duur);
  } catch (e) { /* geen geluid beschikbaar */ }
}

// Eén tafel oefenen: soort "tafel-3" geeft 0×3, 1×3 ... 10×3.
const tafelVan = (soort) => { const t = /^tafel-(\d+)$/.exec(soort); return t ? Number(t[1]) : null; };

function raceSom(soort, vorige = "") {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const m = soort === "mix" ? ["plus", "min", "keer", "groot"][r(0, 3)] : soort;
  const tafel = tafelVan(m);
  let a, b, op, ans;
  if (tafel !== null) {
    do { a = r(0, 10); } while (`${a} × ${tafel}` === vorige);
    b = tafel; op = "×"; ans = a * b;
  } else if (m === "plus") { a = r(1, 12); b = r(1, 20 - a); op = "+"; ans = a + b; }
  else if (m === "min") { a = r(5, 20); b = r(1, a); op = "−"; ans = a - b; }
  else if (m === "keer") { a = r(2, 10); b = r(1, 10); op = "×"; ans = a * b; }
  else { a = r(10, 60); b = r(5, 40); if (Math.random() < 0.5) { op = "+"; ans = a + b; } else { if (b > a) [a, b] = [b, a]; op = "−"; ans = a - b; } }
  const opties = new Set([ans]);
  while (opties.size < 4) {
    const stap = op === "×" ? (tafel !== null ? b : a) : 0;
    const d = ans + r(-6, 6) + (stap && Math.random() < 0.4 ? (Math.random() < 0.5 ? stap : -stap) : 0);
    if (d >= 0 && d !== ans) opties.add(d);
  }
  return { tekst: `${a} ${op} ${b}`, ans, opties: schud([...opties]) };
}

function rekenraceMenu(kindId) {
  clearInterval(raceTimer);
  const rec = opslag.voortgang(kindId).raceRecord || {};
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>🏁 Rekenrace</h1>
    ${tweetalig("Kies je sommen. Drie goed op rij = dubbele punten!", "Elige tus cuentas. ¡Tres seguidas bien = puntos dobles!")}
    <div class="spellen">
      ${RACE_SOORTEN.map(
        (s) => `<button class="spelkaart" data-soort="${s.id}">
          <span class="titel">${s.nl}</span><span class="sub">🇪🇸 ${s.es}</span><span class="sub">🏆 record ${rec[s.id] || 0}</span>
        </button>`
      ).join("")}
    </div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  app.querySelectorAll("[data-soort]").forEach(
    (b) => (b.onclick = () => (b.dataset.soort === "keer" ? tafelKeuze(kindId) : rekenraceStart(kindId, b.dataset.soort)))
  );
}

// Tafels: kies één tafel (0 t/m 10) of alles door elkaar.
function tafelKeuze(kindId) {
  clearInterval(raceTimer);
  const rec = opslag.voortgang(kindId).raceRecord || {};
  const tafels = Array.from({ length: 11 }, (_, i) => i);
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>✖️ Tafels</h1>
    ${tweetalig("Welke tafel wil je oefenen?", "¿Qué tabla quieres practicar?")}
    <div class="tafelkeuze">
      ${tafels.map((t) => `<button class="tafelknop" data-tafel="tafel-${t}"><strong>${t}</strong><span>🏆 ${rec["tafel-" + t] || 0}</span></button>`).join("")}
    </div>
    <button class="spelkaart alletafels" data-tafel="keer">
      <span class="titel">Alle tafels door elkaar</span><span class="sub">🇪🇸 Todas las tablas</span><span class="sub">🏆 record ${rec.keer || 0}</span>
    </button>
  `);
  document.getElementById("terug").onclick = () => rekenraceMenu(kindId);
  app.querySelectorAll("[data-tafel]").forEach((b) => (b.onclick = () => rekenraceStart(kindId, b.dataset.tafel)));
}

function rekenraceStart(kindId, soort) {
  let score = 0, reeks = 0, tijd = RACE_TIJD, bezig = false, q = raceSom(soort);
  const isTafel = soort === "keer" || tafelVan(soort) !== null;
  const naarKeuze = () => (isTafel ? tafelKeuze(kindId) : rekenraceMenu(kindId));
  const stop = () => { clearInterval(raceTimer); naarKeuze(); };

  function teken(melding = "") {
    toon(`
      <div class="spelkop">
        <button class="terug" id="terug">← Stoppen</button>
        <div><span>Punten: ${score}</span></div>
      </div>
      <div class="racebalk"><div id="balk" style="width:${(tijd / RACE_TIJD) * 100}%"></div></div>
      <div class="woordvak"><div class="woord som">${q.tekst} = ?</div></div>
      <div class="opties vier">${q.opties.map((o) => `<button class="optie getal" data-v="${o}">${o}</button>`).join("")}</div>
      <p class="opdracht">${melding || (reeks >= 3 ? `🔥 ${reeks} op rij! Dubbele punten · ¡Puntos dobles!` : "&nbsp;")}</p>
    `);
    document.getElementById("terug").onclick = stop;
    app.querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => antwoord(Number(b.dataset.v), b)));
    kleurBalk();
  }
  function kleurBalk() {
    const balk = document.getElementById("balk");
    if (balk) { balk.style.width = (tijd / RACE_TIJD) * 100 + "%"; balk.classList.toggle("bijna", tijd <= 15); }
  }
  function antwoord(v, knop) {
    if (bezig) return;
    if (v === q.ans) {
      reeks++;
      score += reeks >= 3 ? 2 : 1;
      piep(880);
      q = raceSom(soort, q.tekst);
      teken();
    } else {
      reeks = 0;
      bezig = true;
      piep(180, 0.25, "sawtooth", 0.12);
      knop.classList.add("fout");
      app.querySelectorAll("[data-v]").forEach((x) => { if (Number(x.dataset.v) === q.ans) x.classList.add("goed"); });
      setTimeout(() => { bezig = false; q = raceSom(soort, q.tekst); teken(); }, 900);
    }
  }
  function einde() {
    clearInterval(raceTimer);
    const v = opslag.voortgang(kindId);
    const rec = { ...(v.raceRecord || {}) };
    const nieuw = score > (rec[soort] || 0);
    if (nieuw) rec[soort] = score;
    opslag.wijzigVoortgang(kindId, { raceRecord: rec });
    const sterren = Math.floor(score / 5);
    for (let i = 0; i < sterren; i++) geefSter(kindId);
    if (nieuw) [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => piep(f, 0.15), i * 150));
    toon(`
      <h1>⏱️ Tijd is om!</h1>
      ${esOnder("¡Se acabó el tiempo!")}
      <p class="uitleg"><strong>${score}</strong> punten${sterren ? ` · +${sterren} ⭐` : ""}${nieuw ? "<br>🏆 Nieuw record! · ¡Nuevo récord!" : ""}</p>
      <button class="groot" id="nog">Nog een keer</button>
      <button class="link" id="ander">${isTafel ? "Andere tafel" : "Andere sommen"}</button>
    `);
    document.getElementById("nog").onclick = () => rekenraceStart(kindId, soort);
    document.getElementById("ander").onclick = naarKeuze;
  }

  teken();
  [523, 659, 784].forEach((f, i) => setTimeout(() => piep(f, 0.12), i * 120));
  clearInterval(raceTimer);
  raceTimer = setInterval(() => {
    tijd--;
    kleurBalk();
    if (tijd <= 10 && tijd > 0) piep(660, 0.05, "square", 0.06);
    if (tijd <= 0) einde();
  }, 1000);
}

// Ingelogd via familie.vandokkumburg.com: een kind gaat meteen naar zijn eigen profiel,
// een ouder krijgt ook een eigen profiel (vooraan) en kiest zelf wie er speelt.
let ingelogd = null;
async function naInloggen(ik) {
  ingelogd = ik;
  opslag.noemKinderen();
  const id = ik ? opslag.koppelGebruiker(ik) : null;
  await startSpeeltijd();
  if (!id) return schermGeenInlog();
  opslag.zetLaatsteKind(id);
  await leerstof.laad(ik, opslag.kind(id).leeftijd < 6 ? "jong" : "groot"); // welke spellen en niveaus dit kind ziet
  await sync.start(id); // voortgang van de server erbij (max. 4 s, werkt ook offline)
  schermMenu(id);
}
window.addEventListener("vdk-ingelogd", (e) => naInloggen(e.detail));
if (window.vdkIk) naInloggen(window.vdkIk);
else if (!navigator.onLine && opslag.laatsteKind()) { leerstof.laadLaatste(); schermMenu(opslag.laatsteKind()); } // offline: laatste speler
else schermGeenInlog(); // wordt vervangen zodra de inlog binnen is

// Service worker (sw.js): eerst internet, anders de bewaarde versie, zodat Leren ook offline werkt. Komt er een nieuwe sw.js,
// dan herlaadt de pagina één keer; bij terugkomen in de app wordt opnieuw gekeken.
if (typeof navigator !== "undefined" && "serviceWorker" in navigator && location.protocol === "https:") {
  const had = !!navigator.serviceWorker.controller;
  let herladen = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !herladen) { herladen = true; location.reload(); } });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }).catch(() => {});
}

// ---------- updates ----------
// Versieregel met knop, onderaan het beginscherm (vak kiezen) en het inlogscherm.
function versieRegel() {
  return `<p class="versie">Leren · versie ${VERSIE} · <button class="link" id="updates">Zoek naar updates</button></p>`;
}
function koppelUpdates() {
  const knop = document.getElementById("updates");
  if (!knop) return;
  knop.onclick = () => zoekUpdates(knop);
  // Net herladen voor een nieuwe versie, maar nog steeds de oude? Dan zeggen wat helpt.
  let doel = 0;
  try { doel = Number(sessionStorage.getItem("leren.updateDoel")) || 0; sessionStorage.removeItem("leren.updateDoel"); } catch {}
  if (doel > VERSIE) {
    knop.textContent = `Versie ${doel} lukte nog niet: sluit de app helemaal en open hem opnieuw`;
    setTimeout(() => { knop.textContent = "Zoek naar updates"; }, 15000);
  }
}
// "Zoek naar updates": service worker bijwerken, oude caches weg, pagina opnieuw laden.
async function zoekUpdates(knop) {
  if (knop) { knop.disabled = true; knop.textContent = "Even kijken…"; }
  const nieuwste = await laatsteVersie();
  // Zonder internet niets doen: herladen zou dan alleen maar mislukken
  if (!nieuwste && navigator.onLine === false) {
    if (knop) { knop.textContent = "Geen internet: probeer het straks nog eens"; setTimeout(() => { knop.disabled = false; knop.textContent = "Zoek naar updates"; }, 3000); }
    return;
  }
  if (knop && nieuwste && nieuwste <= VERSIE) { knop.textContent = "Je hebt de nieuwste versie ✓"; setTimeout(() => { knop.disabled = false; knop.textContent = "Zoek naar updates"; }, 2500); return; }
  if (knop) knop.textContent = nieuwste ? `Versie ${nieuwste} ophalen…` : "Opnieuw laden…";
  herlaadNieuw(nieuwste);
}
// Herladen via een adres met ?v=<nummer>, zodat de iPhone niet de oude pagina uit zijn eigen geheugen pakt.
async function herlaadNieuw(n) {
  try { if (n) sessionStorage.setItem("leren.updateDoel", String(n)); } catch {}
  try {
    const regs = (await navigator.serviceWorker?.getRegistrations()) || [];
    await Promise.all(regs.map((r) => r.update().catch(() => {})));
    // De caches blijven staan: de service worker haalt toch eerst van internet, en zonder cache werkt Leren
    // (en Games en de familiepagina) niet meer offline.
  } catch {}
  const u = new URL(location.href);
  u.searchParams.set("v", String(n || Date.now()));
  location.replace(u.href);
}
// ?v= van een vorige update weer uit de adresbalk halen
try {
  const u = new URL(location.href);
  if (u.searchParams.has("v")) { u.searchParams.delete("v"); history.replaceState(history.state, "", u.pathname + u.search + u.hash); }
} catch {}
// Versienummer van de server (staat in js/app.js), zonder browsercache.
async function laatsteVersie() {
  try {
    const t = await (await fetch(`js/app.js?v=${Date.now()}`, { cache: "no-store" })).text();
    return Number((t.match(/export const VERSIE = (\d+);/) || [])[1]) || null;
  } catch { return null; }
}
// Bij terugkomen in de app (of een tabblad dat lang openstaat): is er een nieuwere versie, dan één keer herladen.
if (typeof document !== "undefined" && location.protocol === "https:") {
  const kijk = async () => {
    if (document.visibilityState !== "visible") return;
    const n = await laatsteVersie();
    if (n && n > VERSIE && sessionStorage.getItem("leren.herladenNaar") !== String(n)) {
      sessionStorage.setItem("leren.herladenNaar", String(n));
      herlaadNieuw(n);
    }
  };
  document.addEventListener("visibilitychange", kijk);
  setTimeout(kijk, 3000);
}
