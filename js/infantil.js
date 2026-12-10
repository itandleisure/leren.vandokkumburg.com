// Mis primeras letras: een leerlijn voor de jongste (Infantil 4 años), met dezelfde stappenkaart
// als Aprende a leer. Alles in HOOFDLETTERS (zo leren ze het in Infantil in Spanje), alles wordt
// voorgelezen, geen microfoon. Per stap een paar korte spelletjes:
//
//   conoce   de nieuwe letter zien en horen ("A de abeja")
//   empieza  welk plaatje begint met deze klank? (klanken herkennen)
//   busca    waar is de A? (letter herkennen tussen andere letters)
//   traza    de letter overtrekken met de vinger (uit overtrekken.js)
//   silabas  MA ME MI MO MU: hoor een stukje en tik de tegel
//   palmadas het woord in stukjes klappen
//   palabra  hoor het woord, zie het geschreven, kies het plaatje
//   lee      zie het plaatje, kies het goede woord (MAMÁ of PAPÁ?)
//   nombre / forma  je eigen naam vinden en hem letter voor letter leggen
//   cuento   een klein verhaaltje dat wordt voorgelezen, regel voor regel
//
// Voortgang: voortgang.infantil.hecho = { stapnr: sterren } (samengevoegd in sync.js).

import { overtrek, ALFABET } from "./overtrekken.js";
import { silabasES } from "./hakken.js";
import { lof } from "./lof.js";
import { wachtOpStem } from "./spraak.js";
import { stijl as routeStijl } from "./leesroute.js";

const TAAL = "es-ES";
const RONDES = 4;
const schud = (lijst) => {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const zonderAccent = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "");
const groot = (t) => t.toLocaleUpperCase("es-ES");

// Woorden met plaatje per beginletter (bekende dingen voor een kleuter).
export const WOORDEN = {
  A: [["abeja", "🐝"], ["avión", "✈️"], ["araña", "🕷️"], ["árbol", "🌳"], ["ardilla", "🐿️"]],
  E: [["elefante", "🐘"], ["estrella", "⭐"], ["erizo", "🦔"], ["escoba", "🧹"]],
  I: [["isla", "🏝️"], ["iglesia", "⛪"], ["imán", "🧲"], ["iguana", "🦎"]],
  O: [["oso", "🐻"], ["ojo", "👁️"], ["oveja", "🐑"], ["ola", "🌊"]],
  U: [["uva", "🍇"], ["uno", "1️⃣"], ["unicornio", "🦄"], ["uña", "💅"]],
  M: [["mamá", "👩"], ["mano", "✋"], ["mono", "🐒"], ["moto", "🏍️"], ["miel", "🍯"], ["melón", "🍈"]],
  P: [["papá", "👨"], ["pato", "🦆"], ["pera", "🍐"], ["pez", "🐟"], ["piña", "🍍"], ["pelota", "⚽"]],
  L: [["luna", "🌙"], ["león", "🦁"], ["limón", "🍋"], ["lupa", "🔍"], ["lobo", "🐺"]],
  S: [["sol", "☀️"], ["sapo", "🐸"], ["sopa", "🍲"], ["seta", "🍄"], ["silla", "🪑"]],
};
const ALLE = Object.values(WOORDEN).flat();
const plaatjeVan = (w) => ALLE.find((x) => x[0] === w)?.[1] || "";

