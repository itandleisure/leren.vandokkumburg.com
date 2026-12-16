// Verzamelt alle teksten die de site hardop voorleest, per taal en op volgorde van belang.
// Gebruikt door maak-stemmen.mjs. Teksten die hier niet in staan, leest de browser zelf voor.
import { NIVEAUS, NIVELES_ES as NIVELES_BASIS, BONUS_MINUTEN } from "../js/woorden.js";
import { KLANKEN, SILABAS as SILABAS_BASIS, SILABARIO } from "../js/klanken.js";
import { ES_WOORDEN, bouwNivelesES, bouwSilabas } from "../js/es-woorden.js";
import { hakNL, silabasES } from "../js/hakken.js";
import { ALFABET } from "../js/overtrekken.js";
import { maakSom, maakTelvraag } from "../js/rekenen.js";
import { LOF } from "../js/lof.js";
import { klokTeksten } from "../js/klok.js";

// Aprende a leer (js/lectura.js) doet mee zodra dat spel op de site staat.
const infantil = await import("../js/infantil.js").catch(() => null);
const textosLectura = await import("../js/lectura.js").then((m) => m.textosLectura, () => null);

// Geeft [{ taal: "nl" | "es", tekst, groep }] terug, zonder dubbele, belangrijkste eerst.
export function alleTeksten({ metSommen = true } = {}) {
  const uit = [];
  const gezien = new Set();
  const voeg = (taal, tekst, groep) => {
    tekst = String(tekst).trim();
    const sleutel = `${taal}|${tekst}`;
    if (!tekst || gezien.has(sleutel)) return;
    gezien.add(sleutel);
    uit.push({ taal, tekst, groep });
  };

  // 1. Woorden (los)
  for (const n of NIVEAUS) for (const i of n.items) if (!n.zin) voeg("nl", i.nl, "woorden");
  for (const lijst of Object.values(KLANKEN)) for (const w of lijst) voeg("nl", w.w, "woorden");
  const NIVELES_ES = bouwNivelesES(NIVELES_BASIS);
  for (const n of NIVELES_ES) for (const i of n.items) if (!n.zin) voeg("es", i.nl, "woorden");
  for (const w of ES_WOORDEN) voeg("es", w.es, "woorden");
  const SILABAS = bouwSilabas(SILABAS_BASIS);
  for (const lijst of Object.values(SILABAS)) for (const w of lijst) voeg("es", w.w, "woorden");

  // 2. Complimentjes, letters en vaste zinnetjes
  for (const [taal, lijst] of Object.entries(LOF)) for (const z of lijst) voeg(taal, z, "zinnetjes");
  for (const [taal, abc] of Object.entries(ALFABET)) {
    for (const l of abc.letters) {
      const naam = abc.namen[l];
      voeg(taal, naam, "letters");
      voeg(taal, `${naam}. ${naam} ${abc.van} ${abc.woorden[l][0]}`, "letters");
    }
  }
  voeg("es", "Cuenta otra vez", "zinnetjes");
  voeg("es", "Escucha", "zinnetjes");
  voeg("es", "¡Ahora tú!", "zinnetjes");
  for (const r of SILABARIO) {
    for (const [g, lijst] of Object.entries(r.voorbeelden)) {
      voeg("es", g, "silabario");
      for (const [woord] of lijst) {
        voeg("es", woord, "silabario");
        voeg("es", `${g}, de ${woord}`, "silabario");
      }
    }
  }
  // Mis primeras letras (js/infantil.js)
  if (infantil) {
    const naamLetter = (l) => ALFABET.es.namen[l.normalize("NFD").replace(/[\u0300-\u036f]/g, "")] || l.toLowerCase();
    for (const t of ["¡Seguimos!", "¡Vamos a aprender las letras!", "Escucha y da palmadas.", "Escucha.", "¿Dónde está tu nombre?", "Escribe tu nombre.", "¡Genial! ¡Tres estrellas!", "yo"]) voeg("es", t, "infantil");
    for (const [letra, lijst] of Object.entries(infantil.WOORDEN)) {
      const naam = naamLetter(letra);
      const vocaal = "AEIOU".includes(letra);
      voeg("es", `Esta es la ${naam}.`, "infantil");
      voeg("es", `La ${naam}`, "infantil");
      voeg("es", `¡Muy bien! La ${naam}.`, "infantil");
      voeg("es", `¿Dónde está la ${naam}?`, "infantil");
      voeg("es", `Repasa la ${naam} con el dedo.`, "infantil");
      for (const [w] of lijst) {
        const klank = vocaal ? letra.toLowerCase() : silabasES(w)[0];
        voeg("es", w, "infantil");
        voeg("es", klank, "infantil");
        voeg("es", `${vocaal ? naam : klank}, ${w}`, "infantil");
        voeg("es", `¿Qué empieza por ${klank}?`, "infantil");
        voeg("es", `¡Sí! ${klank}, ${w}`, "infantil");
        voeg("es", `¡Sí! ${w}`, "infantil");
      }
    }
    for (const p of infantil.PASOS) {
      const j = p.juegos;
      for (const g of j.silabas || []) voeg("es", g, "infantil");
      for (const w of [...(j.palabra || []), ...(j.palmadas || []), ...(j.lee || []).flat()]) {
        voeg("es", w, "infantil");
        voeg("es", `¡Sí! ${w}`, "infantil");
        for (const d of silabasES(w)) voeg("es", d, "infantil");
      }
      if (j.cuento) {
        voeg("es", j.cuento.titulo.toLowerCase(), "infantil");
        for (const [r] of j.cuento.lineas) voeg("es", r.toLowerCase(), "infantil");
      }
    }
  }
  // Aprende a leer: korte stukjes (lettergrepen, woordjes) eerst, verhaalzinnen bij de zinnen.
  const lectura = textosLectura ? [...textosLectura()] : [];
  for (const t of lectura) if (!/\s/.test(t.trim()) && t.trim().length <= 12) voeg("es", t, "lectura");
  voeg("nl", "Je mag weer gamen!", "zinnetjes");
  for (const m of [1, 2, 3, 4, 5, 10, 15]) voeg("nl", `${m} minuten extra speeltijd!`, "zinnetjes");
  voeg("es", "¡Tu álbum está lleno!", "zinnetjes");
  for (const m of new Set([5, 10, 15, 20, 30, BONUS_MINUTEN])) voeg("es", `¡Tu álbum está lleno! ${m} minutos más de juegos.`, "zinnetjes");

  // 3. Lettergrepen bij hakken en plakken (worden los voorgelezen)
  for (const n of NIVEAUS) for (const i of n.items) if (!n.zin && i.hak) for (const d of hakNL(i)) voeg("nl", d, "lettergrepen");
  for (const n of NIVELES_ES) for (const i of n.items) if (!n.zin) for (const d of silabasES(i.nl)) if (d !== " ") voeg("es", d, "lettergrepen");
  for (const w of ES_WOORDEN) for (const d of silabasES(w.es)) if (d !== " ") voeg("es", d, "lettergrepen");

  // 4. Rekenen: tafels en tellen
  for (let t = 0; t <= 10; t++) for (let s = 0; s <= 10; s++) voeg("es", `${s} por ${t}, ${s * t}`, "rekenen");
  for (let k = 0; k < 3000; k++) {
    const q = maakTelvraag(10);
    voeg("es", `¿${q.ding.m ? "Cuántos" : "Cuántas"} ${q.ding.es} ves?`, "rekenen");
    voeg("es", q.uitleg.es, "rekenen");
  }

  // Klokkijken: tijden op 5 minuten, "Het is …" en de vragen (Nederlands en Spaans)
  for (const t of klokTeksten()) voeg(t.taal, t.tekst, "klok");

  // 5. Zinnen en raadsels
  for (const n of NIVEAUS) for (const i of n.items) if (n.zin) voeg("nl", i.nl, "zinnen");
  for (const n of NIVELES_ES) for (const i of n.items) if (n.zin) voeg("es", i.nl, "zinnen");
  for (const t of lectura) voeg("es", t, "lectura zinnen");

  // 6. Uitleg bij sommen (veel tekst, dus als laatste). Niveau 5 en 7 (tot 100) hebben
  // duizenden verschillende sommen; die blijft de browser voorlezen.
  if (metSommen) {
    for (const nr of [1, 2, 3, 4, 6, 8, 9]) {
      const per = [];
      for (let k = 0; k < 20000; k++) per.push(maakSom(nr).uitleg.es);
      [...new Set(per)].sort().forEach((t) => voeg("es", t, `sommen ${nr}`));
    }
  }
  return uit;
}
