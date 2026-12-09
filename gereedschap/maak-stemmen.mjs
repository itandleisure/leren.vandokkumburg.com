// Zet alle voorleesteksten één keer om naar mp3 met ElevenLabs en bewaart ze in geluid/.
// Draait vanzelf in GitHub Actions (.github/workflows/stemmen.yml). Alleen teksten die nog
// geen geluid hebben kosten tegoed; de rest wordt overgeslagen.
//
// Omgeving:
//   ELEVENLABS_API_KEY   verplicht (GitHub secret)
//   ELEVENLABS_STEM_NL   optioneel: voice_id voor Nederlands (anders kiest het script er zelf een)
//   ELEVENLABS_STEM_ES   optioneel: voice_id voor Spaans
//   ELEVENLABS_MODEL     optioneel: standaard eleven_multilingual_v2 (eleven_v4 = nieuwer, beter Nederlands)
//   MAX_TEKENS           optioneel: hoeveel tekens deze ronde hooguit (standaard: wat het tegoed toelaat)
//
// Lokaal proberen zonder sleutel: node gereedschap/maak-stemmen.mjs --droog

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, readdir, unlink } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { alleTeksten } from "./teksten.mjs";

const MAP = join(dirname(fileURLToPath(import.meta.url)), "..", "geluid");
const LIJST = join(MAP, "lijst.json");
const API = process.env.ELEVENLABS_API || "https://api.elevenlabs.io/v1"; // ander adres alleen om te testen
const SLEUTEL = process.env.ELEVENLABS_API_KEY;
const MODEL = process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2";
const DROOG = process.argv.includes("--droog");
// Stemmen die Frans heeft goedgekeurd na het testlesje (december 2026).
const STANDAARD_STEMMEN = {
  nl: { id: "yO6w2xlECAQRFP6pX7Hw", naam: "Ruth - kinderverhalen" },
  es: { id: "SDVJaMLoJa7wc3s2sn7d", naam: "Lydia" },
};
// Eleven v3 en v4 kennen geen speed, style en speaker boost; daar alleen stabiliteit en gelijkenis.
const NIEUW_MODEL = /^eleven_v[34]/.test(MODEL);
const STEM_INSTELLINGEN = NIEUW_MODEL
  ? { stability: 0.5, similarity_boost: 0.75 }
  : { stability: 0.6, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.9 };

const leesJson = async (pad, anders) => {
  try { return JSON.parse(await readFile(pad, "utf8")); } catch { return anders; }
};

async function api(pad, opties = {}) {
  const r = await fetch(API + pad, {
    ...opties,
    headers: { "xi-api-key": SLEUTEL, "Content-Type": "application/json", ...(opties.headers || {}) },
  });
  if (!r.ok) {
    const tekst = await r.text().catch(() => "");
    const fout = new Error(`ElevenLabs ${r.status}: ${tekst.slice(0, 300)}`);
    fout.status = r.status;
    fout.tekst = tekst;
    throw fout;
  }
  return r;
}

// Kies zelf een veelgebruikte stem uit de stemmenbibliotheek die de taal als moedertaal spreekt,
// zonder extra kosten, en zet hem in het account. Wordt één keer gedaan en dan bewaard.
async function kiesStem(taal) {
  const voorkeur = { nl: ["nl-NL", "nl-BE"], es: ["es-ES"] }[taal];
  const zoek = new URLSearchParams({ language: taal, sort: "usage_character_count_1y", page_size: "100" });
  const { voices = [] } = await (await api(`/shared-voices?${zoek}`)).json();
  const bruikbaar = voices.filter((v) => !v.live_moderation_enabled && (v.rate == null || v.rate <= 1) && v.fiat_rate == null && !v.notice_period);
  const score = (v) => {
    const plek = voorkeur.indexOf(v.locale);
    return (plek === -1 ? 10 : plek) * 1000 + bruikbaar.indexOf(v);
  };
  const stem = bruikbaar.sort((a, b) => score(a) - score(b))[0];
  if (!stem) throw new Error(`Geen bruikbare ${taal}-stem gevonden in de bibliotheek`);
  console.log(`Stem voor ${taal}: ${stem.name} (${stem.locale || stem.language}, ${stem.voice_id})`);
  if (!stem.is_added_by_user) {
    const r = await api(`/voices/add/${stem.public_owner_id}/${stem.voice_id}`, {
      method: "POST",
      body: JSON.stringify({ new_name: `Leren ${taal.toUpperCase()} - ${stem.name}`.slice(0, 60) }),
    });
    return { id: (await r.json()).voice_id, naam: stem.name };
  }
  return { id: stem.voice_id, naam: stem.name };
}

// Zorg dat een bibliotheekstem in het account staat (nodig om hem via de API te gebruiken).
async function zorgVoorStem(taal, { id, naam }) {
  try {
    await api(`/voices/${id}`);
    return { id, naam };
  } catch (e) {
    if (e.status !== 400 && e.status !== 404) throw e;
  }
  const zoek = new URLSearchParams({ language: taal, search: naam.split(" ")[0], page_size: "100" });
  const { voices = [] } = await (await api(`/shared-voices?${zoek}`)).json();
  const stem = voices.find((v) => v.voice_id === id);
  if (!stem) throw new Error(`Stem ${naam} (${id}) niet gevonden in de bibliotheek`);
  const r = await api(`/voices/add/${stem.public_owner_id}/${id}`, {
    method: "POST",
    body: JSON.stringify({ new_name: `Leren ${taal.toUpperCase()} - ${naam}`.slice(0, 60) }),
  });
  console.log(`Stem ${naam} toegevoegd aan het account.`);
  return { id: (await r.json()).voice_id || id, naam };
}