const vocal = (l) => ({ conoce: l, empieza: l, busca: l, traza: l });
// De stappen, in de volgorde van Infantil 4 años: eerst de klinkers, je naam, dan M, P, L, S en de eerste woordjes.
export const PASOS = [
  { nr: 1, letra: "A", titulo: "La A", juegos: vocal("A") },
  { nr: 2, letra: "E", titulo: "La E", juegos: vocal("E") },
  { nr: 3, letra: "I", titulo: "La I", juegos: vocal("I") },
  { nr: 4, letra: "O", titulo: "La O", juegos: vocal("O") },
  { nr: 5, letra: "U", titulo: "La U", juegos: vocal("U") },
  { nr: 6, letra: "AEIOU", titulo: "Las vocales", juegos: { silabas: ["a", "e", "i", "o", "u"], busca: "AEIOU", palmadas: ["oso", "uva", "ojo", "ola", "abeja", "isla", "uno"] } },
  { nr: 7, letra: "👧", titulo: "Mi nombre", juegos: { nombre: true, forma: true, traza: "NOMBRE" } },
  { nr: 8, letra: "M", titulo: "La M", juegos: { conoce: "M", silabas: ["ma", "me", "mi", "mo", "mu"], empieza: "M", traza: "M" } },
  { nr: 9, letra: "MAMÁ", titulo: "MAMÁ", juegos: { palabra: ["mamá", "mono", "moto", "mano", "oso", "uva"], lee: [["mamá", "oso"], ["mamá", "uva"], ["mono", "mamá"], ["moto", "mano"]], palmadas: ["mamá", "mano", "mono", "moto", "miel", "melón"] } },
  { nr: 10, letra: "P", titulo: "La P", juegos: { conoce: "P", silabas: ["pa", "pe", "pi", "po", "pu"], empieza: "P", traza: "P" } },
  { nr: 11, letra: "PAPÁ", titulo: "PAPÁ", juegos: { palabra: ["papá", "mamá", "pato", "pera", "piña", "pelota"], lee: [["papá", "mamá"], ["mamá", "papá"], ["pato", "papá"], ["pera", "pato"]], busca: "MPAEIOU" } },
  { nr: 12, letra: "L", titulo: "La L", juegos: { conoce: "L", silabas: ["la", "le", "li", "lo", "lu"], empieza: "L", traza: "L" } },
  { nr: 13, letra: "S", titulo: "La S", juegos: { conoce: "S", silabas: ["sa", "se", "si", "so", "su"], empieza: "S", traza: "S" } },
  { nr: 14, letra: "OSO", titulo: "OSO, SOL", juegos: { palabra: ["oso", "sol", "sapo", "sopa", "luna", "lupa", "ola"], lee: [["oso", "sol"], ["sol", "ola"], ["sapo", "sopa"], ["luna", "lupa"]], palmadas: ["oso", "sol", "sapo", "luna", "limón", "pelota", "elefante"] } },
  {
    nr: 15, letra: "📖", titulo: "Mi cuento",
    juegos: {
      cuento: { titulo: "MI OSO", lineas: [["MI MAMÁ.", "👩"], ["MI PAPÁ.", "👨"], ["MI OSO.", "🐻"], ["MI OSO Y YO.", "🐻"], ["¡SOL, SOL!", "☀️"]] },
      lee: [["oso", "sol"], ["mamá", "papá"], ["papá", "pato"], ["sol", "sopa"]],
    },
  },
];
const MAX = PASOS.length;
const pasoVan = (nr) => PASOS.find((p) => p.nr === nr);
// Volgorde van de spelletjes binnen een stap.
const VOLGORDE = ["conoce", "nombre", "cuento", "silabas", "empieza", "palabra", "lee", "busca", "forma", "palmadas", "traza"];

let c = null; // { kindId, app, toon, esc, spreek, spreekReeks, geefSter, tweetalig, opslag, esOuder, terug, naam, piep, klap, zetOpruimen }

// ---------- voortgang ----------
const stand = () => c.opslag.voortgang(c.kindId).infantil || { hecho: {} };
function bewaar(nr, sterren) {
  const s = stand();
  c.opslag.wijzigVoortgang(c.kindId, { infantil: { ...s, hecho: { ...s.hecho, [nr]: Math.max(sterren, s.hecho[nr] || 0) } } });
}
const volgendePaso = () => (PASOS.find((p) => !stand().hecho[p.nr]) || PASOS[MAX - 1]).nr;
const open = (nr) => c.esOuder || nr <= volgendePaso();

export function infantilSub(v) {
  const hecho = v.infantil?.hecho || {};
  if (!Object.keys(hecho).length) return "Infantil 4 años · Letras, sílabas y mi nombre";
  const vol = PASOS.find((p) => !hecho[p.nr]);
  return vol ? `Paso ${vol.nr} de ${MAX} · ${vol.titulo}` : `¡Los ${MAX} pasos hechos! 🏆`;
}
export const AANTAL_PASOS = MAX;
export const pasoTitel = (nr) => pasoVan(nr)?.titulo;

export function abrirInfantil(ctx) {
  c = ctx;
  routeStijl();
  stijl();
  mapa();
}

const zeg = (t) => c.spreek(t, TAAL);
const reeks = (...t) => c.spreekReeks(t.map((x) => [x, TAAL]));
const naamLetter = (l) => ALFABET.es.namen[zonderAccent(l)] || l.toLowerCase();
const later = (f, ms) => { const el = c.app.firstElementChild; setTimeout(() => c.app.contains(el) && f(), ms); };
// Pas door als het voorlezen klaar is (het kind hoort het woord helemaal), maar minstens na `minMs`.
const naStem = (f, minMs = 1200) => {
  const el = c.app.firstElementChild;
  Promise.all([wachtOpStem(), new Promise((k) => setTimeout(k, minMs))]).then(() => c.app.contains(el) && f());
};

