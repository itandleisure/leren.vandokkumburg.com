// Klokkijken (overgenomen uit NestMundo): wijzerklok lezen, de wijzers zelf zetten, digitaal en 24 uur,
// en rekenen met tijd. Vier groepen (3-5, 6-7, 8-9 en 10-12 jaar), elk met 5 niveaus en rondes van 8 vragen.
// Je kiest los welke taal je leest en welke je hoort: standaard Nederlands lezen en Spaans horen.
// Alles wordt voorgelezen; bij de antwoorden staat een 🔊 voor wie nog niet leest.
// Hoe je een tijd zegt staat per taal in TEKST (klok.m0 … m46_59 met invulplekken), zie zegTijd().

const TEKST = {
  nl: {
    "getallen": "nul|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|twintig|eenentwintig|tweeëntwintig|drieëntwintig|vierentwintig|vijfentwintig|zesentwintig|zevenentwintig|achtentwintig|negenentwintig|dertig",
    "uurwoord": "{n}",
    "minuten": "{w} minuten",
    "minuut": "{w} minuut",
    "m0": "{uur} uur",
    "m1_14": "{min} over {uur}",
    "m15": "kwart over {uur}",
    "m16_29": "{tothalf} voor half {volgend}",
    "m30": "half {volgend}",
    "m31_44": "{nahalf} over half {volgend}",
    "m45": "kwart voor {volgend}",
    "m46_59": "{rest} voor {volgend}",
    "dagdeel.grenzen": "6|12|18",
    "dagdeel.nacht": "'s nachts",
    "dagdeel.ochtend": "'s ochtends",
    "dagdeel.middag": "'s middags",
    "dagdeel.avond": "'s avonds",
    "hetis": "Het is {tijd}.",
    "duur.uur": "uur",
    "duur.uren": "uur",
    "duur.minuut": "minuut",
    "duur.minuten": "minuten",
    "duur.en": "en",
    "goed": "Goed zo!|Super!|Knap gedaan!|Helemaal goed!",
    "bijna": "Bijna! Kijk maar.",
    "hint.uur": "Sleep de kleine wijzer.",
    "hint.wijzers": "Kleine wijzer = uren, grote wijzer = minuten. Sleep de wijzers.",
    "vraag.lees": "Hoe laat is het?",
    "vraag.kiesKlok": "Welke klok is het: {p}?",
    "vraag.zet": "Zet de klok op {p}.",
    "vraag.zetUur": "Zet de kleine wijzer goed: {p}.",
    "vraag.digiKlok": "Welke klok geeft dezelfde tijd?",
    "vraag.naarDigi": "Hoe zie je dit op een digitale klok?",
    "vraag.digiZeg": "Hoe zeg je deze tijd?",
    "vraag.naar24": "Hoe schrijf je {p} op een 24-uursklok?",
    "vraag.van24": "Hoe laat is het als de klok {d} zegt?",
    "vraag.straks": "Het is {p}. Hoe laat is het over {d}?",
    "vraag.duurVan": "Van {a} tot {b}. Hoe lang is dat?",
    "vraag.omreken": "{m} minuten. Hoeveel uur en minuten is dat?",
    "vraag.omrekenTerug": "{d}. Hoeveel minuten is dat?",
    "verhaal.1": "De film begint om {a} en duurt {d}. Hoe laat is hij afgelopen?",
    "verhaal.1.erna": "De film is om {b} afgelopen.",
    "verhaal.2": "De bus vertrekt om {a} en rijdt {d}. Hoe laat kom je aan?",
    "verhaal.2.erna": "Je komt om {b} aan.",
    "verhaal.3": "Je gaat om {a} naar zwemles. Die duurt {d}. Hoe laat is hij klaar?",
    "verhaal.3.erna": "De zwemles is om {b} klaar.",
    "verhaal.4": "Het vliegtuig vertrekt om {a} en vliegt {d}. Hoe laat landt het?",
    "verhaal.4.erna": "Het vliegtuig landt om {b}.",
    "tien-minuten": "tien minuten",
    "een-kwartier": "een kwartier",
    "twintig-minuten": "twintig minuten",
    "een-half-uur": "een half uur",
    "drie-kwartier": "drie kwartier",
    "een-uur": "een uur",
    "wanneer-eet-je-ontbijt": "Wanneer eet je ontbijt?",
    "wanneer-komt-de-zon-op": "Wanneer komt de zon op?",
    "wanneer-eet-je-je-lunch": "Wanneer eet je je lunch?",
    "wanneer-eet-je-avondeten": "Wanneer eet je avondeten?",
    "wanneer-slaap-je-in-je-bed": "Wanneer slaap je in je bed?",
    "wanneer-zie-je-de-sterren": "Wanneer zie je de sterren?",
    "dagdelen": "ochtend|middag|avond|nacht",
  },
  es: {
    "getallen": "cero|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieciséis|diecisiete|dieciocho|diecinueve|veinte|veintiuno|veintidós|veintitrés|veinticuatro|veinticinco|veintiséis|veintisiete|veintiocho|veintinueve|treinta",
    "uurwoord": "las {n}",
    "minuten": "{w}",
    "minuut": "{w}",
    "m0": "{uur} en punto",
    "m1_14": "{uur} y {min}",
    "m15": "{uur} y cuarto",
    "m16_29": "{uur} y {min}",
    "m30": "{uur} y media",
    "m31_44": "{volgend} menos {rest}",
    "m45": "{volgend} menos cuarto",
    "m46_59": "{volgend} menos {rest}",
    "dagdeel.grenzen": "6|12|20",
    "dagdeel.nacht": "de la madrugada",
    "dagdeel.ochtend": "de la mañana",
    "dagdeel.middag": "de la tarde",
    "dagdeel.avond": "de la noche",
    "hetis": "Son {tijd}.",
    "duur.uur": "hora",
    "duur.uren": "horas",
    "duur.minuut": "minuto",
    "duur.minuten": "minutos",
    "duur.en": "y",
    "goed": "¡Muy bien!|¡Genial!|¡Perfecto!|¡Estupendo!",
    "bijna": "¡Casi! Mira.",
    "hint.uur": "Arrastra la aguja pequeña.",
    "hint.wijzers": "Aguja pequeña = horas, aguja grande = minutos. Arrastra las agujas.",
    "vraag.lees": "¿Qué hora es?",
    "vraag.kiesKlok": "¿Qué reloj marca {p}?",
    "vraag.zet": "Pon el reloj a {p}.",
    "vraag.zetUur": "Mueve la aguja pequeña: {p}.",
    "vraag.digiKlok": "¿Qué reloj marca la misma hora?",
    "vraag.naarDigi": "¿Cómo se ve en un reloj digital?",
    "vraag.digiZeg": "¿Cómo se dice esta hora?",
    "vraag.naar24": "¿Cómo se escribe {p} en formato de 24 horas?",
    "vraag.van24": "¿Qué hora es cuando el reloj marca {d}?",
    "vraag.straks": "Son {p}. ¿Qué hora será dentro de {d}?",
    "vraag.duurVan": "De {a} a {b}. ¿Cuánto tiempo es?",
    "vraag.omreken": "{m} minutos. ¿Cuántas horas y minutos son?",
    "vraag.omrekenTerug": "{d}. ¿Cuántos minutos son?",
    "verhaal.1": "La película empieza a las {a} y dura {d}. ¿A qué hora termina?",
    "verhaal.1.erna": "La película termina a las {b}.",
    "verhaal.2": "El autobús sale a las {a} y tarda {d}. ¿A qué hora llegas?",
    "verhaal.2.erna": "Llegas a las {b}.",
    "verhaal.3": "La clase de natación empieza a las {a} y dura {d}. ¿A qué hora termina?",
    "verhaal.3.erna": "Termina a las {b}.",
    "verhaal.4": "El avión sale a las {a} y vuela {d}. ¿A qué hora aterriza?",
    "verhaal.4.erna": "Aterriza a las {b}.",
    "tien-minuten": "diez minutos",
    "een-kwartier": "un cuarto de hora",
    "twintig-minuten": "veinte minutos",
    "een-half-uur": "media hora",
    "drie-kwartier": "tres cuartos de hora",
    "een-uur": "una hora",
    "wanneer-eet-je-ontbijt": "¿Cuándo desayunas?",
    "wanneer-komt-de-zon-op": "¿Cuándo sale el sol?",
    "wanneer-eet-je-je-lunch": "¿Cuándo comes al mediodía?",
    "wanneer-eet-je-avondeten": "¿Cuándo cenas?",
    "wanneer-slaap-je-in-je-bed": "¿Cuándo duermes en tu cama?",
    "wanneer-zie-je-de-sterren": "¿Cuándo ves las estrellas?",
    "dagdelen": "mañana|mediodía|tarde|noche",
    "uurwoord.1": "la una",
    "minwoord.1": "uno",
    "hetis.een": "Es {tijd}.",
    "vraag.straks.een": "Es {p}. ¿Qué hora será dentro de {d}?",
  },
};

