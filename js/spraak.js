// Voorlezen. Eerst een opgenomen menselijke stem (geluid/, gemaakt met ElevenLabs door
// gereedschap/maak-stemmen.mjs). Staat een tekst daar niet bij, of lukt afspelen niet,
// dan leest de browser hem zelf voor (Web Speech API, geen account nodig).

const lijstBelofte = fetch("geluid/lijst.json")
  .then((r) => (r.ok ? r.json() : null))
  .catch(() => null);
let lijst = null;
lijstBelofte.then((l) => (lijst = l));

// Het geluidsbestand bij een tekst, of null.
function bestand(tekst, taal) {
  const t = String(tekst).trim();
  const e = lijst?.[taal.slice(0, 2)]?.[t];
  return e ? `geluid/${e.f}` : null;
}

export function kanSpreken() {
  return "speechSynthesis" in window || !!lijst;
}

let speler = null; // het geluid dat nu klinkt
let beurt = 0; // elke nieuwe opdracht verhoogt dit, zodat oude reeksen stoppen
let herhaalTimer = null;
let afmaken = null; // meldt het geluid dat nu klinkt als klaar (ook als het wordt afgebroken)
let bezig = Promise.resolve(); // klaar als het laatste voorlezen helemaal is uitgesproken

function stop() {
  beurt++;
  clearTimeout(herhaalTimer);
  const f = afmaken;
  afmaken = null;
  f?.();
  if (speler) {
    speler.pause();
    speler = null;
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

// Browserstem. Belofte die klaar is als de tekst is uitgesproken (of na een veiligheidstijd).
function browserZeg(tekst, taal) {
  return new Promise((klaar) => {
    if (!("speechSynthesis" in window)) return klaar();
    const u = new SpeechSynthesisUtterance(tekst);
    u.lang = taal;
    u.rate = 0.85;
    const stem = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(taal.slice(0, 2)));
    if (stem) u.voice = stem;
    const t = setTimeout(klaar, 1500 + tekst.length * 120);
    u.onend = u.onerror = () => { clearTimeout(t); klaar(); };
    speechSynthesis.speak(u);
  });
}

// Eén stukje: opgenomen stem als die er is, anders de browser.
function zeg(tekst, taal, mijnBeurt) {
  if (mijnBeurt !== beurt) return Promise.resolve();
  const url = bestand(tekst, taal);
  if (!url) return browserZeg(tekst, taal);
  return new Promise((klaar) => {
    const a = new Audio(url);
    speler = a;
    let klaarGemeld = false;
    const einde = () => { if (!klaarGemeld) { klaarGemeld = true; if (afmaken === einde) afmaken = null; klaar(); } };
    afmaken = einde;
    a.onended = einde;
    a.onerror = () => (mijnBeurt === beurt ? browserZeg(tekst, taal).then(einde) : einde());
    a.play().catch(() => (mijnBeurt === beurt ? browserZeg(tekst, taal).then(einde) : einde()));
  });
}

export function spreek(tekst, taal = "nl-NL") {
  stop();
  bezig = zeg(tekst, taal, beurt);
  return bezig;
}

// Wacht tot wat nu wordt voorgelezen klaar is, en daarna nog `pauzeMs`.
// Zo gaat een oefening pas door als het kind het woord helemaal heeft gehoord.
// Nooit langer dan `maxMs`, voor het geval een geluid blijft hangen.
export function wachtOpStem(pauzeMs = 500, maxMs = 8000) {
  const veilig = new Promise((k) => setTimeout(k, maxMs));
  return Promise.race([bezig, veilig]).then(() => new Promise((k) => setTimeout(k, pauzeMs)));
}

// Lees meerdere stukjes achter elkaar voor, elk in zijn eigen taal.
// Bijvoorbeeld eerst Nederlands en dan Spaans: [["Hoeveel zie je?", "nl-NL"], ["¿Cuántos ves?", "es-ES"]]
export function spreekReeks(stukken) {
  stop();
  const mijnBeurt = beurt;
  bezig = (async () => {
    for (const [tekst, taal] of stukken) {
      if (mijnBeurt !== beurt) return;
      await zeg(tekst, taal, mijnBeurt);
    }
  })();
  return bezig;
}

// Zeg een woord, wacht even en zeg het nog een keer: "kat … kat".
export async function spreekTweeKeer(tekst, pauzeMs = 1500, taal = "nl-NL") {
  stop();
  const mijnBeurt = beurt;
  await zeg(tekst, taal, mijnBeurt);
  if (mijnBeurt !== beurt) return;
  herhaalTimer = setTimeout(() => zeg(tekst, taal, mijnBeurt), pauzeMs);
}