// ---------- kaart ----------
function mapa() {
  const s = stand();
  const n = Object.keys(s.hecho).length;
  const volgende = volgendePaso();
  const tegels = PASOS.map((p) => {
    const st = s.hecho[p.nr] || 0;
    const isOpen = open(p.nr);
    const klasse = st ? "klaar" : p.nr === volgende ? "nu" : isOpen ? "" : "dicht";
    return `<button class="lr-tegel ${klasse}" data-nr="${p.nr}" ${isOpen ? "" : "disabled"}>
      <span class="lr-nr">${p.nr}</span>
      <span class="lr-letra ${isOpen && p.letra.length > 4 ? "lang" : ""}">${isOpen ? c.esc(p.letra) : "🔒"}</span>
      <span class="lr-ster">${st ? "⭐".repeat(st) : p.nr === volgende ? "▶" : ""}</span>
    </button>`;
  }).join("");
  c.toon(`
    <button class="terug" id="terug">← Spaans</button>
    <h1>🐣 Mis primeras letras</h1>
    <p class="ondertitel">🇳🇱 Letters, klanken en je eigen naam</p>
    <div class="lr-balk"><div style="width:${Math.round((n / MAX) * 100)}%"></div></div>
    <p class="teller">${n} van ${MAX} stappen klaar</p>
    <button class="groot" id="verder">▶ ${n ? "¡Seguimos!" : "¡Empezamos!"} ${c.esc(pasoVan(volgende).titulo)}</button>
    <div class="lr-kaart">${tegels}</div>
    ${c.tweetalig("Eén stap per dag is genoeg (5 minuutjes). Alles wordt voorgelezen; tik op 🔊 om het nog eens te horen.", "Un paso al día es suficiente. Toca 🔊 para escuchar otra vez.", "uitleg lr-uitleg")}
  `);
  document.getElementById("terug").onclick = c.terug;
  document.getElementById("verder").onclick = () => paso(volgende);
  c.app.querySelectorAll(".lr-tegel:not([disabled])").forEach((b) => (b.onclick = () => paso(Number(b.dataset.nr))));
  zeg(n ? "¡Seguimos!" : "¡Vamos a aprender las letras!");
}

// ---------- een stap ----------
function paso(nr) {
  const p = pasoVan(nr);
  const r = { p, delen: VOLGORDE.filter((j) => p.juegos[j] !== undefined), stap: 0, goed: 0, totaal: 0 };
  volgende(r);
}
function volgende(r) {
  const j = r.delen[r.stap];
  if (!j) return fin(r);
  r.stap++;
  SPELLEN[j](r, r.p.juegos[j], () => volgende(r));
}
// Een vraag is af: telt mee voor de sterren van de stap en geeft een sticker-ster.
function punt(r, inEenKeer) {
  r.totaal++;
  if (inEenKeer) { r.goed++; c.geefSter(c.kindId); }
}

const kop = (r) => {
  const bol = r.delen.map((_, i) => `<span class="bol ${i < r.stap - 1 ? "klaar" : i === r.stap - 1 ? "nu" : ""}"></span>`).join("");
  return `<div class="spelkop">
    <button class="terug" id="terug">← Stoppen</button>
    <div><span>Paso ${r.p.nr} · ${c.esc(r.p.titulo)}</span><span class="bolletjes">${bol}</span></div>
  </div>`;
};
const koppelTerug = () => (document.getElementById("terug").onclick = mapa);

// Een rij keuzevragen. `maak(i)` geeft { html, opdracht, zegVraag, goed(knop) → bool, bijGoed }.
function keuzes(r, aantal, maak, klaar) {
  let i = 0;
  const vraag = () => {
    if (i >= aantal) return klaar();
    const v = maak(i);
    c.toon(`
      ${kop(r)}
      <div class="woordvak ki-vak">${v.vak}<button class="ki-oor" id="hoor" aria-label="Escuchar">🔊</button></div>
      ${v.opdracht}
      <div class="ki-keuzes ki-s-${v.soort || "plaatje"}">${v.knoppen.map((k, n) => `<button class="optie ki-keuze" data-n="${n}">${k}</button>`).join("")}</div>
    `);
    koppelTerug();
    document.getElementById("hoor").onclick = v.zegVraag;
    later(v.zegVraag, 250);
    let eerste = true;
    const knoppen = [...c.app.querySelectorAll(".ki-keuze")];
    knoppen.forEach((b) => (b.onclick = () => {
      if (v.goed(Number(b.dataset.n))) {
        b.classList.add("goed");
        knoppen.forEach((x) => (x.disabled = true));
        punt(r, eerste);
        v.bijGoed?.();
        i++;
        naStem(vraag);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eerste = false;
        v.zegVraag();
      }
    }));
  };
  vraag();
}