// ---------- teksten ----------
export const TALEN = ["nl", "es"];
export const STEMCODE = { nl: "nl-NL", es: "es-ES" };
const heeft = (taal, k) => TEKST[taal]?.[k] != null;
const tekst = (taal, k) => TEKST[taal]?.[k] ?? TEKST.nl[k] ?? "";
/** Een tekst met invulplekken {naam}. */
const kt = (taal, k, v = {}) => tekst(taal, k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
const ktLijst = (taal, k) => tekst(taal, k).split("|");
/** Dezelfde tekst in beide talen: { nl: "...", es: "..." }. */
const L = (f) => ({ nl: f("nl"), es: f("es") });

// ---------- tijden uitspreken ----------
// Een tijd is een aantal minuten sinds middernacht (0 t/m 1439). De wijzerklok kijkt alleen naar t % 720.
const mod = (a, n) => ((a % n) + n) % n;
export const norm = (t) => mod(t, 1440);
const uur12 = (h) => (mod(h, 12) === 0 ? 12 : mod(h, 12));
const getal = (taal, n) => ktLijst(taal, "getallen")[n] ?? String(n);

function uurWoord(taal, h) {
  const u = uur12(h);
  return heeft(taal, `uurwoord.${u}`) ? tekst(taal, `uurwoord.${u}`) : kt(taal, "uurwoord", { n: getal(taal, u) });
}
// Minuten die geen veelvoud van 5 zijn krijgen "minuten" erbij ("drie minuten voor half vier").
function minWoord(taal, n) {
  const w = heeft(taal, `minwoord.${n}`) ? tekst(taal, `minwoord.${n}`) : getal(taal, n);
  if (n % 5 === 0) return w;
  return kt(taal, n === 1 ? "minuut" : "minuten", { w });
}

/** Zoals je het zegt op een wijzerklok: "kwart over drie", "las tres y cuarto". */
export function zegTijd(t, taal) {
  t = norm(t);
  const h = Math.floor(t / 60), m = t % 60;
  const stuk = m === 0 ? "m0" : m < 15 ? "m1_14" : m === 15 ? "m15" : m < 30 ? "m16_29" : m === 30 ? "m30"
    : m < 45 ? "m31_44" : m === 45 ? "m45" : "m46_59";
  const v = {
    uur: () => uurWoord(taal, h), volgend: () => uurWoord(taal, h + 1),
    min: () => minWoord(taal, m), rest: () => minWoord(taal, 60 - m),
    tothalf: () => minWoord(taal, 30 - m), nahalf: () => minWoord(taal, m - 30),
  };
  const zin = uur12(h) === 1 && heeft(taal, `${stuk}.een`) ? `${stuk}.een` : stuk;
  return tekst(taal, zin).replace(/\{(\w+)\}/g, (_, k) => v[k]?.() ?? "");
}
// "Es la una" in plaats van "Son las …" als de tijd met "la una" begint.
const metEen = (taal, k, tijd) => (heeft(taal, k + ".een") && tijd.startsWith(uurWoord(taal, 1)) ? k + ".een" : k);

/** Dagdeel bij een 24-uurstijd: "'s middags", "de la tarde". */
function dagdeel(t, taal) {
  const h = Math.floor(norm(t) / 60);
  const [a, b, c] = ktLijst(taal, "dagdeel.grenzen").map(Number);
  return tekst(taal, `dagdeel.${h < a ? "nacht" : h < b ? "ochtend" : h < c ? "middag" : "avond"}`);
}
const zegTijdDagdeel = (t, taal) => `${zegTijd(t, taal)} ${dagdeel(t, taal)}`;

/** "Het is half vier." / "Son las tres y media." */
export function zinHetIs(t, taal, metDagdeel = false) {
  const p = metDagdeel ? zegTijdDagdeel(t, taal) : zegTijd(t, taal);
  return kt(taal, metEen(taal, "hetis", p), { tijd: p });
}
const zinMetTijd = (taal, k, v) => kt(taal, v.p ? metEen(taal, k, v.p) : k, v);

const pad = (n) => String(n).padStart(2, "0");
/** Digitaal: 12-uurs "3:45" of 24-uurs "15:45". */
export function digitaal(t, uur24 = false) {
  t = norm(t);
  const h = Math.floor(t / 60), m = t % 60;
  return uur24 ? `${pad(h)}:${pad(m)}` : `${uur12(h)}:${pad(m)}`;
}
/** Een tijdsduur: "2 uur en 15 minuten", "2 horas y 15 minutos". */
function duur(min, taal) {
  const h = Math.floor(min / 60), m = min % 60;
  const hs = `${h} ${tekst(taal, h === 1 ? "duur.uur" : "duur.uren")}`;
  const ms = `${m} ${tekst(taal, m === 1 ? "duur.minuut" : "duur.minuten")}`;
  if (!h) return ms;
  if (!m) return hs;
  return `${hs} ${tekst(taal, "duur.en")} ${ms}`;
}
export const hoofdletter = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------- vragen ----------
// Elke vraag heeft zijn teksten in beide talen ({ nl, es }), zodat je de ene taal kunt lezen
// en de andere kunt horen. Alle tijden worden één keer gekozen.
export const VRAGEN_PER_RONDE = 8;
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rnd(a.length)];
function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
const same12 = (a, b) => norm(a) % 720 === norm(b) % 720;

