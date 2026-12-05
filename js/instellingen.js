// Leerstof per kind: een ouder kiest per kind en per vak (Nederlands, Spaans, Rekenen) of het
// kind daar nog jong is (groep 1-2, Infantil) of al groot (groep 3 en hoger). Daarmee ziet het kind alleen de spellen die bij hem
// of haar passen. De ouder kan per spel afwijken (aan/uit) en per spel met niveaus een
// laagste en hoogste niveau kiezen. Bewaard in Supabase (leren.instellingen, zie
// supabase/instellingen.sql): alleen een ouder mag het wijzigen, een kind leest alleen zijn eigen.
// Op het apparaat staat een kopie, zodat het ook zonder internet geldt.

export const FASES = {
  jong: { naam: "Beginner", icoon: "🐣", uitleg: "groep 1-2 · Infantil: letters, klanken, lettergrepen, tellen" },
  groot: { naam: "Gevorderd", icoon: "🦖", uitleg: "groep 3 en hoger: echt lezen, sommen, tafels" },
};

const sb = () => window.vdkSb || null;
const sleutel = (userId) => `leren.instelling.${userId}`;

let mijn = null; // instelling van wie nu speelt; null = alles zichtbaar (ouder, of niets ingesteld)

function cache(userId) {
  try { return JSON.parse(localStorage.getItem(sleutel(userId))); } catch { return null; }
}

// Bij inloggen: instelling van de server, anders de kopie op het apparaat, anders `standaard`
// (een fase op leeftijd, zodat een jong kind ook zonder instelling geen moeilijke dingen ziet).
export async function laad(ik, standaard = null) {
  mijn = null;
  if (!ik || ik.rol !== "kind") { try { localStorage.removeItem(LAATSTE); } catch {} return; }
  let data = cache(ik.id);
  const c = sb();
  if (c) {
    try {
      const vraag = c.rpc("leren_instelling");
      const { data: d, error } = await Promise.race([vraag, new Promise((_, nee) => setTimeout(() => nee(new Error("te traag")), 3000))]);
      if (error) throw error;
      if (d) {
        data = d;
        try { localStorage.setItem(sleutel(ik.id), JSON.stringify(d)); } catch {}
      }
    } catch (e) {
      console.warn("Leerstof-instelling niet opgehaald", e?.message || e);
    }
  }
  // Heeft een ouder iets ingesteld, dan geldt dat; anders de fase op leeftijd.
  mijn = data || (standaard ? { fase: standaard } : null);
  try { localStorage.setItem(LAATSTE, JSON.stringify(mijn)); } catch {}
}

// Zonder internet en zonder inlog: de instelling van wie het laatst speelde op dit apparaat.
const LAATSTE = "leren.instelling.laatste";
export function laadLaatste() {
  try { mijn = JSON.parse(localStorage.getItem(LAATSTE)); } catch { mijn = null; }
}

// Fase per vak: een kind kan Nederlands al lezen en Spaans nog niet. `fases.nl` gaat voor `fase`.
// Staat het vak in `fases` (ook als null = alles), dan geldt dat.
export const faseVan = (data, vakId) => (data?.fases && vakId in data.fases ? data.fases[vakId] : data?.fase) || null;

// Hoort dit spel bij deze fase? `voor` is "jong", "groot" of "beide".
const pastBij = (spel, fase) => !fase || spel.voor === "beide" || spel.voor === fase;

export function zichtbaarVoor(data, vakId, spel) {
  if (!data) return true;
  const eigen = data.spellen?.[spel.id];
  if (typeof eigen === "boolean") return eigen;
  return pastBij(spel, faseVan(data, vakId));
}
export const zichtbaar = (vakId, spel) => zichtbaarVoor(mijn, vakId, spel);

// Laagste en hoogste niveau voor een spel met niveaus (1..aantal als niets is ingesteld).
export function grenzen(spelId, aantal) {
  const g = mijn?.niveaus?.[spelId] || {};
  const min = Math.min(Math.max(Number(g.min) || 1, 1), aantal);
  const max = Math.max(Math.min(Number(g.max) || aantal, aantal), min);
  return { min, max };
}
export function begrens(spelId, aantal, nr) {
  if (nr == null) return nr;
  const { min, max } = grenzen(spelId, aantal);
  return Math.min(Math.max(nr, min), max);
}

// Stickerboek per kind: hoeveel sterren voor een sticker en hoeveel stickers in een boek (max. 16).
export const STICKER_STANDAARD = { sterren: 10, perBoek: 16 };
export const STICKER_KEUZES = { sterren: [3, 5, 8, 10, 15, 20, 25, 30], perBoek: [4, 6, 8, 10, 12, 16] };
export function stickerboekVan(data) {
  const sterren = Math.min(Math.max(Math.round(Number(data?.sticker?.sterren) || STICKER_STANDAARD.sterren), 1), 100);
  const perBoek = Math.min(Math.max(Math.round(Number(data?.sticker?.perBoek) || STICKER_STANDAARD.perBoek), 1), 16);
  return { sterren, perBoek };
}
export const stickerboek = () => stickerboekVan(mijn);

// ---------- voor ouders ----------
export async function overzicht(client = sb()) {
  const c = client;
  if (!c) return null;
  const { data, error } = await c.rpc("leren_instellingen_overzicht");
  if (error) { console.warn(error.message); return null; }
  return data;
}
export async function zet(userId, data, client = sb()) {
  const c = client;
  if (!c) throw new Error("Geen verbinding");
  const { error } = await c.rpc("leren_instelling_zet", { p_user: userId, p_data: data });
  if (error) throw error;
}