// ---------- de spelletjes ----------
const SPELLEN = {
  // De nieuwe letter: groot in beeld, met een voorbeeldwoord. Tik op de letter of het plaatje.
  conoce(r, letra, klaar) {
    const voorbeelden = WOORDEN[letra].slice(0, 3);
    const naam = naamLetter(letra);
    const vocaal = "AEIOU".includes(letra);
    const lijst = voorbeelden.map(([w, e]) => `<button class="ki-vb" data-w="${w}"><span>${e}</span><b>${c.esc(groot(w))}</b></button>`).join("");
    c.toon(`
      ${kop(r)}
      <div class="woordvak">
        <button class="ki-groteletter" id="letter">${letra}</button>
        <div class="ki-vbs">${lijst}</div>
      </div>
      ${c.tweetalig(`Dit is de <b>${letra}</b>. Tik op de letter of een plaatje.`, `Esta es la <b>${letra}</b>. Toca la letra o un dibujo.`)}
      <button class="groot" id="verder">¡Vamos! →</button>
    `);
    koppelTerug();
    const intro = () => reeks(`Esta es la ${naam}.`, ...voorbeelden.map(([w]) => vocaal ? `${naam}, ${w}` : `${silabasES(w)[0]}, ${w}`));
    document.getElementById("letter").onclick = intro;
    c.app.querySelectorAll(".ki-vb").forEach((b) => (b.onclick = () => zeg(b.dataset.w)));
    later(intro, 300);
    document.getElementById("verder").onclick = klaar;
  },

  // Welk plaatje begint met deze klank? Bij klinkers zeggen we de klank, bij medeklinkers het eerste stukje (ma).
  empieza(r, letra, klaar) {
    const goede = schud(WOORDEN[letra]);
    const anders = ALLE.filter(([w]) => groot(zonderAccent(w))[0] !== letra);
    keuzes(r, RONDES, (i) => {
      const [w, e] = goede[i % goede.length];
      const klank = "AEIOU".includes(letra) ? letra.toLowerCase() : silabasES(w)[0];
      const opties = schud([[w, e], ...schud(anders).slice(0, i < 2 ? 1 : 2)]);
      return {
        vak: `<div class="ki-klank">${letra}</div>`,
        opdracht: c.tweetalig(`Welk plaatje begint met <b>${c.esc(klank)}</b>?`, `¿Qué dibujo empieza por <b>${c.esc(klank)}</b>?`),
        zegVraag: () => reeks(`¿Qué empieza por ${klank}?`, klank),
        knoppen: opties.map((o) => o[1]),
        goed: (n) => opties[n][0] === w,
        bijGoed: () => zeg(`¡Sí! ${klank}, ${w}`),
      };
    }, klaar);
  },

  // Waar is de A? Kies de goede letter uit een paar letters.
  busca(r, letras, klaar) {
    const doelen = schud([...letras, ...letras]).filter((l, i, a) => l !== a[i - 1]);
    const bekend = "AEIOUMPLS".split("");
    keuzes(r, RONDES, (i) => {
      const l = doelen[i % doelen.length];
      const opties = schud([l, ...schud(bekend.filter((x) => x !== l)).slice(0, i < 2 ? 2 : 3)]);
      // Een plaatje met het woord erbij, zodat je ziet waar het over gaat (de eerste letter gekleurd).
      const vb = schud(WOORDEN[l] || [])[0];
      const w = vb ? groot(vb[0]) : "";
      return {
        soort: "letter",
        vak: vb
          ? `<div class="ki-busca"><span class="ki-busca-pl">${vb[1]}</span><b class="ki-busca-w"><span>${c.esc(w[0])}</span>${c.esc(w.slice(1))}</b></div>`
          : `<div class="ki-klank">🔎</div>`,
        opdracht: c.tweetalig(`Waar is de <b>${l}</b>?`, `¿Dónde está la <b>${naamLetter(l)}</b>?`),
        zegVraag: () => zeg(`¿Dónde está la ${naamLetter(l)}?`),
        knoppen: opties,
        goed: (n) => opties[n] === l,
        bijGoed: () => (vb ? reeks(`¡Muy bien! La ${naamLetter(l)}.`, vb[0]) : zeg(`¡Muy bien! La ${naamLetter(l)}.`)),
      };
    }, klaar);
  },

  // MA ME MI MO MU: eerst het rijtje voorlezen, dan 5 keer een stukje horen en de tegel tikken.
  silabas(r, grepen, klaar) {
    const vragen = schud(grepen);
    let i = 0;
    const scherm = () => {
      c.toon(`
        ${kop(r)}
        <button class="woordvak silabariovraag" id="hoor" aria-label="Escuchar"><span class="groot-oor">🔊</span></button>
        ${c.tweetalig("Welk stukje hoor je?", "¿Qué sílaba oyes?")}
        <div class="silabariotegels">${grepen.map((g) => `<button class="optie tegel" data-g="${g}">${groot(g)}</button>`).join("")}</div>
      `);
      koppelTerug();
    };
    const vraag = () => {
      if (i >= vragen.length) return klaar();
      scherm();
      const g = vragen[i];
      const zegG = () => zeg(g);
      document.getElementById("hoor").onclick = zegG;
      let eerste = true;
      const tegels = [...c.app.querySelectorAll(".tegel")];
      tegels.forEach((b) => (b.onclick = () => {
        if (b.dataset.g === g) {
          b.classList.add("goed");
          tegels.forEach((x) => (x.disabled = true));
          punt(r, eerste);
          reeks(lof("es"), g);
          i++;
          naStem(vraag);
        } else { b.classList.add("fout"); b.disabled = true; eerste = false; zegG(); }
      }));
      if (i === 0) {
        // het rijtje opzeggen, met de tegel die oplicht (zoals de juf)
        tegels.forEach((t) => (t.disabled = true));
        grepen.forEach((s, k) => later(() => { tegels.forEach((t, j) => t.classList.toggle("licht", j === k)); zeg(s); }, 300 + k * 900));
        later(() => { tegels.forEach((t) => { t.classList.remove("licht"); t.disabled = false; }); zegG(); }, 300 + grepen.length * 900 + 200);
      } else later(zegG, 250);
    };
    vraag();
  },

  // Hoor het woord en zie het geschreven: welk plaatje is het?
  palabra(r, woorden, klaar) {
    const doelen = schud(woorden).slice(0, RONDES);
    keuzes(r, doelen.length, (i) => {
      const w = doelen[i];
      const opties = schud([w, ...schud(woorden.filter((x) => x !== w && plaatjeVan(x) !== plaatjeVan(w))).slice(0, i < 2 ? 1 : 2)]);
      return {
        vak: `<div class="ki-woord">${c.esc(groot(w))}</div>`,
        opdracht: c.tweetalig("Wat staat er? Kies het plaatje.", "¿Qué pone? Elige el dibujo."),
        zegVraag: () => zeg(w),
        knoppen: opties.map(plaatjeVan),
        goed: (n) => opties[n] === w,
        bijGoed: () => zeg(`¡Sí! ${w}`),
      };
    }, klaar);
  },

  // Zie het plaatje: welk woord hoort erbij? (twee geschreven woorden, eerst lezen, 🔊 mag altijd)
  lee(r, paren, klaar) {
    const lijst = schud(paren);
    keuzes(r, lijst.length, (i) => {
      const [w, ander] = lijst[i];
      const opties = schud([w, ander]);
      return {
        soort: "woord",
        vak: `<div class="ki-klank">${plaatjeVan(w)}</div>`,
        opdracht: c.tweetalig("Welk woord hoort bij het plaatje?", "¿Qué palabra es?"),
        zegVraag: () => zeg(w),
        knoppen: opties.map((o) => c.esc(groot(o))),
        goed: (n) => opties[n] === w,
        bijGoed: () => zeg(`¡Sí! ${w}`),
      };
    }, klaar);
  },

  // Het woord in stukjes klappen: tik op 👏 bij elk stukje, dan ✔️.
  palmadas(r, woorden, klaar) {
    const lijst = schud(woorden).slice(0, RONDES);
    let i = 0;
    const vraag = () => {
      if (i >= lijst.length) return klaar();
      const w = lijst[i], delen = silabasES(w);
      let geklapt = 0, eerste = true, bezig = false;
      c.toon(`
        ${kop(r)}
        <button class="woordvak klankplaatje" id="hoor" aria-label="Escuchar"><span class="plaatje">${plaatjeVan(w)}</span><span class="luister">🔊</span></button>
        ${c.tweetalig("Klap het woord! Tik op de handen bij elk stukje.", "¡Da una palmada en cada sílaba!")}
        <div class="klaprij" id="klaprij"></div>
        <button class="klapknop" id="klap" aria-label="Palmada">👏</button>
        <div class="klapknoppen">
          <button class="link verborgen" id="opnieuw">🔁 Otra vez</button>
          <button class="groot verborgen" id="listo">✔️ ¡Listo!</button>
        </div>
      `);
      koppelTerug();
      const rij = document.getElementById("klaprij"), knop = document.getElementById("klap");
      const listo = document.getElementById("listo"), opnieuw = document.getElementById("opnieuw");
      const toonKnoppen = (aan) => [listo, opnieuw].forEach((b) => b.classList.toggle("verborgen", !aan));
      document.getElementById("hoor").onclick = () => bezig || zeg(w);
      later(() => (i === 0 ? reeks("Escucha y da palmadas.", w) : zeg(w)), 250);
      knop.onclick = () => {
        if (bezig || geklapt >= 6) return;
        c.klap();
        geklapt++;
        rij.insertAdjacentHTML("beforeend", `<span class="klaphand">👏</span>`);
        toonKnoppen(true);
      };
      opnieuw.onclick = () => { if (!bezig) { geklapt = 0; rij.innerHTML = ""; toonKnoppen(false); } };
      const voorklappen = (daarna) => {
        bezig = true;
        rij.innerHTML = "";
        delen.forEach((d, k) => later(() => { c.klap(); rij.insertAdjacentHTML("beforeend", `<span class="klapgreep">${c.esc(groot(d))}</span>`); zeg(d); }, 400 + k * 1000));
        later(() => { zeg(w); bezig = false; daarna(); }, 400 + delen.length * 1000 + 200);
      };
      listo.onclick = () => {
        if (bezig) return;
        toonKnoppen(false);
        if (geklapt === delen.length) {
          punt(r, eerste);
          knop.disabled = true;
          voorklappen(() => { i++; naStem(vraag); });
        } else {
          eerste = false;
          rij.classList.add("fout");
          zeg("Escucha.");
          later(() => rij.classList.remove("fout"), 800);
          later(() => voorklappen(() => later(() => { geklapt = 0; rij.innerHTML = ""; zeg("¡Ahora tú!"); }, 1200)), 900);
        }
      };
    };
    vraag();
  },

  // Welke is jouw naam? Kies je naam tussen andere namen.
  nombre(r, _, klaar) {
    const mijn = groot(c.naam || "YO");
    const andere = ["SVEN", "ANA", "LUCAS", "LOLA", "PABLO", "SARA", "MAMÁ", "PAPÁ", "HUGO", "NOA"].filter((n) => n !== mijn);
    keuzes(r, 3, (i) => {
      const opties = schud([mijn, ...schud(andere).slice(0, i + 1)]);
      return {
        soort: "woord",
        vak: `<div class="ki-klank">👧🧒</div>`,
        opdracht: c.tweetalig("Waar staat jouw naam?", "¿Dónde está tu nombre?"),
        zegVraag: () => zeg("¿Dónde está tu nombre?"),
        knoppen: opties.map(c.esc),
        goed: (n) => opties[n] === mijn,
        bijGoed: () => zeg(`¡Sí! ${c.naam}`),
      };
    }, klaar);
  },

  // Je naam leggen: de letters staan door elkaar, tik ze op volgorde.
  forma(r, _, klaar) {
    const mijn = [...groot(c.naam || "YO")].filter((l) => /\p{L}/u.test(l)).slice(0, 8);
    let rondes = 0;
    const ronde = () => {
      if (rondes >= 2) return klaar();
      let pos = 0, fouten = 0;
      const stukjes = schud(mijn.map((l, k) => ({ l, k })));
      c.toon(`
        ${kop(r)}
        <div class="woordvak ki-vak">
          <div class="ki-naam">${mijn.map((l, k) => `<span class="ki-vakje" data-k="${k}">${rondes === 0 ? `<i>${c.esc(l)}</i>` : ""}</span>`).join("")}</div>
          <button class="ki-oor" id="hoor" aria-label="Escuchar">🔊</button>
        </div>
        ${c.tweetalig(rondes === 0 ? "Leg je naam: tik de letters op volgorde." : "Nog een keer, nu zonder voorbeeld!", rondes === 0 ? "Escribe tu nombre: toca las letras en orden." : "¡Otra vez, ahora sin ayuda!")}
        <div class="ki-keuzes ki-s-letter">${stukjes.map((s, n) => `<button class="optie ki-keuze" data-n="${n}">${c.esc(s.l)}</button>`).join("")}</div>
      `);
      koppelTerug();
      const zegNaam = () => zeg(c.naam || "yo");
      document.getElementById("hoor").onclick = zegNaam;
      later(() => reeks("Escribe tu nombre.", c.naam || "yo"), 250);
      c.app.querySelectorAll(".ki-keuze").forEach((b) => (b.onclick = () => {
        const s = stukjes[Number(b.dataset.n)];
        if (s.l === mijn[pos]) {
          b.disabled = true;
          b.classList.add("goed");
          c.app.querySelector(`.ki-vakje[data-k="${pos}"]`).innerHTML = c.esc(s.l);
          c.app.querySelector(`.ki-vakje[data-k="${pos}"]`).classList.add("vol");
          zeg(naamLetter(s.l));
          pos++;
          if (pos === mijn.length) {
            punt(r, fouten === 0);
            rondes++;
            later(() => { zeg(`¡Muy bien! ${c.naam}`); naStem(ronde); }, 700);
          }
        } else {
          fouten++;
          b.classList.add("fout");
          later(() => b.classList.remove("fout"), 450);
          zeg(naamLetter(mijn[pos]));
        }
      }));
    };
    ronde();
  },

  // Letter overtrekken (of de letters van je naam, één voor één).
  traza(r, wat, klaar) {
    const letters = wat === "NOMBRE"
      ? [...new Set([...zonderAccent(groot(c.naam || "YO"))].filter((l) => /[A-ZÑ]/.test(l)))].slice(0, 4)
      : [wat];
    let i = 0;
    const volgende = () => {
      if (i >= letters.length) return klaar();
      const l = letters[i];
      c.toon(`
        ${kop(r)}
        <div class="overtrekkop">
          <button class="overtrekletter" id="hoor" aria-label="Escuchar">${l} <span>🔊</span></button>
          ${wat === "NOMBRE" ? `<div class="overtrekwoord">${c.esc(groot(c.naam || ""))}</div>` : ""}
        </div>
        <div class="overtrekvak"><canvas id="doek"></canvas></div>
        <p class="teller" id="stand">Empieza en el punto verde · Begin bij het groene bolletje</p>
      `);
      koppelTerug();
      const zegL = () => zeg(`La ${naamLetter(l)}`);
      document.getElementById("hoor").onclick = zegL;
      later(() => reeks(`Repasa la ${naamLetter(l)} con el dedo.`), 250);
      c.zetOpruimen(overtrek(document.getElementById("doek"), l, {
        tik: (n) => c.piep(420 + n * 3, 0.03, "triangle", 0.04),
        bijStap: (n) => c.piep(660 + n * 80, 0.12),
        klaar: () => {
          [523, 659, 784, 1047].forEach((f, k) => setTimeout(() => c.piep(f, 0.15), k * 120));
          punt(r, true);
          zeg(`¡Muy bien! La ${naamLetter(l)}.`);
          document.getElementById("stand").innerHTML = `🎉 ¡Muy bien! <b>${l}</b>`;
          i++;
          naStem(volgende, 1500);
        },
      }));
    };
    volgende();
  },

  // Een klein verhaaltje: regel voor regel voorgelezen, het kind kijkt en wijst mee.
  cuento(r, cu, klaar) {
    c.toon(`
      ${kop(r)}
      <div class="lr-cuento ki-cuento">
        <h2>${c.esc(cu.titulo)}</h2>
        ${cu.lineas.map(([z, e], k) => `<button class="lr-regel ki-regel" data-k="${k}"><span class="ki-e">${e}</span><span>${c.esc(z)}</span></button>`).join("")}
      </div>
      ${c.tweetalig("Luister en wijs mee. Tik op een regel om hem nog eens te horen.", "Escucha y señala. Toca una frase para oírla otra vez.", "uitleg lr-tip")}
      <button class="groot" id="verder">✔ ¡Ya está!</button>
    `);
    koppelTerug();
    const regels = [...c.app.querySelectorAll(".ki-regel")];
    regels.forEach((b) => (b.onclick = () => { regels.forEach((x) => x.classList.toggle("aan", x === b)); zeg(groot(cu.lineas[Number(b.dataset.k)][0]).toLowerCase()); }));
    // alles voorlezen, met de regel die klinkt in geel
    const lees = (k) => {
      regels.forEach((x, j) => x.classList.toggle("aan", j === k));
      if (k >= regels.length) return;
      zeg(cu.lineas[k][0].toLowerCase());
      later(() => lees(k + 1), 1200 + cu.lineas[k][0].length * 90);
    };
    later(() => { zeg(cu.titulo.toLowerCase()); later(() => lees(0), 1500); }, 300);
    document.getElementById("verder").onclick = klaar;
  },
};