/** Een willekeurige tijd op de wijzerklok (0-719) op een raster van `stap` minuten. */
function tijdOpRaster(stap, alleen) {
  const ms = alleen ?? Array.from({ length: 60 / stap }, (_, i) => i * stap);
  return rnd(12) * 60 + pick(ms);
}

/** Fout-antwoorden die kinderen echt maken: wijzers verwisseld, uur ernaast, kwart over/voor omgedraaid. */
function lokkers(t, stap, n, raster, uur24 = false) {
  const base = uur24 ? norm(t) : norm(t) % 720;
  const h = Math.floor(base / 60), m = base % 60;
  const kand = [];
  if (m % 5 === 0) { const wh = (m / 5) % 12, wm = (h % 12) * 5; kand.push((uur24 ? Math.floor(h / 12) * 720 : 0) + wh * 60 + wm); }
  kand.push(base + 60, base - 60);
  if (m !== 0 && m !== 30) kand.push(h * 60 + (60 - m));
  kand.push(base + stap, base - stap);
  if (uur24) kand.push(base + 720, base - 720);
  const uit = [];
  const has = (x) => (uur24 ? norm(x) === norm(base) || uit.some((u) => norm(u) === norm(x)) : same12(x, base) || uit.some((u) => same12(u, x)));
  const opRaster = (k) => (norm(k) % 60) % stap === 0;
  for (const k of shuffle(kand)) if (uit.length < n && opRaster(k) && !has(k)) uit.push(uur24 ? norm(k) : norm(k) % 720);
  let guard = 0;
  while (uit.length < n && guard++ < 200) { const k = raster(); if (!has(k)) uit.push(k); }
  return uit;
}

function opties(goed, fout, maak) {
  const alle = shuffle([goed, ...fout]).map((t, i) => ({ ...maak(t), key: String(i), _t: t }));
  const g = alle.find((o) => o._t === goed);
  return { opties: alle.map(({ _t, ...o }) => o), goed: [g.key] };
}
const tijdOptie = (x) => ({ tekst: L((tl) => hoofdletter(zegTijd(x, tl))), zeg: L((tl) => zegTijd(x, tl)) });

