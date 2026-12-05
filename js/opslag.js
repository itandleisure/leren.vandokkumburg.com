// Opslag van kindprofielen en voortgang.
// Voor nu in localStorage op het apparaat. Alle opslag loopt via deze module,
// zodat we later alleen hier hoeven om te schakelen naar Supabase (schema "leren").

const SLEUTEL = "leren.v1";

const STANDAARD = {
  kinderen: [
    { id: "k1", naam: "Zoon", leeftijd: 9, avatar: "🦖" },
    { id: "k2", naam: "Dochter", leeftijd: 4, avatar: "🦄" },
  ],
  voortgang: {},
};

function lees() {
  try {
    const ruw = localStorage.getItem(SLEUTEL);
    if (ruw) return JSON.parse(ruw);
  } catch (e) {
    console.warn("Opslag niet leesbaar, begin opnieuw", e);
  }
  return structuredClone(STANDAARD);
}

let data = lees();

function bewaar() {
  localStorage.setItem(SLEUTEL, JSON.stringify(data));
}

export function kinderen() {
  return data.kinderen;
}

export function kind(id) {
  return data.kinderen.find((k) => k.id === id);
}

export function wijzigKind(id, velden) {
  Object.assign(kind(id), velden);
  bewaar();
}

export function voortgang(kindId) {
  if (!data.voortgang[kindId]) {
    data.voortgang[kindId] = {
      niveau: null, // null = instaptoets nog niet gedaan
      sterren: 0,
      stickers: [],
      geschiedenis: [], // laatste antwoorden op het huidige niveau: true/false
    };
  }
  return data.voortgang[kindId];
}

export function wijzigVoortgang(kindId, velden) {
  Object.assign(voortgang(kindId), velden);
  bewaar();
  luisteraars.forEach((fn) => fn(kindId));
}

// Voor sync.js: laat weten als de voortgang verandert, en zet een samengevoegde stand terug.
const luisteraars = [];
export function bijWijziging(fn) {
  luisteraars.push(fn);
}
export function zetVoortgang(kindId, stand) {
  data.voortgang[kindId] = stand;
  bewaar();
}

export function resetVoortgang(kindId) {
  delete data.voortgang[kindId];
  bewaar();
}

// Koppel de ingelogde persoon (via familie.vandokkumburg.com) aan een profiel op dit apparaat.
// Zoekt eerst op account, dan op naam. Sven en Zoë nemen de eerste standaardprofielen over
// (Zoon en Dochter), zodat de voortgang op dit apparaat blijft. Geeft het profiel-id terug.
const gewoon = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function koppelGebruiker(ik) {
  const voornaam = String(ik?.naam || "").trim().split(/\s+/)[0];
  if (!voornaam) return null;
  let k = data.kinderen.find((x) => x.userId === ik.id) || data.kinderen.find((x) => gewoon(x.naam) === gewoon(voornaam));
  if (!k) {
    const std = kind({ sven: "k1", zoe: "k2" }[gewoon(voornaam)]);
    if (std && !std.userId && ["Zoon", "Dochter"].includes(std.naam)) k = std;
  }
  if (!k) {
    const ouder = ik.rol === "ouder";
    k = { id: "u-" + ik.id, naam: voornaam, leeftijd: ouder ? 14 : 6, avatar: ouder ? "😎" : "🙂" };
    data.kinderen.push(k);
  }
  k.userId = ik.id;
  k.naam = voornaam;
  bewaar();
  return k.id;
}

// De standaardprofielen heten nog Zoon en Dochter: geef ze de namen van de kinderen.
export function noemKinderen() {
  let anders = false;
  for (const [id, oud, nieuw] of [["k1", "Zoon", "Sven"], ["k2", "Dochter", "Zoë"]]) {
    const k = kind(id);
    if (k && !k.userId && k.naam === oud) { k.naam = nieuw; anders = true; }
  }
  if (anders) bewaar();
}

// Wie er het laatst ingelogd was op dit apparaat (voor als er even geen internet is).
export function laatsteKind() {
  return data.laatste && kind(data.laatste) ? data.laatste : null;
}
export function zetLaatsteKind(id) {
  data.laatste = id;
  bewaar();
}

// Extra speeltijd voor Games, verdiend met een vol stickerboek.
// Leren en Games draaien op hetzelfde adres (familie.vandokkumburg.com), dus Games
// leest dit uit dezelfde localStorage. Per account (userId) of anders per profiel.
const SPEELTIJD = "vdk-speeltijd";
export function geefSpeeltijd(kindId, minuten, reden) {
  const k = kind(kindId);
  const sleutel = k?.userId || kindId;
  let alles = {};
  try { alles = JSON.parse(localStorage.getItem(SPEELTIJD)) || {}; } catch (e) {}
  const mijn = alles[sleutel] || { bonus: 0, log: [] };
  mijn.bonus += minuten;
  mijn.log = [...(mijn.log || []), { op: new Date().toISOString(), minuten, reden }].slice(-50);
  alles[sleutel] = mijn;
  localStorage.setItem(SPEELTIJD, JSON.stringify(alles));
  return mijn.bonus;
}