// ---------- einde van een stap ----------
function fin(r) {
  const score = r.totaal ? r.goed / r.totaal : 1;
  const sterren = score >= 0.85 ? 3 : score >= 0.6 ? 2 : 1;
  bewaar(r.p.nr, sterren);
  const vol = pasoVan(r.p.nr + 1);
  [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => c.piep(f, 0.18), i * 140));
  c.toon(`
    <h1>${"⭐".repeat(sterren)}${"☆".repeat(3 - sterren)}</h1>
    <div class="woordvak"><div class="ki-groteletter klein">${c.esc(r.p.letra)}</div><p class="lr-fin-tekst">${c.esc(r.p.titulo)}</p></div>
    ${c.tweetalig("Goed gedaan! Je bent een kampioen.", "¡Muy bien! ¡Eres un campeón!", "uitleg")}
    ${vol ? `<button class="groot" id="volgende">Siguiente: ${c.esc(vol.titulo)} →</button>` : `<p class="uitleg">🏆 ¡Has terminado todos los pasos!</p>`}
    <button class="lr-knop" id="kaart">🗺️ Naar de kaart · Al mapa</button>
    ${sterren < 3 ? `<button class="lr-knop" id="nogmaals">🔁 Otra vez</button>` : ""}
  `);
  zeg(sterren === 3 ? "¡Genial! ¡Tres estrellas!" : lof("es"));
  if (vol) document.getElementById("volgende").onclick = () => paso(vol.nr);
  document.getElementById("kaart").onclick = mapa;
  const nog = document.getElementById("nogmaals");
  if (nog) nog.onclick = () => paso(r.p.nr);
}