function lees(t, stap, n = 3) {
  const o = opties(t, lokkers(t, stap, n - 1, () => tijdOpRaster(stap)), tijdOptie);
  const v = L((tl) => kt(tl, "vraag.lees"));
  return { soort: "kies", vraag: v, zeg: v, klok: t, ...o, uitleg: L((tl) => zinHetIs(t, tl)) };
}
function kiesKlok(t, stap, n = 3, alleen) {
  const v = L((tl) => kt(tl, "vraag.kiesKlok", { p: zegTijd(t, tl) }));
  const o = opties(t, lokkers(t, stap, n - 1, () => tijdOpRaster(stap, alleen)), (x) => ({ tijd: x }));
  return { soort: "kies", vraag: v, zeg: v, ...o, uitleg: L((tl) => zinHetIs(t, tl)) };
}
function zet(t, stap, alleenUur = false) {
  const v = L((tl) => kt(tl, alleenUur ? "vraag.zetUur" : "vraag.zet", { p: zegTijd(t, tl) }));
  let start = alleenUur ? t % 60 : 0;
  if (same12(start, t)) start += alleenUur ? 180 : 360;
  return { soort: "zet", vraag: v, zeg: v, doel: t, start, stap: alleenUur ? 60 : stap, alleenUur, uitleg: L((tl) => zinHetIs(t, tl)) };
}
function digiNaarKlok(t, stap) {
  const v = L((tl) => kt(tl, "vraag.digiKlok"));
  const o = opties(t, lokkers(t, stap, 2, () => tijdOpRaster(stap)), (x) => ({ tijd: x }));
  return { soort: "kies", vraag: v, zeg: v, scherm: digitaal(t), ...o, uitleg: L((tl) => zinHetIs(t, tl)) };
}
function klokNaarDigi(t, stap) {
  const v = L((tl) => kt(tl, "vraag.naarDigi"));
  const o = opties(t, lokkers(t, stap, 3, () => tijdOpRaster(stap)), (x) => ({ tekst: L(() => digitaal(x)) }));
  return { soort: "kies", vraag: v, zeg: v, klok: t, ...o, uitleg: L((tl) => `${zinHetIs(t, tl)} ${digitaal(t)}`) };
}
function digiZeg(t, stap) {
  const v = L((tl) => kt(tl, "vraag.digiZeg"));
  const o = opties(t, lokkers(t, stap, 3, () => tijdOpRaster(stap)), tijdOptie);
  return { soort: "kies", vraag: v, zeg: v, scherm: digitaal(t), ...o, uitleg: L((tl) => zinHetIs(t, tl)) };
}
/** Een tijd voor de 24-uursklok, niet rond middernacht of 12 uur 's middags (die zijn verwarrend). */
function tijd24(stap) {
  const h = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]);
  return h * 60 + rnd(60 / stap) * stap;
}
function naar24(t, stap) {
  const v = L((tl) => kt(tl, "vraag.naar24", { p: zegTijdDagdeel(t, tl) }));
  const o = opties(t, lokkers(t, stap, 3, () => tijd24(stap), true), (x) => ({ tekst: L(() => digitaal(x, true)) }));
  return { soort: "kies", vraag: v, zeg: v, ...o, uitleg: L((tl) => `${hoofdletter(zegTijdDagdeel(t, tl))} = ${digitaal(t, true)}`) };
}
function van24(t, stap) {
  const v = L((tl) => kt(tl, "vraag.van24", { d: digitaal(t, true) }));
  const o = opties(t, lokkers(t, stap, 3, () => tijd24(stap), true),
    (x) => ({ tekst: L((tl) => hoofdletter(zegTijdDagdeel(x, tl))), zeg: L((tl) => zegTijdDagdeel(x, tl)) }));
  return { soort: "kies", vraag: v, zeg: v, scherm: digitaal(t, true), ...o, uitleg: L((tl) => `${digitaal(t, true)} = ${zegTijdDagdeel(t, tl)}`) };
}
/** "Het is kwart over drie. Hoe laat is het over een half uur?" */
const DUREN = { 10: "tien-minuten", 15: "een-kwartier", 20: "twintig-minuten", 30: "een-half-uur", 45: "drie-kwartier", 60: "een-uur" };
function straks(stap) {
  const t = tijdOpRaster(stap);
  const d = pick([10, 15, 30, 45, 60, 20]);
  const doel = norm(t + d) % 720;
  const v = L((tl) => zinMetTijd(tl, "vraag.straks", { p: zegTijd(t, tl), d: tekst(tl, DUREN[d]) }));
  const fout = [norm(t - d) % 720, norm(t + d + 60) % 720, norm(t + d - 60) % 720, norm(t + d + 5) % 720];
  const uniek = shuffle(fout.filter((x, i) => !same12(x, doel) && fout.findIndex((y) => same12(x, y)) === i)).slice(0, 3);
  const o = opties(doel, uniek, tijdOptie);
  return { soort: "kies", vraag: v, zeg: v, klok: t, ...o, uitleg: L((tl) => zinHetIs(doel, tl)) };
}
/** Begintijd + duur = eindtijd, op de 24-uursklok (rekenverhaaltjes). */
function erbij(stap, { maxDuur, overMiddernacht = false }) {
  const d = Math.max(stap, (1 + rnd(Math.floor(maxDuur / stap))) * stap);
  const a = overMiddernacht ? 21 * 60 + rnd((3 * 60) / stap) * stap : 7 * 60 + rnd(Math.floor((22 * 60 - 7 * 60 - d) / stap)) * stap;
  const b = norm(a + d);
  const nr = 1 + rnd(4);
  const v = L((tl) => kt(tl, `verhaal.${nr}`, { a: digitaal(a, true), d: duur(d, tl) }));
  const kand = [b + 60, b - 60, b + 10, b - 10, b + 5, b - 5].map(norm);
  const fout = shuffle(kand.filter((x, i) => x !== b && kand.indexOf(x) === i)).slice(0, 3);
  const o = opties(b, fout, (x) => ({ tekst: L(() => digitaal(x, true)) }));
  return { soort: "kies", vraag: v, zeg: v, scherm: digitaal(a, true), ...o, uitleg: L((tl) => kt(tl, `verhaal.${nr}.erna`, { b: digitaal(b, true) })) };
}
/** Hoe lang is het van a tot b? */
function duurVan(stap, { max, overMiddernacht = false }) {
  const d = Math.max(stap, (1 + rnd(Math.floor(max / stap))) * stap);
  const a = overMiddernacht ? 20 * 60 + rnd((4 * 60) / stap) * stap : 7 * 60 + rnd(Math.floor((22 * 60 - 7 * 60 - d) / stap)) * stap;
  const b = norm(a + d);
  const v = L((tl) => kt(tl, "vraag.duurVan", { a: digitaal(a, true), b: digitaal(b, true) }));
  // Veelgemaakte fout: tijden aftrekken alsof een uur 100 minuten heeft.
  const naief = Math.floor(b / 60) * 100 + (b % 60) - (Math.floor(a / 60) * 100 + (a % 60));
  const naiefMin = naief > 0 ? Math.floor(naief / 100) * 60 + (naief % 100) : -1;
  const kand = [d + 60, d - 60, d + 10, d - 10, d + 5, naiefMin].filter((x) => x > 0 && x !== d);
  const fout = shuffle(kand.filter((x, i) => kand.indexOf(x) === i)).slice(0, 3);
  const o = opties(d, fout, (x) => ({ tekst: L((tl) => duur(x, tl)) }));
  return { soort: "kies", vraag: v, zeg: v, ...o, uitleg: L((tl) => `${digitaal(a, true)} → ${digitaal(b, true)} = ${duur(d, tl)}`) };
}
/** Minuten omrekenen naar uren en minuten, of terug. */
function omreken() {
  const d = 60 + rnd(16) * 5 + (rnd(2) ? 60 : 0); // 60 t/m 195 minuten
  if (rnd(2)) {
    const v = L((tl) => kt(tl, "vraag.omreken", { m: String(d) }));
    const hon = Math.floor(d / 100) * 60 + (d % 100); // "135 = 1 uur en 35"
    const kand = [hon, d + 10, d - 10, d + 60].filter((x) => x > 0 && x !== d);
    const fout = kand.filter((x, i) => kand.indexOf(x) === i).slice(0, 3);
    const o = opties(d, fout, (x) => ({ tekst: L((tl) => duur(x, tl)) }));
    return { soort: "kies", vraag: v, zeg: v, ...o, uitleg: L((tl) => `${d} = ${duur(d, tl)}`) };
  }
  const v = L((tl) => kt(tl, "vraag.omrekenTerug", { d: hoofdletter(duur(d, tl)) }));
  const h = Math.floor(d / 60), m = d % 60;
  const kand = [h * 100 + m, d + 10, d - 10, (h + 1) * 60 + m - 30].filter((x) => x > 0 && x !== d);
  const fout = kand.filter((x, i) => kand.indexOf(x) === i).slice(0, 3);
  const o = opties(d, fout, (x) => ({ tekst: L((tl) => `${x} ${tekst(tl, "duur.minuten")}`) }));
  return { soort: "kies", vraag: v, zeg: v, ...o, uitleg: L((tl) => `${duur(d, tl)} = ${d} ${tekst(tl, "duur.minuten")}`) };
}

