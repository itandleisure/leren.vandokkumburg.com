// Aprende a leer: stap voor stap Spaans leren lezen (data in lectura.js).
// Per les: nieuwe letter met zijn sílabas → sílabas horen en kiezen → woorden lezen →
// zinnen lezen → een kort verhaal met vragen (waar of niet waar). Geen microfoon:
// het kind leest zelf en laat met een keuze zien dat hij het begrepen heeft.
// Hulp (🔊 of op een woord tikken) mag altijd; een ster krijg je als het zonder hulp in één keer goed is.

import { LECCIONES, deel, woordenVan } from "./lectura.js";
import { silabasES } from "./hakken.js";
import { wachtOpStem } from "./spraak.js";

const TAAL = "es-ES";
// Pas door als het voorlezen klaar is (het kind hoort het woord helemaal), maar minstens na `minMs`.
const naStem = (f, minMs) => Promise.all([wachtOpStem(), new Promise((k) => setTimeout(k, minMs))]).then(f);
const AANTAL = { silabas: 6, palabras: 6, frases: 4, inicio: 6 };
const schud = (lijst) => {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const MAX = LECCIONES.length;
const lesVan = (nr) => LECCIONES.find((l) => l.nr === nr);

let c = null; // context uit app.js: { kindId, app, toon, esc, spreek, spreekReeks, geefSter, melding, tweetalig, opslag, esOuder, terug }

// ---------- voortgang ----------
const stand = () => c.opslag.voortgang(c.kindId).lectura || { hecho: {} };
function bewaar(nr, sterren) {
  const s = stand();
  const hecho = { ...s.hecho, [nr]: Math.max(sterren, s.hecho[nr] || 0) };
  c.opslag.wijzigVoortgang(c.kindId, { lectura: { ...s, hecho } });
}
const klaar = (nr) => !!stand().hecho[nr];
// De eerste les die nog niet af is: die en alles ervoor is open.
const volgendeLes = () => (LECCIONES.find((l) => !klaar(l.nr)) || LECCIONES[MAX - 1]).nr;
const open = (nr) => c.esOuder || nr <= volgendeLes();

// Korte samenvatting voor het blokje in het menu.
export function lecturaSub(v) {
  const hecho = v.lectura?.hecho || {};
  const n = Object.keys(hecho).length;
  if (!n) return "Stap voor stap leren lezen · Paso a paso";
  const vol = LECCIONES.find((l) => !hecho[l.nr]);
  return vol ? `Stap ${vol.nr} van ${MAX} · ${vol.titulo}` : `Alle ${MAX} stappen klaar! 🏆`;
}

export function abrirLectura(ctx) {
  c = ctx;
  stijl();
  mapa();
}

// ---------- kaart met alle stappen ----------
function mapa() {
  const s = stand();
  const n = Object.keys(s.hecho).length;
  const volgende = volgendeLes();
  const tegels = LECCIONES.map((l) => {
    const st = s.hecho[l.nr] || 0;
    const isOpen = open(l.nr);
    const klasse = st ? "klaar" : l.nr === volgende ? "nu" : isOpen ? "" : "dicht";
    return `<button class="lr-tegel ${klasse}" data-nr="${l.nr}" ${isOpen ? "" : "disabled"}>
      <span class="lr-nr">${l.nr}</span>
      <span class="lr-letra ${l.letra.length > 3 ? "lang" : ""}">${isOpen ? c.esc(l.letra) : "🔒"}</span>
      <span class="lr-ster">${st ? "⭐".repeat(st) : l.nr === volgende ? "▶" : ""}</span>
    </button>`;
  }).join("");
  c.toon(`
    <button class="terug" id="terug">← Spaans</button>
    <h1>📚 Aprende a leer</h1>
    <p class="ondertitel">🇳🇱 Stap voor stap leren lezen</p>
    <div class="lr-balk"><div style="width:${Math.round((n / MAX) * 100)}%"></div></div>
    <p class="teller">${n} van ${MAX} stappen klaar</p>
    <button class="groot" id="verder">▶ ${n ? "Verder" : "Empezar"}: ${c.esc(lesVan(volgende).titulo)}</button>
    ${n >= 2 ? `<button class="lr-knop" id="repaso">🔁 Repaso · Herhalen (10 vragen)</button>` : ""}
    <div class="lr-kaart">${tegels}</div>
    ${c.tweetalig("Elke dag één stap (of een herhaling) is genoeg. Een ster krijg je als je het zelf leest, zonder 🔊.", "Un paso al día es suficiente. Ganas una estrella si lo lees tú solo, sin 🔊.", "uitleg lr-uitleg")}
  `);
  document.getElementById("terug").onclick = c.terug;
  document.getElementById("verder").onclick = () => leccion(volgende);
  const rep = document.getElementById("repaso");
  if (rep) rep.onclick = repaso;
  c.app.querySelectorAll(".lr-tegel:not([disabled])").forEach((b) => (b.onclick = () => leccion(Number(b.dataset.nr))));
}

// ---------- een les ----------
// Een les is een rijtje onderdelen; `r` houdt de score bij.
function leccion(nr) {
  const l = lesVan(nr);
  const delen = [];
  if (!l.soloCuento) delen.push("intro", "silabas");
  if (l.inicio) delen.push("inicio");
  if (l.palabras) delen.push("palabras");
  if (l.frases) delen.push("frases");
  if (l.cuento) delen.push("cuento");
  const r = { l, delen, stap: 0, goed: 0, totaal: 0 };
  volgendDeel(r);
}

function volgendDeel(r) {
  const deelNaam = r.delen[r.stap];
  if (!deelNaam) return fin(r);
  r.stap++;
  if (deelNaam === "intro") return intro(r);
  if (deelNaam === "cuento") return cuento(r);
  const vragen = maakVragen(r.l, deelNaam);
  vraagReeks(r, vragen, 0);
}

const kop = (r) => {
  const bol = r.delen.map((_, i) => `<span class="bol ${i < r.stap - 1 ? "klaar" : i === r.stap - 1 ? "nu" : ""}"></span>`).join("");
  return `<div class="spelkop">
    <button class="terug" id="terug">← Stoppen</button>
    <div><span>${r.l.soloCuento ? "📖" : `Paso ${r.l.nr} · ${c.esc(r.l.letra)}`}</span><span class="bolletjes">${bol}</span></div>
  </div>`;
};
const koppelTerug = (fn = mapa) => (document.getElementById("terug").onclick = fn);

// Woord in gekleurde lettergrepen: helpt bij het lezen (pa-to).
function inGrepen(woord) {
  return silabasES(woord).map((s, i) => `<span class="lr-g${i % 2}">${c.esc(s)}</span>`).join("");
}
// Zin met woorden waarop je kunt tikken om ze te horen.
function tikZin(zin) {
  return zin.replace(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g, (w) => `<span class="lr-w" data-w="${c.esc(w)}">${c.esc(w)}</span>`);
}

function intro(r) {
  const l = r.l;
  c.toon(`
    ${kop(r)}
    <div class="woordvak lr-intro">
      <div class="lr-groteletter">${c.esc(l.letra)}</div>
      <div class="lr-silabas">${l.silabas.map((s) => `<button class="lr-silaba" data-s="${c.esc(s)}">${c.esc(s)}</button>`).join("")}</div>
      <button class="link" id="luister">🔊 Escuchar · Luisteren</button>
    </div>
    ${l.tip ? c.tweetalig(l.tip.nl, l.tip.es, "uitleg lr-tip") : c.tweetalig("Tik op een lettergreep om hem te horen. Lees ze hardop mee.", "Toca una sílaba para escucharla. Léela en voz alta.", "uitleg lr-tip")}
    <button class="groot" id="verder">¡Vamos! →</button>
  `);
  koppelTerug();
  const voorlezen = () => c.spreekReeks([...(l.nombre ? [[l.nombre, TAAL]] : []), ...l.silabas.map((s) => [s, TAAL])]);
  document.getElementById("luister").onclick = voorlezen;
  c.app.querySelectorAll(".lr-silaba").forEach((b) => (b.onclick = () => c.spreek(b.dataset.s, TAAL)));
  voorlezen();
  document.getElementById("verder").onclick = () => volgendDeel(r);
}

// ---------- vragen maken ----------
// Alles wat het kind tot en met deze les kan lezen.
function bekendeItems(nr, soort) {
  const uit = [];
  for (const l of LECCIONES) if (l.nr <= nr) for (const x of l[soort] || []) uit.push({ ...deel(x), nr: l.nr });
  return uit;
}
const plaatjesTot = (nr) => [...bekendeItems(nr, "palabras"), ...bekendeItems(nr, "frases"), ...bekendeItems(nr, "inicio")].filter((x) => x.e);

function emojiOpties(goed, nr) {
  const andere = schud(plaatjesTot(nr).map((x) => x.e).filter((e) => e !== goed.e));
  return schud([goed.e, ...[...new Set(andere)].slice(0, 2)]);
}
function tekstOpties(goed, pool) {
  const andere = [...new Set(pool.map((x) => x.t).filter((t) => t !== goed.t))];
  // liefst ongeveer even lang, zodat je echt moet lezen
  const dichtbij = schud(andere).sort((a, b) => Math.abs(a.length - goed.t.length) - Math.abs(b.length - goed.t.length));
  return schud([goed.t, ...dichtbij.slice(0, 2)]);
}

export function maakVragen(l, soort) {
  if (soort === "silabas") {
    const eigen = l.silabas;
    const eerder = LECCIONES.filter((x) => x.nr < l.nr && !x.soloCuento).flatMap((x) => x.silabas);
    const doelen = schud([...eigen, ...eigen]).slice(0, AANTAL.silabas);
    return doelen.map((s) => {
      const klinker = s.slice(-1);
      const zelfde = schud(eigen.filter((x) => x !== s));
      const lijkt = schud(eerder.filter((x) => x !== s && x.slice(-1) === klinker));
      const opties = [...new Set([s, zelfde[0], lijkt[0] || zelfde[1], zelfde[1], ...schud(eerder)].filter(Boolean))].slice(0, 3);
      return { soort: "oir", goed: { t: s }, opties: schud(opties), klein: false };
    });
  }
  if (soort === "inicio") {
    return schud(l.inicio).slice(0, AANTAL.inicio).map((x) => {
      const d = deel(x);
      const v = d.t[0].toLowerCase();
      const opties = schud([v, ...schud(l.silabas.filter((s) => s !== v)).slice(0, 2)]);
      return { soort: "inicio", goed: { t: v }, woord: d, opties };
    });
  }
  const eigen = l[soort].map(deel);
  const pool = bekendeItems(l.nr, soort);
  const zin = soort === "frases";
  // Eerst de items met plaatje (lezen en het plaatje kiezen), de rest wordt luisteren en kiezen.
  const metPlaatje = schud(eigen.filter((x) => x.e));
  const zonder = schud(eigen.filter((x) => !x.e));
  const gekozen = [];
  const n = AANTAL[soort];
  // ongeveer 2/3 lezen, 1/3 luisteren
  const lezen = Math.min(metPlaatje.length, Math.ceil((n * 2) / 3));
  gekozen.push(...metPlaatje.slice(0, lezen).map((x) => ({ soort: "leer", goed: x, opties: emojiOpties(x, l.nr), zin })));
  const rest = schud([...zonder, ...metPlaatje.slice(lezen)]).slice(0, n - gekozen.length);
  gekozen.push(...rest.map((x) => ({ soort: "oir", goed: x, opties: tekstOpties(x, pool.filter((p) => p.nr >= l.nr - 3)), zin })));
  return schud(gekozen);
}

// ---------- vragen tonen ----------
function vraagReeks(r, vragen, i) {
  if (i >= vragen.length) return volgendDeel(r);
  const v = vragen[i];
  const verder = () => naStem(() => vraagReeks(r, vragen, i + 1), 1100);
  toonVraag(r, v, `${i + 1}/${vragen.length}`, (zonderHulp) => {
    r.totaal++;
    if (zonderHulp) { r.goed++; c.geefSter(c.kindId); }
    verder();
  });
}

function toonVraag(r, v, teller, klaarFn) {
  let hulp = false;
  let vak, opdracht, opties;
  if (v.soort === "leer") {
    vak = `<div class="woord ${v.zin ? "zin" : ""} lr-lees" id="woord">${v.zin ? tikZin(v.goed.t) : inGrepen(v.goed.t)}</div>
           <button class="link" id="hulp">🔊 Ayuda</button>`;
    opdracht = v.zin ? c.tweetalig("Lees de zin. Welk plaatje past erbij?", "Lee la frase. ¿Qué dibujo va con ella?") : c.tweetalig("Lees het woord. Welk plaatje hoort erbij?", "Lee la palabra. ¿Qué dibujo es?");
    opties = `<div class="opties">${v.opties.map((e, k) => `<button class="optie" data-k="${k}">${e}</button>`).join("")}</div>`;
  } else if (v.soort === "inicio") {
    vak = `<button class="klankplaatje lr-luister" id="hulp"><span class="plaatje">${v.woord.e}</span><span class="luister">🔊</span></button>`;
    opdracht = c.tweetalig("Met welke klinker begint het?", "¿Con qué vocal empieza?");
    opties = `<div class="opties letters">${v.opties.map((t, k) => `<button class="optie letter" data-k="${k}">${t}</button>`).join("")}</div>`;
  } else {
    vak = `<button class="lr-luisterknop" id="hulp">🔊</button>`;
    opdracht = v.zin ? c.tweetalig("Luister. Welke zin hoor je?", "Escucha. ¿Qué frase oyes?") : c.tweetalig("Luister. Wat hoor je? Tik het goede antwoord.", "Escucha. ¿Qué oyes? Toca la respuesta.");
    opties = `<div class="lr-tekstopties ${v.zin ? "zin" : ""}">${v.opties.map((t, k) => `<button class="lr-tekstoptie" data-k="${k}">${v.zin ? c.esc(t) : inGrepen(t)}</button>`).join("")}</div>`;
  }
  c.toon(`
    ${kop(r)}
    <p class="lr-teller">${teller}</p>
    <div class="woordvak lr-vak">${vak}</div>
    ${opdracht}
    ${opties}
  `);
  koppelTerug();
  const goedeTekst = v.soort === "inicio" ? v.woord.t : v.goed.t;
  const zeg = () => c.spreek(goedeTekst, TAAL);
  const hulpKnop = document.getElementById("hulp");
  // Bij luistervragen en bij de klinkers hoort voorlezen bij de vraag: dat is geen hulp.
  if (v.soort === "leer") hulpKnop.onclick = () => { hulp = true; zeg(); };
  else { hulpKnop.onclick = zeg; setTimeout(zeg, 300); }
  c.app.querySelectorAll(".lr-w").forEach((w) => (w.onclick = () => { hulp = true; c.spreek(w.dataset.w, TAAL); }));

  let eersteKeer = true;
  const knoppen = [...c.app.querySelectorAll("[data-k]")];
  knoppen.forEach((b) => {
    b.onclick = () => {
      const keuze = v.opties[Number(b.dataset.k)];
      const goed = v.soort === "leer" ? keuze === v.goed.e : keuze === v.goed.t;
      if (goed) {
        b.classList.add("goed");
        knoppen.forEach((x) => (x.disabled = true));
        if (v.soort !== "oir") zeg();
        klaarFn(eersteKeer && !hulp);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        zeg(); // na een fout lezen we het voor, zodat hij het hoort
      }
    };
  });
}

// ---------- verhaal ----------
function cuento(r) {
  const cu = r.l.cuento;
  c.toon(`
    ${kop(r)}
    <div class="lr-cuento">
      <h2>${tikZin(cu.titulo)}</h2>
      ${cu.lineas.map((z, i) => `<p class="lr-regel" data-i="${i}"><span>${tikZin(z)}</span><button class="lr-regelknop" data-i="${i}" aria-label="Escuchar">🔊</button></p>`).join("")}
    </div>
    ${c.tweetalig("Lees het verhaal hardop. Lukt een woord niet? Tik erop.", "Lee el cuento en voz alta. ¿No sabes una palabra? Tócala.", "uitleg lr-tip")}
    <button class="groot" id="gelezen">✔ ¡Ya lo he leído!</button>
    <button class="lr-knop" id="voorlezen">👂 Lees het me voor · Léemelo</button>
  `);
  koppelTerug();
  c.app.querySelectorAll(".lr-w").forEach((w) => (w.onclick = () => c.spreek(w.dataset.w, TAAL)));
  c.app.querySelectorAll(".lr-regelknop").forEach((b) => (b.onclick = () => c.spreek(cu.lineas[Number(b.dataset.i)], TAAL)));
  document.getElementById("voorlezen").onclick = () => voorleesShow(cu);
  document.getElementById("gelezen").onclick = () => preguntas(r, schud(cu.preguntas || []), 0);
}

// Leest het verhaal regel voor regel voor en kleurt de regel die klinkt.
function voorleesShow(cu) {
  c.spreekReeks([[cu.titulo, TAAL], ...cu.lineas.map((z) => [z, TAAL])]);
  const regels = [...c.app.querySelectorAll(".lr-regel")];
  let i = 0;
  const stap = () => {
    regels.forEach((p, k) => p.classList.toggle("aan", k === i));
    if (i >= regels.length) return;
    const ms = 900 + cu.lineas[i].length * 75;
    i++;
    setTimeout(() => { if (document.body.contains(regels[0])) stap(); }, ms);
  };
  setTimeout(stap, 900 + cu.titulo.length * 75);
}

function preguntas(r, lijst, i) {
  if (i >= lijst.length) return volgendDeel(r);
  const [zin, waar] = lijst[i];
  let hulp = false;
  c.toon(`
    ${kop(r)}
    <p class="lr-teller">${i + 1}/${lijst.length}</p>
    <div class="woordvak lr-vak">
      <div class="woord zin lr-lees">${tikZin(zin)}</div>
      <button class="link" id="hulp">🔊 Ayuda</button>
    </div>
    ${c.tweetalig("Klopt dit met het verhaal?", "¿Es verdad en el cuento?")}
    <div class="lr-janee">
      <button class="lr-ja" data-a="1">✅ Sí</button>
      <button class="lr-nee" data-a="0">❌ No</button>
    </div>
    <button class="lr-knop" id="terugVerhaal">📖 Het verhaal nog eens zien</button>
  `);
  koppelTerug();
  document.getElementById("hulp").onclick = () => { hulp = true; c.spreek(zin, TAAL); };
  c.app.querySelectorAll(".lr-w").forEach((w) => (w.onclick = () => { hulp = true; c.spreek(w.dataset.w, TAAL); }));
  document.getElementById("terugVerhaal").onclick = () => verhaalKijken(r, lijst, i);
  let eersteKeer = true;
  const knoppen = [...c.app.querySelectorAll("[data-a]")];
  knoppen.forEach((b) => {
    b.onclick = () => {
      if ((b.dataset.a === "1") === waar) {
        b.classList.add("goed");
        knoppen.forEach((x) => (x.disabled = true));
        r.totaal++;
        if (eersteKeer && !hulp) { r.goed++; c.geefSter(c.kindId); }
        c.spreek(waar ? "¡Sí, es verdad!" : "¡Muy bien, no es verdad!", TAAL);
        naStem(() => preguntas(r, lijst, i + 1), 1400);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
      }
    };
  });
}

// Even terugkijken in het verhaal tijdens de vragen (kost geen ster: terugzoeken is goed lezen).
function verhaalKijken(r, lijst, i) {
  const cu = r.l.cuento;
  c.toon(`
    ${kop(r)}
    <div class="lr-cuento">
      <h2>${c.esc(cu.titulo)}</h2>
      ${cu.lineas.map((z) => `<p class="lr-regel"><span>${tikZin(z)}</span></p>`).join("")}
    </div>
    <button class="groot" id="verder">← Terug naar de vraag</button>
  `);
  koppelTerug();
  c.app.querySelectorAll(".lr-w").forEach((w) => (w.onclick = () => c.spreek(w.dataset.w, TAAL)));
  document.getElementById("verder").onclick = () => preguntas(r, lijst, i);
}

// ---------- einde van een les ----------
function fin(r) {
  const score = r.totaal ? r.goed / r.totaal : 1;
  const sterren = score >= 0.9 ? 3 : score >= 0.6 ? 2 : 1;
  bewaar(r.l.nr, sterren);
  const volgende = lesVan(r.l.nr + 1);
  const lof = sterren === 3 ? ["Geweldig! Dit kun je echt.", "¡Genial! Esto ya lo sabes."] : sterren === 2 ? ["Goed gedaan! Je wordt steeds beter.", "¡Muy bien! Cada vez lo haces mejor."] : ["Knap dat je hem hebt afgemaakt! Morgen gaat het nog beter.", "¡Lo has terminado! Mañana te saldrá aún mejor."];
  c.toon(`
    <h1>${"⭐".repeat(sterren)}${"☆".repeat(3 - sterren)}</h1>
    <h2 class="lr-fin">${r.l.soloCuento ? `📖 ${c.esc(r.l.cuento.titulo)}` : `Ya sabes leer con: ${c.esc(r.l.letra)}`}</h2>
    ${c.tweetalig(lof[0], lof[1], "uitleg")}
    <p class="teller">${r.goed} van ${r.totaal} zonder hulp goed</p>
    ${volgende ? `<button class="groot" id="volgende">Volgende stap: ${c.esc(volgende.titulo)} →</button>` : `<p class="uitleg">🏆 ¡Has terminado todos los pasos! Je kunt lezen!</p>`}
    <button class="lr-knop" id="kaart">🗺️ Naar de kaart</button>
    ${sterren < 3 ? `<button class="lr-knop" id="nogmaals">🔁 Nog een keer deze stap</button>` : ""}
  `);
  c.spreek(lof[1], TAAL);
  if (volgende) document.getElementById("volgende").onclick = () => leccion(volgende.nr);
  document.getElementById("kaart").onclick = mapa;
  const nog = document.getElementById("nogmaals");
  if (nog) nog.onclick = () => leccion(r.l.nr);
}

// ---------- herhalen: 10 vragen uit de stappen die al klaar zijn ----------
function repaso() {
  const gedaan = LECCIONES.filter((l) => klaar(l.nr) && !l.soloCuento && l.palabras);
  const tot = Math.max(...gedaan.map((l) => l.nr));
  const vragen = [];
  for (let poging = 0; vragen.length < 10 && poging < 60; poging++) {
    const l = gedaan[Math.floor(Math.random() * gedaan.length)];
    const soort = Math.random() < 0.65 ? "palabras" : "frases";
    const q = maakVragen(l, soort)[0];
    if (q && !vragen.some((v) => v.goed.t === q.goed.t)) vragen.push(q);
  }
  const r = { l: { nr: tot, letra: "🔁", titulo: "Repaso" }, delen: ["repaso"], stap: 1, goed: 0, totaal: 0 };
  const eind = () => {
    c.toon(`
      <h1>🔁 ¡Repaso hecho!</h1>
      <p class="teller">${r.goed} van ${r.totaal} zonder hulp goed</p>
      ${c.tweetalig(r.goed >= 8 ? "Super! Je onthoudt het goed." : "Goed geoefend! Herhalen maakt je sterker.", r.goed >= 8 ? "¡Súper! Lo recuerdas muy bien." : "¡Buen trabajo! Repasar te hace más fuerte.", "uitleg")}
      <button class="groot" id="kaart">🗺️ Naar de kaart</button>
    `);
    document.getElementById("kaart").onclick = mapa;
  };
  const reeks = (i) => {
    if (i >= vragen.length) return eind();
    toonVraag(r, vragen[i], `${i + 1}/${vragen.length}`, (zonderHulp) => {
      r.totaal++;
      if (zonderHulp) { r.goed++; c.geefSter(c.kindId); }
      naStem(() => reeks(i + 1), 1100);
    });
  };
  reeks(0);
}

// ---------- opmaak ----------
export function stijl() {
  if (document.getElementById("lr-stijl")) return;
  const s = document.createElement("style");
  s.id = "lr-stijl";
  s.textContent = `
.lr-balk { height: 14px; background: rgba(255,255,255,.35); border-radius: 7px; overflow: hidden; max-width: 28rem; margin: 0 auto; }
.lr-balk > div { height: 100%; background: var(--geel); border-radius: 7px; }
.lr-kaart { display: grid; grid-template-columns: repeat(auto-fill, minmax(5.2rem, 1fr)); gap: .6rem; margin: 1.25rem 0; }
.lr-tegel { position: relative; background: #fff; border-radius: 1rem; padding: .5rem .3rem .4rem; display: flex; flex-direction: column; align-items: center; gap: .1rem; box-shadow: 0 4px 0 rgba(0,0,0,.12); min-height: 5.4rem; }
.lr-tegel .lr-nr { position: absolute; top: .25rem; left: .45rem; font-size: .75rem; color: #636e72; font-weight: 700; }
.lr-tegel .lr-letra { font-size: 1.45rem; white-space: nowrap; font-weight: 800; color: var(--paars); margin-top: .7rem; line-height: 1.1; }
.lr-tegel .lr-ster { font-size: .75rem; min-height: 1em; color: var(--paars); font-weight: 800; }
.lr-tegel .lr-letra.lang { font-size: .85rem; white-space: normal; margin-top: 1rem; }
.lr-tegel.klaar { background: #e6fff7; }
.lr-tegel.nu { background: var(--geel); outline: 3px solid #fff; animation: hup 1.4s infinite; }
.lr-tegel.dicht { opacity: .5; }
.lr-knop { display: block; margin: .9rem auto 0; background: rgba(255,255,255,.9); color: var(--paars); font-weight: 800; border-radius: 999px; padding: .6rem 1.2rem; font-size: 1.05rem; box-shadow: 0 3px 0 rgba(0,0,0,.12); }
.lr-uitleg { font-size: 1rem; }
.lr-tip { font-size: 1.05rem; }
.lr-teller { color: #fff; margin: .6rem 0 0; font-weight: 700; opacity: .85; }
.lr-intro .lr-groteletter { font-size: clamp(3.5rem, 16vw, 6rem); font-weight: 800; color: var(--paars); line-height: 1.1; }
.lr-silabas { display: flex; flex-wrap: wrap; gap: .5rem; justify-content: center; margin: .8rem 0; }
.lr-silaba { background: var(--paars-licht); color: var(--tekst); border-radius: .8rem; padding: .4rem .9rem; font-size: clamp(1.8rem, 7vw, 2.6rem); font-weight: 800; min-width: 4.2rem; }
.lr-silaba:active { transform: scale(.95); }
.lr-vak { margin-top: .6rem; }
.lr-lees .lr-g0 { color: var(--paars); }
.lr-lees .lr-g1 { color: #e17055; }
.lr-w { cursor: pointer; border-radius: .4rem; }
.lr-w:active { background: var(--paars-licht); }
.lr-luisterknop { font-size: 4rem; background: var(--paars-licht); border-radius: 50%; width: 7rem; height: 7rem; }
.lr-luister { width: 100%; background: none; }
.lr-tekstopties { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; }
.lr-tekstopties.zin { grid-template-columns: 1fr; }
.lr-tekstoptie { background: #fff; border-radius: var(--rand); padding: 1.1rem .4rem; font-size: clamp(1.5rem, 6.5vw, 2.4rem); font-weight: 800; box-shadow: 0 6px 0 rgba(0,0,0,.12); }
.lr-tekstopties.zin .lr-tekstoptie { font-size: clamp(1.2rem, 4.8vw, 1.6rem); padding: .8rem 1rem; color: var(--tekst); }
.lr-tekstoptie .lr-g0 { color: var(--paars); } .lr-tekstoptie .lr-g1 { color: #e17055; }
.lr-tekstoptie.goed { background: var(--groen); animation: hup .5s; }
.lr-tekstoptie.goed span { color: #fff; }
.lr-tekstoptie.fout { background: var(--rood); opacity: .6; animation: schud .4s; }
.lr-cuento { background: #fffdf6; border-radius: var(--rand); padding: 1.2rem 1.2rem .6rem; margin-top: 1rem; text-align: left; box-shadow: 0 8px 0 rgba(0,0,0,.12); }
.lr-cuento h2 { margin: 0 0 .6rem; color: var(--paars); font-size: clamp(1.5rem, 6vw, 2rem); text-align: center; }
.lr-regel { font-size: clamp(1.35rem, 5.2vw, 1.8rem); line-height: 1.5; margin: 0 0 .5rem; display: flex; gap: .5rem; justify-content: space-between; align-items: flex-start; border-radius: .6rem; padding: .1rem .3rem; transition: background .3s; }
.lr-regel.aan { background: #fff1c1; }
.lr-regelknop { background: none; font-size: 1.1rem; opacity: .55; padding: .3rem; flex: none; }
.lr-janee { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: .5rem; }
.lr-ja, .lr-nee { background: #fff; border-radius: var(--rand); padding: 1rem; font-size: 1.8rem; font-weight: 800; box-shadow: 0 6px 0 rgba(0,0,0,.12); }
.lr-ja.goed, .lr-nee.goed { background: var(--groen); color: #fff; animation: hup .5s; }
.lr-ja.fout, .lr-nee.fout { background: var(--rood); opacity: .6; animation: schud .4s; }
.lr-fin { color: #fff; margin: 0 0 .5rem; }
`;
  document.head.appendChild(s);
}