async function resterendTegoed() {
  try {
    const s = await (await api("/user/subscription")).json();
    return Math.max(0, (s.character_limit ?? 0) - (s.character_count ?? 0));
  } catch (e) {
    console.warn("Tegoed niet op te vragen:", e.message);
    return Infinity;
  }
}

async function main() {
  const lijst = await leesJson(LIJST, {});
  lijst.stemmen ||= {};
  lijst.nl ||= {};
  lijst.es ||= {};
  const teksten = alleTeksten();

  // Welke stem per taal: instelling in GitHub, anders eerder gekozen, anders zelf kiezen.
  const stemmen = {};
  for (const taal of ["nl", "es"]) {
    const ingesteld = process.env[`ELEVENLABS_STEM_${taal.toUpperCase()}`];
    if (ingesteld) stemmen[taal] = { id: ingesteld, naam: lijst.stemmen[taal]?.id === ingesteld ? lijst.stemmen[taal].naam : "ingesteld" };
    else if (lijst.stemmen[taal]?.id) stemmen[taal] = lijst.stemmen[taal];
    else if (DROOG) stemmen[taal] = STANDAARD_STEMMEN[taal];
    else stemmen[taal] = await zorgVoorStem(taal, STANDAARD_STEMMEN[taal]).catch((e) => {
      console.warn(e.message, "– ik kies zelf een stem.");
      return kiesStem(taal);
    });
  }

  // Wat ontbreekt nog (of is met een andere stem of ander model gemaakt)?
  const nodig = teksten.filter(({ taal, tekst }) => {
    const e = lijst[taal][tekst];
    return !e || e.s !== stemmen[taal].id || e.m !== MODEL;
  });
  const totaal = nodig.reduce((s, x) => s + x.tekst.length, 0);
  console.log(`${teksten.length} teksten, ${nodig.length} nog te maken (${totaal} tekens).`);
  if (DROOG) {
    const perGroep = {};
    for (const x of nodig) perGroep[x.groep] = (perGroep[x.groep] || 0) + x.tekst.length;
    console.log(perGroep);
    return;
  }
  if (!nodig.length) return;

  let budget = Math.min(Number(process.env.MAX_TEKENS) || Infinity, await resterendTegoed());
  console.log(`Budget deze ronde: ${budget === Infinity ? "onbeperkt" : budget} tekens.`);
  for (const taal of ["nl", "es"]) await mkdir(join(MAP, taal), { recursive: true });

  let gemaakt = 0, overgeslagen = 0;
  const bewaar = async () => {
    lijst.stemmen = stemmen;
    lijst.model = MODEL;
    // Eén tekst per regel, zodat wijzigingen in GitHub goed te volgen zijn.
    const blok = (o) => "{\n" + Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}";
    const delen = [`"stemmen": ${JSON.stringify(lijst.stemmen)}`, `"model": ${JSON.stringify(MODEL)}`, `"nl": ${blok(lijst.nl)}`, `"es": ${blok(lijst.es)}`];
    await writeFile(LIJST, `{\n${delen.join(",\n")}\n}\n`);
  };
  for (const { taal, tekst } of nodig) {
    const kosten = tekst.length;
    if (kosten > budget) { overgeslagen++; continue; }
    const stem = stemmen[taal];
    const naam = createHash("sha1").update(`${taal}|${tekst}|${stem.id}|${MODEL}`).digest("hex").slice(0, 16);
    const body = { text: tekst, model_id: MODEL, voice_settings: STEM_INSTELLINGEN, seed: 7 };
    if (MODEL !== "eleven_multilingual_v2") body.language_code = taal;
    let r;
    try {
      r = await api(`/text-to-speech/${stem.id}?output_format=mp3_44100_64`, { method: "POST", body: JSON.stringify(body) });
    } catch (e) {
      if (e.status === 401 && /quota|credits/i.test(e.tekst)) { console.log("Tegoed is op voor deze maand. Volgende keer verder."); break; }
      if (e.status === 401) throw new Error("De API-sleutel klopt niet of mag geen Text to Speech gebruiken. " + e.message);
      if (e.status === 429) { console.log("Te veel tegelijk; even wachten."); await new Promise((k) => setTimeout(k, 5000)); continue; }
      if (/quota|credits/i.test(e.tekst || "")) { console.log("Tegoed is op voor deze maand. Volgende keer verder."); break; }
      console.warn(`Overgeslagen "${tekst}": ${e.message}`);
      continue;
    }
    const pad = `${taal}/${naam}.mp3`;
    await writeFile(join(MAP, pad), Buffer.from(await r.arrayBuffer()));
    lijst[taal][tekst] = { f: pad, s: stem.id, m: MODEL };
    budget -= kosten;
    gemaakt++;
    if (gemaakt % 25 === 0) { await bewaar(); console.log(`${gemaakt} gemaakt…`); }
  }

  // Teksten die niet meer op de site staan uit de lijst halen, en losse bestanden opruimen.
  const nogNodig = new Set(teksten.map((x) => `${x.taal}|${x.tekst}`));
  for (const taal of ["nl", "es"]) for (const t of Object.keys(lijst[taal])) if (!nogNodig.has(`${taal}|${t}`)) delete lijst[taal][t];
  await bewaar();
  const inGebruik = new Set(["nl", "es"].flatMap((t) => Object.values(lijst[t]).map((e) => e.f)));
  for (const taal of ["nl", "es"]) {
    for (const f of await readdir(join(MAP, taal))) if (!inGebruik.has(`${taal}/${f}`)) await unlink(join(MAP, taal, f));
  }
  console.log(`Klaar: ${gemaakt} gemaakt, ${overgeslagen} bewaard voor een volgende ronde.`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