/** Kleuters: wanneer doe je dat? Kiezen uit ochtend, middag, avond en nacht. */
const DAGDEEL_EMOJI = ["🌅", "☀️", "🌆", "🌙"];
// Wanneer iets gebeurt kan per land verschillen (in Spanje eet je 's avonds laat, dus "noche"): beide zijn goed.
const DAGRITME = [
  { emoji: "🥣", deel: { nl: 0, es: 0 }, vraag: "wanneer-eet-je-ontbijt" },
  { emoji: "🌄", deel: { nl: 0, es: 0 }, vraag: "wanneer-komt-de-zon-op" },
  { emoji: "🥪", deel: { nl: 1, es: 1 }, vraag: "wanneer-eet-je-je-lunch" },
  { emoji: "🍝", deel: { nl: 2, es: 3 }, vraag: "wanneer-eet-je-avondeten" },
  { emoji: "😴", deel: { nl: 3, es: 3 }, vraag: "wanneer-slaap-je-in-je-bed" },
  { emoji: "⭐", deel: { nl: 3, es: 3 }, vraag: "wanneer-zie-je-de-sterren" },
];
function dagritme(gebruikt) {
  let i = rnd(DAGRITME.length);
  for (let k = 0; k < DAGRITME.length && gebruikt.has(i); k++) i = (i + 1) % DAGRITME.length;
  gebruikt.add(i);
  const r = DAGRITME[i];
  const delen = L((tl) => ktLijst(tl, "dagdelen"));
  const opties = DAGDEEL_EMOJI.map((emoji, j) => ({ key: String(j), emoji, tekst: L((tl) => delen[tl][j]), zeg: L((tl) => delen[tl][j]) }));
  const goed = [...new Set([r.deel.nl, r.deel.es])].map(String);
  return { soort: "kies", vraag: L((tl) => `${r.emoji} ${tekst(tl, r.vraag)}`), zeg: L((tl) => tekst(tl, r.vraag)), opties, goed,
    uitleg: L((tl) => `${DAGDEEL_EMOJI[r.deel[tl]]} ${hoofdletter(delen[tl][r.deel[tl]])}`) };
}

// ---------- rondes per groep en niveau (1-5) ----------
export const GROEPEN = {
  "3-5": { emoji: "🧸", titel: "Hele uren", es: "Horas en punto", leeftijd: "3-5 jaar", uitleg: "Hele en halve uren, met plaatjes en voorgelezen" },
  "6-7": { emoji: "✏️", titel: "Uren en kwartieren", es: "Horas y cuartos", leeftijd: "6-7 jaar", uitleg: "Hele en halve uren, kwart over en kwart voor" },
  "8-9": { emoji: "📖", titel: "Minuten en digitaal", es: "Minutos y digital", leeftijd: "8-9 jaar", uitleg: "Per 5 minuten, per minuut en de digitale klok" },
  "10-12": { emoji: "🧭", titel: "24 uur en tijdsduur", es: "24 horas y duración", leeftijd: "10-12 jaar", uitleg: "24-uursklok, hoe lang duurt het, rekenen met tijd" },
};
export const groepVoorLeeftijd = (j) => (j == null ? "6-7" : j < 6 ? "3-5" : j < 8 ? "6-7" : j < 10 ? "8-9" : "10-12");

const herhaal = (n, f) => Array.from({ length: n }, () => f);
function uniekeTijden(makers) {
  // Probeer dezelfde tijd niet twee keer in één ronde te vragen.
  const gezien = new Set();
  return makers.map((f) => {
    let v = f();
    for (let k = 0; k < 6; k++) {
      const id = `${v.klok ?? v.doel ?? ""}|${v.scherm ?? ""}|${v.vraag.nl}`;
      if (!gezien.has(id)) { gezien.add(id); break; }
      v = f();
    }
    return v;
  });
}

export function ronde(groep, niveau) {
  const N = Math.min(5, Math.max(1, niveau));
  const dr = new Set();
  const heel = (alleen) => tijdOpRaster(60, alleen);
  const halfOfHeel = () => tijdOpRaster(30);
  const r = (s) => tijdOpRaster(s);
  let m = [];
  if (groep === "3-5") {
    const kwartUren = [0, 3, 6, 9].map((h) => h * 60);
    if (N === 1) m = [...herhaal(6, () => kiesKlok(pick(kwartUren), 60, 2, [0])), ...herhaal(2, () => dagritme(dr))];
    else if (N === 2) m = [...herhaal(6, () => kiesKlok(heel(), 60, 3)), ...herhaal(2, () => dagritme(dr))];
    else if (N === 3) m = [...herhaal(4, () => kiesKlok(heel(), 60, 3)), ...herhaal(4, () => zet(heel(), 60, true))];
    else if (N === 4) m = [...herhaal(4, () => kiesKlok(halfOfHeel(), 30, 3)), ...herhaal(4, () => zet(heel(), 60, true))];
    else m = [...herhaal(4, () => kiesKlok(tijdOpRaster(30, [30]), 30, 4)), ...herhaal(4, () => zet(halfOfHeel(), 30, true))];
  } else if (groep === "6-7") {
    if (N === 1) m = [...herhaal(5, () => lees(heel(), 60)), ...herhaal(3, () => kiesKlok(heel(), 60))];
    else if (N === 2) m = [...herhaal(4, () => lees(halfOfHeel(), 30)), ...herhaal(2, () => kiesKlok(halfOfHeel(), 30)), ...herhaal(2, () => zet(heel(), 30))];
    else if (N === 3) m = [...herhaal(3, () => lees(halfOfHeel(), 30, 4)), ...herhaal(3, () => zet(halfOfHeel(), 30)), ...herhaal(2, () => kiesKlok(halfOfHeel(), 30))];
    else if (N === 4) m = [...herhaal(4, () => lees(r(15), 15)), ...herhaal(4, () => zet(r(15), 15))];
    else m = [...herhaal(3, () => lees(r(15), 15, 4)), ...herhaal(3, () => zet(r(15), 15)), ...herhaal(2, () => digiNaarKlok(r(15), 15))];
  } else if (groep === "8-9") {
    if (N === 1) m = [...herhaal(3, () => lees(r(15), 15, 4)), ...herhaal(3, () => zet(r(15), 15)), ...herhaal(2, () => digiNaarKlok(r(15), 15))];
    else if (N === 2) m = [...herhaal(4, () => lees(r(5), 5, 4)), ...herhaal(2, () => zet(r(5), 5)), ...herhaal(2, () => klokNaarDigi(r(5), 5))];
    else if (N === 3) m = [...herhaal(2, () => lees(r(5), 5, 4)), ...herhaal(3, () => zet(r(5), 5)), ...herhaal(3, () => digiZeg(r(5), 5))];
    else if (N === 4) m = [...herhaal(3, () => lees(r(1), 1, 4)), ...herhaal(3, () => zet(r(1), 1)), ...herhaal(2, () => klokNaarDigi(r(1), 1))];
    else m = [...herhaal(2, () => lees(r(1), 1, 4)), ...herhaal(2, () => digiZeg(r(1), 1)), ...herhaal(4, () => straks(5))];
  } else {
    if (N === 1) m = [...herhaal(4, () => naar24(tijd24(15), 15)), ...herhaal(4, () => van24(tijd24(15), 15))];
    else if (N === 2) m = [...herhaal(2, () => naar24(tijd24(5), 5)), ...herhaal(1, () => van24(tijd24(5), 5)), ...herhaal(3, () => duurVan(30, { max: 180 })), ...herhaal(2, () => erbij(30, { maxDuur: 180 }))];
    else if (N === 3) m = [...herhaal(3, () => duurVan(5, { max: 150 })), ...herhaal(3, () => erbij(5, { maxDuur: 150 })), ...herhaal(2, () => omreken())];
    else if (N === 4) m = [...herhaal(3, () => erbij(1, { maxDuur: 200 })), ...herhaal(3, () => duurVan(1, { max: 200 })), ...herhaal(2, () => omreken())];
    else m = [...herhaal(3, () => erbij(5, { maxDuur: 240, overMiddernacht: true })), ...herhaal(2, () => duurVan(5, { max: 300, overMiddernacht: true })), ...herhaal(3, () => duurVan(1, { max: 300 }))];
  }
  return shuffle(uniekeTijden(m)).slice(0, VRAGEN_PER_RONDE);
}
/** Minuten (5, 10, 15 …) rond de klok voor kinderen die per 5 minuten of per minuut leren. */
const toonMinuten = (groep, niveau) => groep === "8-9" || (groep === "6-7" && niveau >= 4);

