// Voortgang centraal in Supabase (leren.voortgang, zie supabase/voortgang.sql), zodat elk
// apparaat dezelfde stand heeft. De familie-inlog geeft de verbinding mee als window.vdkSb.
//
// - Bij inloggen en bij terugkomen in de app: stand van de server ophalen en samenvoegen
//   met wat op dit apparaat staat (niets gaat verloren: sterren, stappen en letters tellen op).
// - Na elke wijziging: een paar seconden later de hele stand opslaan.
// - Zonder internet werkt alles gewoon op het apparaat; zodra er weer verbinding is, gaat het mee.
// Alleen het profiel van wie ingelogd is wordt gedeeld (een kind kan niet bij andermans voortgang).

import * as opslag from "./opslag.js";

const WACHT_MS = 3000;
let kindId = null;
let timer = null;
let bezig = null;
let klaar = false; // pas opslaan nadat de serverstand een keer is binnengehaald

const sb = () => window.vdkSb || null;
const BEWAREN_SLEUTEL = "leren.sync.open"; // kindId's met wijzigingen die nog niet op de server staan

function open() {
  try { return JSON.parse(localStorage.getItem(BEWAREN_SLEUTEL)) || {}; } catch { return {}; }
}
function zetOpen(id, aan) {
  const o = open();
  if (aan) o[id] = true; else delete o[id];
  try { localStorage.setItem(BEWAREN_SLEUTEL, JSON.stringify(o)); } catch {}
}

// ---------- samenvoegen ----------
// Basis is de stand die het laatst is bijgewerkt. Wat alleen kan groeien, wordt van beide kanten
// genomen: sterren, volle boeken, klaar-lijstjes en de stappen van Aprende a leer.
const max = (a, b) => Math.max(Number(a) || 0, Number(b) || 0);
const unie = (a, b) => [...new Set([...(a || []), ...(b || [])])];

export function voegSamen(lokaal, server, lokaalNieuwer) {
  if (!server || !Object.keys(server).length) return lokaal;
  if (!lokaal || !Object.keys(lokaal).length) return server;
  const [nieuw, oud] = lokaalNieuwer ? [lokaal, server] : [server, lokaal];
  const uit = structuredClone(nieuw);
  // Boek en stickers horen bij elkaar: neem ze van de kant die verder is.
  const verder = (max(oud.boek, 0) > max(nieuw.boek, 0) || (max(oud.boek, 0) === max(nieuw.boek, 0) && (oud.stickers || []).length > (nieuw.stickers || []).length)) ? oud : nieuw;
  uit.boek = verder.boek || 0;
  uit.stickers = [...(verder.stickers || [])];
  uit.sterren = max(nieuw.sterren, oud.sterren);
  uit.volleBoeken = max(nieuw.volleBoeken, oud.volleBoeken);
  // letters overtrekken: per taal een lijst met klare letters
  if (nieuw.overtrekKlaar || oud.overtrekKlaar) {
    uit.overtrekKlaar = {};
    for (const t of unie(Object.keys(nieuw.overtrekKlaar || {}), Object.keys(oud.overtrekKlaar || {})))
      uit.overtrekKlaar[t] = unie(nieuw.overtrekKlaar?.[t], oud.overtrekKlaar?.[t]);
  }
  // Aprende a leer en Mis primeras letras: per stap het hoogste aantal sterren
  for (const sl of ["lectura", "infantil"]) {
    if (!nieuw[sl] && !oud[sl]) continue;
    const hecho = { ...(oud[sl]?.hecho || {}) };
    for (const [nr, st] of Object.entries(nieuw[sl]?.hecho || {})) hecho[nr] = max(hecho[nr], st);
    uit[sl] = { ...(oud[sl] || {}), ...(nieuw[sl] || {}), hecho };
  }
  // Alle andere sleutels die alleen aan de oude kant bestaan, toch bewaren.
  for (const k of Object.keys(oud)) if (!(k in uit)) uit[k] = oud[k];
  return uit;
}

// ---------- ophalen en opslaan ----------
async function haal() {
  const c = sb();
  if (!c || !kindId) return;
  const { data, error } = await c.rpc("leren_voortgang");
  if (error) throw error;
  const lokaal = opslag.voortgang(kindId);
  const server = data?.data || null;
  // Lokaal geldt als nieuwer als er nog onverzonden wijzigingen zijn.
  const lokaalNieuwer = !!open()[kindId] || !server;
  const samen = voegSamen(lokaal, server, lokaalNieuwer);
  opslag.zetVoortgang(kindId, samen);
  klaar = true;
  if (JSON.stringify(samen) !== JSON.stringify(server)) planOpslaan(0);
}

async function bewaar() {
  const c = sb();
  if (!c || !kindId || !klaar) return;
  const { error } = await c.rpc("leren_voortgang_bewaar", { p_data: opslag.voortgang(kindId) });
  if (error) throw error;
  zetOpen(kindId, false);
}

function planOpslaan(ms = WACHT_MS) {
  clearTimeout(timer);
  timer = setTimeout(() => { bezig = bewaar().catch((e) => console.warn("Voortgang niet opgeslagen", e?.message || e)); }, ms);
}

// Haal op met een maximale wachttijd, zodat de app ook zonder (goed) internet meteen start.
export async function start(id) {
  kindId = id;
  klaar = false;
  const metTijd = Promise.race([haal(), new Promise((_, nee) => setTimeout(() => nee(new Error("te traag")), 4000))]);
  await metTijd.catch((e) => console.warn("Voortgang niet opgehaald", e?.message || e));
}

opslag.bijWijziging((id) => {
  if (id !== kindId) return;
  zetOpen(id, true);
  if (klaar) planOpslaan(); else haal().catch(() => {});
});

if (typeof document !== "undefined") {
  // Weg uit de app: meteen opslaan. Terug in de app: kijken of een ander apparaat verder is.
  document.addEventListener("visibilitychange", () => {
    if (!kindId) return;
    if (document.visibilityState === "hidden") { if (open()[kindId] && klaar) { clearTimeout(timer); bewaar().catch(() => {}); } }
    else haal().catch(() => {});
  });
  window.addEventListener("online", () => { if (kindId) haal().catch(() => {}); });
}

// Voor ouders: voortgang van iedereen (of null als dat niet lukt).
export async function overzicht() {
  const c = sb();
  if (!c) return null;
  const { data, error } = await c.rpc("leren_voortgang_overzicht");
  if (error) { console.warn(error.message); return null; }
  return data;
}