// ---------- opmaak ----------
function stijl() {
  if (document.getElementById("ki-stijl")) return;
  const s = document.createElement("style");
  s.id = "ki-stijl";
  s.textContent = `
.ki-vak { position: relative; min-height: 8rem; display: flex; align-items: center; justify-content: center; }
.ki-oor { position: absolute; right: .8rem; bottom: .6rem; background: var(--paars-licht); border-radius: 50%; width: 3.2rem; height: 3.2rem; font-size: 1.6rem; }
.ki-klank { font-size: clamp(4.5rem, 20vw, 7rem); font-weight: 800; color: var(--paars); line-height: 1.1; }
.ki-woord { font-size: clamp(3rem, 14vw, 5rem); font-weight: 800; color: var(--paars); letter-spacing: .06em; }
.ki-keuzes { display: grid; grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr)); gap: 1rem; margin-top: .5rem; }
.ki-s-plaatje .ki-keuze { font-size: clamp(3.5rem, 16vw, 5.5rem); padding: 1rem 0; }
.ki-s-letter .ki-keuze { font-size: clamp(3rem, 15vw, 5rem); font-weight: 800; color: var(--paars); padding: .6rem 0; }
.ki-s-woord .ki-keuze { font-size: clamp(2rem, 9vw, 3.2rem); font-weight: 800; color: var(--paars); padding: 1rem .4rem; letter-spacing: .05em; }
.ki-keuze.goed { color: #fff; }
.ki-groteletter { font-size: clamp(6rem, 30vw, 10rem); font-weight: 800; color: var(--paars); line-height: 1; background: none; }
.ki-groteletter.klein { font-size: clamp(3rem, 14vw, 5rem); }
.ki-vbs { display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem; margin-top: .6rem; }
.ki-busca { display: flex; flex-direction: column; align-items: center; gap: .2rem; }
.ki-busca-pl { font-size: clamp(3.5rem, 16vw, 5rem); line-height: 1.1; }
.ki-busca-w { font-size: 1.8rem; letter-spacing: .05em; color: var(--paars); }
.ki-busca-w span { color: #e17055; }
.ki-vb { background: var(--paars-licht); border-radius: 1rem; padding: .5rem .8rem; display: flex; flex-direction: column; align-items: center; }
.ki-vb span { font-size: 2.6rem; line-height: 1.1; }
.ki-vb b { font-size: 1.1rem; color: var(--paars); }
.ki-vb b::first-letter { color: #e17055; }
.ki-naam { display: flex; justify-content: center; gap: .4rem; flex-wrap: wrap; margin: .4rem 2.6rem .4rem 0; }
.ki-vakje { width: clamp(3rem, 13vw, 4.5rem); height: clamp(3.6rem, 15vw, 5.2rem); border-bottom: 4px solid var(--paars); font-size: clamp(2.4rem, 11vw, 3.8rem); font-weight: 800; color: var(--paars); display: flex; align-items: center; justify-content: center; }
.ki-vakje i { font-style: normal; opacity: .25; }
.ki-vakje.vol { color: var(--groen); animation: plop .3s; }
.ki-cuento .ki-regel { width: 100%; background: none; text-align: left; justify-content: flex-start; align-items: center; gap: .8rem; font-weight: 800; letter-spacing: .04em; }
.ki-cuento .ki-e { font-size: 2.2rem; }
.lr-fin-tekst { font-size: 1.4rem; font-weight: 800; color: var(--paars); margin: .2rem 0 0; }
`;
  document.head.appendChild(s);
}