/** Alle vaste zinnen die worden voorgelezen, voor de opgenomen stemmen (gereedschap/teksten.mjs). */
export function klokTeksten() {
  const uit = [];
  const voeg = (taal, t) => uit.push({ taal, tekst: t });
  for (const tl of TALEN) {
    for (const k of ["vraag.lees", "vraag.digiKlok", "vraag.naarDigi", "vraag.digiZeg", "bijna"]) voeg(tl, tekst(tl, k));
    for (const g of ktLijst(tl, "goed")) voeg(tl, g);
    for (const r of DAGRITME) voeg(tl, tekst(tl, r.vraag));
    for (const d of ktLijst(tl, "dagdelen")) voeg(tl, d);
    // Op een raster van 5 minuten: de tijd zelf, "Het is …", en de vragen met een tijd erin.
    for (let t = 0; t < 720; t += 5) {
      const p = zegTijd(t, tl);
      voeg(tl, p);
      voeg(tl, zinHetIs(t, tl));
      if (t % 15 === 0) {
        voeg(tl, kt(tl, "vraag.kiesKlok", { p }));
        voeg(tl, kt(tl, "vraag.zet", { p }));
      }
      if (t % 30 === 0) voeg(tl, kt(tl, "vraag.zetUur", { p }));
    }
  }
  return uit;
}

