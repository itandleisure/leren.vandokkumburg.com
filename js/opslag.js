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
}

export function resetVoortgang(kindId) {
  delete data.voortgang[kindId];
  bewaar();
}
