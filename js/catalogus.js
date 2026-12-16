// Overzicht van alle vakken en spellen in Leren, zonder schermen of spelcode.
// Gebruikt door het scherm Leerstof per kind, in Leren zelf en in Beheer op familie.vandokkumburg.com
// (die laadt /leren/js/leerstof-beheer.js). `voor` zegt bij welke fase een spel hoort:
// "jong" (Beginner: groep 1-2, Infantil), "groot" (Gevorderd: groep 3 en hoger) of "beide".
// Nieuw spel in VAKKEN (js/app.js)? Zet het hier ook bij, anders ziet een kind met een fase het niet.
import { NIVEAUS, NIVELES_ES } from "./woorden.js";
import { REKEN_NIVEAUS } from "./rekenen.js";

const lees = (lijst) => lijst.map((n) => ({ nr: n.nr, label: `${n.groep} · ${n.naam}`, uitleg: n.uitleg }));

export const NIVEAULIJSTEN = {
  lees: lees(NIVEAUS),
  leer: lees(NIVELES_ES),
  sommen: REKEN_NIVEAUS.map((n) => ({ nr: n.nr, label: `${n.groep} · ${n.curso} · ${n.naam}`, uitleg: n.es })),
};

const s = (id, icoon, titel, voor) => ({ id, icoon, titel, voor, niveaus: NIVEAULIJSTEN[id] || null });

export const CATALOGUS = [
  { id: "nl", icoon: "🇳🇱", titel: "Nederlands", spellen: [
    s("lees", "📖", "Lees het woord", "groot"),
    s("klank", "🔤", "Klankenspel", "jong"),
    s("nl-overtrekken", "✏️", "Letters overtrekken", "jong"),
  ] },
  { id: "es", icoon: "🇪🇸", titel: "Spaans", spellen: [
    s("es-infantil", "🐣", "Mis primeras letras", "jong"),
    s("es-lectura", "📚", "Aprende a leer", "groot"),
    s("leer", "📖", "Leer la palabra", "groot"),
    s("silabas", "🔤", "Sílabas", "jong"),
    s("silabario", "🔠", "MA ME MI MO MU", "jong"),
    s("palmadas", "👏", "Palmadas", "jong"),
    s("es-overtrekken", "✏️", "Letras", "jong"),
    s("es-woordjes", "🗣️", "Woordjes", "beide"),
  ] },
  { id: "reken", icoon: "🔢", titel: "Rekenen", spellen: [
    s("tellen", "🍎", "Tellen", "jong"),
    s("sommen", "➕", "Sommen", "groot"),
    s("tafels", "✖️", "Tafels", "groot"),
    s("telraam", "🧮", "Telraam", "beide"),
    s("cijferen", "🧾", "Onder elkaar", "groot"),
    s("klok", "🕰️", "Klokkijken", "beide"),
    s("rekenrace", "🏁", "Rekenrace", "groot"),
    s("rekenmachine", "➗", "Rekenmachine", "groot"),
  ] },
];

export const VOOR = Object.fromEntries(CATALOGUS.flatMap((v) => v.spellen.map((sp) => [sp.id, sp.voor])));