// ---------- de wijzerklok (SVG) ----------
const pos = (deg, r) => [Math.sin((deg * Math.PI) / 180) * r, -Math.cos((deg * Math.PI) / 180) * r].map((x) => x.toFixed(2));
export function wijzerklok(tijd, { grootte = 260, minuten = false, zetbaar = false, alleenUur = false } = {}) {
  const t = mod(tijd, 720);
  const h = Math.floor(t / 60), m = t % 60;
  const strepen = Array.from({ length: 60 }, (_, i) => {
    const [x1, y1] = pos(i * 6, 92), [x2, y2] = pos(i * 6, i % 5 === 0 ? 83 : 88);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="wk-streep${i % 5 === 0 ? " dik" : ""}"/>`;
  }).join("");
  const cijfers = Array.from({ length: 12 }, (_, i) => { const [x, y] = pos((i + 1) * 30, 70); return `<text x="${x}" y="${y}" class="wk-cijfer">${i + 1}</text>`; }).join("");
  const mins = minuten ? Array.from({ length: 12 }, (_, i) => { const [x, y] = pos((i + 1) * 30, 101); return `<text x="${x}" y="${y}" class="wk-minuut">${i === 11 ? "00" : (i + 1) * 5}</text>`; }).join("") : "";
  return `<svg class="wijzerklok${zetbaar ? " zetbaar" : ""}" viewBox="-110 -110 220 220" width="${grootte}" height="${grootte}" role="img" aria-label="${digitaal(t)}">
    <circle r="104" class="wk-rand"/><circle r="96" class="wk-plaat"/>${strepen}${cijfers}${mins}
    <g class="wk-hand wk-uurhand" style="transform: rotate(${(h + m / 60) * 30}deg)"><line y1="10" y2="-48" class="wk-uur"/></g>
    <g class="wk-hand wk-minhand" style="transform: rotate(${m * 6}deg)"><line y1="14" y2="-80" class="wk-min${alleenUur ? " vast" : ""}"/></g>
    <circle r="6" class="wk-as"/></svg>`;
}
function zetWijzers(svg, tijd) {
  const t = mod(tijd, 720), h = Math.floor(t / 60), m = t % 60;
  svg.querySelector(".wk-uurhand").style.transform = `rotate(${(h + m / 60) * 30}deg)`;
  svg.querySelector(".wk-minhand").style.transform = `rotate(${m * 6}deg)`;
}
// Wijzers verslepen. `stand()` geeft de huidige tijd, `zet(t)` zet een nieuwe.
function maakSleepbaar(svg, { stand, zet, stap = 5, alleenUur = false }) {
  let welke = null;
  const hoek = (e) => {
    const r = svg.getBoundingClientRect();
    return mod((Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI, 360);
  };
  const beweeg = (e) => {
    if (!welke) return;
    const a = hoek(e), t = stand(), h = Math.floor(t / 60), m = t % 60;
    if (welke === "uur") {
      const nh = mod(Math.round(a / 30 - m / 60), 12);
      if (nh !== h) zet(nh * 60 + m);
      return;
    }
    const nm = mod(Math.round(a / 6 / stap) * stap, 60);
    if (nm === m) return;
    const diff = nm - m;
    const dh = diff < -30 ? 1 : diff > 30 ? -1 : 0; // over de 12 heen: uur verder of terug
    zet(mod((h + dh) * 60 + nm, 720));
  };
  svg.addEventListener("pointerdown", (e) => {
    const a = hoek(e), t = stand(), h = Math.floor(t / 60), m = t % 60;
    const afstand = (x) => Math.min(mod(a - x, 360), mod(x - a, 360));
    welke = alleenUur ? "uur" : afstand((h + m / 60) * 30) + 8 < afstand(m * 6) ? "uur" : "min";
    svg.setPointerCapture?.(e.pointerId);
    e.preventDefault();
    beweeg(e);
  });
  svg.addEventListener("pointermove", beweeg);
  const los = () => (welke = null);
  svg.addEventListener("pointerup", los);
  svg.addEventListener("pointercancel", los);
}

// ---------- het spel ----------
const TAALNAAM = { nl: "Nederlands", es: "Español" };
const VLAG = { nl: "🇳🇱", es: "🇪🇸" };
const TALEN_SLEUTEL = "leren.klok.talen";
function bewaardeTalen() {
  try { const t = JSON.parse(localStorage.getItem(TALEN_SLEUTEL)); if (TALEN.includes(t?.lees) && TALEN.includes(t?.stem)) return t; } catch {}
  return { lees: "nl", stem: "es" }; // Nederlands lezen, Spaans horen
}

export function openKlok({ kindId, app, toon, esc, spreek, spreekReeks, wachtOpStem, geefSter, piep, opslag, tweetalig, sterren, terug }) {
  let talen = bewaardeTalen();
  const stand0 = () => opslag.voortgang(kindId).klok || {};
  let groep = stand0().groep || groepVoorLeeftijd(opslag.kind(kindId)?.leeftijd);
  const niveauVan = (g) => stand0().niveaus?.[g] || 1;
  const zeg = (t) => spreek(t, STEMCODE[talen.stem]);
  const tik = () => piep(1500, 0.03, "triangle", 0.06);
  let scherm = 0; // elk nieuw scherm verhoogt dit, zodat een oude timer niets meer doet

  function menu() {
    scherm++;
    const talenRij = (soort) => TALEN.map((t) => `<button class="kl-vlag${talen[soort] === t ? " aan" : ""}" data-soort="${soort}" data-taal="${t}" aria-pressed="${talen[soort] === t}">${VLAG[t]} ${TAALNAAM[t]}</button>`).join("");
    toon(`
      <button class="terug" id="terug">← Terug</button>
      <h1>🕰️ Klokkijken</h1>
      ${tweetalig("Hoe laat is het? Lees de klok en zet de wijzers goed.", "¿Qué hora es? Lee el reloj y pon las agujas.")}
      <div class="kl-talen">
        <div class="kl-taalrij"><span>👀 Lezen</span>${talenRij("lees")}</div>
        <div class="kl-taalrij"><span>🔊 Horen</span>${talenRij("stem")}</div>
      </div>
      <div class="kl-groepen">
        ${Object.entries(GROEPEN).map(([g, info]) => `<button class="kl-groep${g === groep ? " aan" : ""}" data-groep="${g}" aria-pressed="${g === groep}">
          <span class="kl-groepicoon">${info.emoji}</span><strong>${info.titel}</strong><span class="kl-es">${info.es}</span>
          <span class="kl-leeftijd">${info.leeftijd} ${"⭐".repeat(niveauVan(g))}</span></button>`).join("")}
      </div>
      <p class="uitleg">${GROEPEN[groep].uitleg}</p>
      <button class="groot" id="start">Start! ⏰</button>
      <p class="teller">Elk goed antwoord is een ⭐</p>
    `);
    document.getElementById("terug").onclick = terug;
    app.querySelectorAll(".kl-vlag").forEach((b) => (b.onclick = () => {
      talen = { ...talen, [b.dataset.soort]: b.dataset.taal };
      try { localStorage.setItem(TALEN_SLEUTEL, JSON.stringify(talen)); } catch {}
      if (b.dataset.soort === "stem") spreek(b.dataset.taal === "es" ? "Español" : "Nederlands", STEMCODE[b.dataset.taal]);
      menu();
    }));
    app.querySelectorAll(".kl-groep").forEach((b) => (b.onclick = () => {
      groep = b.dataset.groep;
      opslag.wijzigVoortgang(kindId, { klok: { ...stand0(), groep } });
      zeg(GROEPEN[groep][talen.stem === "es" ? "es" : "titel"]);
      menu();
    }));
    document.getElementById("start").onclick = () => speel();
  }

  function speel() {
    const niveau = niveauVan(groep);
    const vragen = ronde(groep, niveau);
    const ring = toonMinuten(groep, niveau);
    const kleuter = groep === "3-5";
    let i = 0, score = 0;
    const lees = (x) => x?.[talen.lees] ?? "";
    const hoor = (x) => x?.[talen.stem] ?? "";
    const goedZo = (tl, n = rnd(4)) => ktLijst(tl, "goed")[n % 4];

    function vraag() {
      const mijnScherm = ++scherm;
      const v = vragen[i];
      let stand = v.start ?? 0;
      let klaar = false;
      const metKlokken = v.opties?.some((o) => o.tijd != null);
      const metPlaatjes = v.opties?.some((o) => o.emoji);
      const optieHtml = (o) => {
        if (o.tijd != null) return `<button class="kl-optie klokje" data-key="${o.key}" aria-label="${digitaal(o.tijd)}">${wijzerklok(o.tijd, { grootte: v.opties.length > 3 ? 120 : 140 })}</button>`;
        const luister = o.zeg ? `<span class="kl-optieluister" data-zeg="${o.key}" role="button" aria-label="Luister">🔊</span>` : "";
        if (o.emoji) return `<button class="kl-optie plaatje" data-key="${o.key}"><span class="kl-emoji">${o.emoji}</span>${kleuter ? "" : `<span>${esc(lees(o.tekst))}</span>`}</button>`;
        return `<div class="kl-optiebak"><button class="kl-optie" data-key="${o.key}">${esc(lees(o.tekst))}</button>${luister}</div>`;
      };
      toon(`
        <div class="spelkop">
          <button class="terug" id="terug">← Stoppen</button>
          <div><span>${i + 1}/${vragen.length} · ${"⭐".repeat(niveau)}${"☆".repeat(5 - niveau)} · ⭐ ${sterren()}</span></div>
        </div>
        <div class="kl-vraag"><button class="kl-luister" id="luister" aria-label="Nog een keer horen">🔊</button><span>${esc(lees(v.vraag))}</span></div>
        ${v.klok != null ? `<div class="kl-midden">${wijzerklok(v.klok, { minuten: ring })}</div>` : ""}
        ${v.scherm ? `<div class="kl-midden"><div class="kl-digitaal">${v.scherm}</div></div>` : ""}
        ${v.soort === "zet" ? `
          <div class="kl-midden" id="zetklok">${wijzerklok(stand, { minuten: ring, zetbaar: true, alleenUur: v.alleenUur, grootte: 290 })}</div>
          <p class="teller kl-hint">${esc(kt(talen.lees, v.alleenUur ? "hint.uur" : "hint.wijzers"))}</p>
          <div class="kl-stappen" id="stappen">
            <button class="kl-stap" id="min" aria-label="Terug">◀</button>
            <button class="kl-stap klaar" id="klaar">✓ Klaar</button>
            <button class="kl-stap" id="plus" aria-label="Verder">▶</button>
          </div>` : ""}
        ${v.soort === "kies" ? `<div class="kl-opties${metKlokken ? " klokjes" : ""}${metPlaatjes ? " plaatjes" : ""}">${v.opties.map(optieHtml).join("")}</div>` : ""}
        <div id="uitkomst"></div>
      `);
      document.getElementById("terug").onclick = menu;
      document.getElementById("luister").onclick = () => zeg(hoor(v.zeg));
      zeg(hoor(v.zeg));

      function antwoord(ok) {
        klaar = true;
        app.querySelectorAll(".kl-optie, .kl-stap").forEach((b) => (b.disabled = true));
        document.getElementById("stappen")?.remove();
        const tweede = talen.lees !== talen.stem ? `<p class="kl-anders">${VLAG[talen.stem]} ${esc(hoor(v.uitleg))}</p>` : "";
        const kop = ok ? goedZo(talen.lees, 0) : kt(talen.lees, "bijna");
        document.getElementById("uitkomst").innerHTML = `
          <div class="kl-uitleg ${ok ? "goed" : "fout"}"><strong>${esc(kop)}</strong><p>${esc(lees(v.uitleg))}</p>${tweede}</div>
          ${ok ? "" : `<button class="groot" id="volgende">${i + 1 < vragen.length ? "Volgende ▶" : "Klaar ✔️"}</button>`}`;
        if (ok) {
          score++;
          geefSter();
          piep(880, 0.09); setTimeout(() => piep(1320, 0.09), 90); setTimeout(() => piep(1760, 0.09), 180);
          spreekReeks([[goedZo(talen.stem), STEMCODE[talen.stem]], [hoor(v.uitleg), STEMCODE[talen.stem]]]);
          wachtOpStem(600, 7000).then(() => { if (scherm === mijnScherm) volgende(); });
        } else {
          piep(330, 0.13); setTimeout(() => piep(247, 0.13), 130);
          spreekReeks([[kt(talen.stem, "bijna"), STEMCODE[talen.stem]], [hoor(v.uitleg), STEMCODE[talen.stem]]]);
          document.getElementById("volgende").onclick = volgende;
        }
      }

      if (v.soort === "kies") {
        app.querySelectorAll(".kl-optieluister").forEach((s) => (s.onclick = () => zeg(hoor(v.opties[Number(s.dataset.zeg)].zeg))));
        app.querySelectorAll(".kl-optie").forEach((b) => (b.onclick = () => {
          if (klaar) return;
          const o = v.opties.find((x) => x.key === b.dataset.key);
          const ok = v.goed.includes(o.key);
          app.querySelectorAll(".kl-optie").forEach((x) => {
            const k = x.dataset.key;
            x.classList.add(v.goed.includes(k) ? "goed" : k === o.key ? "fout" : "uit");
          });
          antwoord(ok);
        }));
      } else {
        const svg = app.querySelector("#zetklok svg");
        const zet = (t) => { if (klaar) return; stand = mod(t, 720); tik(); zetWijzers(svg, stand); };
        maakSleepbaar(svg, { stand: () => stand, zet, stap: v.stap, alleenUur: v.alleenUur });
        document.getElementById("min").onclick = () => zet(stand - v.stap);
        document.getElementById("plus").onclick = () => zet(stand + v.stap);
        document.getElementById("klaar").onclick = () => {
          const ok = mod(stand - v.doel, 720) === 0;
          if (!ok) { stand = v.doel; zetWijzers(svg, stand); }
          svg.classList.remove("zetbaar");
          antwoord(ok);
        };
      }
    }

    function volgende() {
      if (++i < vragen.length) vraag(); else einde();
    }

    function einde() {
      scherm++;
      // Niveau omhoog bij 7 of 8 goed, omlaag bij 3 of minder.
      const oud = niveau;
      const nieuw = score >= 7 ? Math.min(5, oud + 1) : score <= 3 ? Math.max(1, oud - 1) : oud;
      const st = stand0();
      opslag.wijzigVoortgang(kindId, { klok: { ...st, groep, niveaus: { ...(st.niveaus || {}), [groep]: nieuw } } });
      const lof = score === vragen.length ? "Alles goed! · ¡Todo bien!" : score >= 6 ? "Goed gedaan! · ¡Muy bien!" : "Goed geoefend! · ¡Bien practicado!";
      toon(`
        <h1>🎉 ${score} van de ${vragen.length} goed</h1>
        <div class="woordvak"><div class="kl-sterren">${"⭐".repeat(score)}${"☆".repeat(vragen.length - score)}</div>
          <p>${lof}</p>
          ${nieuw > oud ? `<p><strong>Knap! Volgende keer wordt het iets moeilijker.</strong></p>` : nieuw < oud ? `<p>Volgende keer wordt het iets makkelijker.</p>` : ""}
        </div>
        <button class="groot" id="nog">🔁 Nog een keer</button><br>
        <button class="link" id="ander">Andere klok kiezen</button>
      `);
      zeg(score >= 6 ? goedZo(talen.stem) : kt(talen.stem, "bijna").split(/[.!] /)[0] + "!");
      document.getElementById("nog").onclick = () => speel();
      document.getElementById("ander").onclick = () => menu();
    }

    vraag();
  }

  menu();
}

// Icoon voor het blokje: een wekker.
export const KLOK_ICOON = `<svg viewBox="0 0 64 64" role="img" aria-label="Klok">
  <ellipse cx="32" cy="59" rx="20" ry="3" fill="#000" opacity=".13"/>
  <path d="M15 52l-4 5M49 52l4 5" stroke="#2d3436" stroke-width="4" stroke-linecap="round"/>
  <circle cx="14" cy="13" r="8" fill="#e8a400"/><circle cx="50" cy="13" r="8" fill="#e8a400"/>
  <circle cx="14" cy="12" r="7" fill="#ffd23f"/><circle cx="50" cy="12" r="7" fill="#ffd23f"/>
  <circle cx="32" cy="36" r="23" fill="#c0392b"/><circle cx="32" cy="34" r="23" fill="#e17055"/>
  <circle cx="32" cy="34" r="17" fill="#fff"/>
  <path d="M32 34V23M32 34l7 4" stroke="#2d3436" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="32" cy="34" r="2.5" fill="#2d3436"/>
  <path d="M19 24c2-3 5-5 8-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>
</svg>`;
