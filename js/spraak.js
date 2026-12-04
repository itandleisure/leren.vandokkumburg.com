// Laat de browser een woord voorlezen (Web Speech API, geen account nodig).

export function kanSpreken() {
  return "speechSynthesis" in window;
}

let herhaalTimer = null;

export function spreek(tekst, taal = "nl-NL") {
  if (!kanSpreken()) return;
  clearTimeout(herhaalTimer);
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(tekst);
  u.lang = taal;
  u.rate = 0.85;
  const stem = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(taal.slice(0, 2)));
  if (stem) u.voice = stem;
  speechSynthesis.speak(u);
}

// Lees meerdere stukjes achter elkaar voor, elk in zijn eigen taal.
// Bijvoorbeeld eerst Nederlands en dan Spaans: [["Hoeveel zie je?", "nl-NL"], ["¿Cuántos ves?", "es-ES"]]
export function spreekReeks(stukken) {
  if (!kanSpreken()) return;
  clearTimeout(herhaalTimer);
  speechSynthesis.cancel();
  const stemmen = speechSynthesis.getVoices();
  for (const [tekst, taal] of stukken) {
    const u = new SpeechSynthesisUtterance(tekst);
    u.lang = taal;
    u.rate = 0.85;
    const stem = stemmen.find((v) => v.lang.toLowerCase().startsWith(taal.slice(0, 2)));
    if (stem) u.voice = stem;
    speechSynthesis.speak(u);
  }
}

// Zeg een woord, wacht even en zeg het nog een keer: "kat … kat".
export function spreekTweeKeer(tekst, pauzeMs = 1500, taal = "nl-NL") {
  if (!kanSpreken()) return;
  spreek(tekst, taal);
  // wachten tot het eerste woord klaar is (max. 2 s), dan de pauze, dan nog een keer
  const start = Date.now();
  const wacht = () => {
    if (speechSynthesis.speaking && Date.now() - start < 2000) {
      herhaalTimer = setTimeout(wacht, 100);
    } else {
      herhaalTimer = setTimeout(() => {
        const u = new SpeechSynthesisUtterance(tekst);
        u.lang = taal;
        u.rate = 0.85;
        const stem = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(taal.slice(0, 2)));
        if (stem) u.voice = stem;
        speechSynthesis.speak(u);
      }, pauzeMs);
    }
  };
  herhaalTimer = setTimeout(wacht, 300);
}

// ---------- zelf inspreken: het kind zegt het woord, de browser luistert mee ----------
// Spraakherkenning van de browser (Chrome, Edge, Safari op iPhone/iPad). Firefox kan het niet;
// dan blijft de 🎤-knop weg.
const Herkenning = window.SpeechRecognition || window.webkitSpeechRecognition;

// Firefox heeft de knop soms wel (SpeechRecognition bestaat), maar er luistert niks achter.
const isFirefox = /firefox|fxios/i.test(navigator.userAgent || "");

export function kanLuisteren() {
  return !!Herkenning && !isFirefox;
}

// Kleine letters, zonder accenten en leestekens: "¡El Pingüino!" → "el pinguino".
export function kaal(tekst) {
  return String(tekst)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9ñ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function afstand(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let vorige = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, vorige + (a[i - 1] === b[j - 1] ? 0 : 1));
      vorige = tmp;
    }
  }
  return d[b.length];
}

// Klanken die bij spraakherkenning vaak door elkaar lopen gelijk maken, zodat "bet" voor "bed"
// en "fos" voor "vos" ook goed is. Alleen voor de vergelijking, het kind ziet gewoon wat er gehoord is.
function klank(t, taal) {
  if (taal.startsWith("es")) return t.replace(/v/g, "b").replace(/z/g, "s").replace(/ll/g, "y").replace(/h/g, "");
  return t
    .replace(/ij/g, "ei").replace(/y/g, "ei").replace(/au/g, "ou")
    .replace(/dt\b/g, "t").replace(/d\b/g, "t")
    .replace(/v/g, "f").replace(/z/g, "s").replace(/ch/g, "g").replace(/ck/g, "k").replace(/c/g, "k");
}

// Lijkt wat de browser hoorde genoeg op het woord? Een klein foutje mag (de herkenning is niet
// perfect bij kinderstemmen). Eerst wordt op klank vergeleken (bed = bet, vos = fos).
export function lijktOp(gehoord, woord, taal = "nl-NL") {
  const w = klank(kaal(woord), taal);
  const g = klank(kaal(gehoord), taal);
  if (!w || !g) return false;
  if (g === w) return true;
  const losseWoorden = w.split(" ").length;
  const stukjes = g.split(" ");
  const mag = w.length >= 8 ? 2 : w.length >= 4 ? 1 : 0;
  // Het woord mag ergens in wat er gezegd is staan ("de kat", "el gato").
  for (let i = 0; i + losseWoorden <= stukjes.length; i++) {
    const stuk = stukjes.slice(i, i + losseWoorden).join(" ");
    if (stuk === w) return true;
    if (mag && afstand(stuk, w) <= mag) return true;
  }
  // Soms plakt de herkenning woorden aan elkaar of juist los ("pez globo" / "pezglobo").
  if (g.replace(/ /g, "") === w.replace(/ /g, "")) return true;
  return false;
}

const FOUTEN = {
  "not-allowed": "geen-toegang",
  "service-not-allowed": "geen-dienst",
  "audio-capture": "geen-microfoon",
  network: "geen-internet",
  "no-speech": "stil",
  "language-not-supported": "geen-taal",
};

let lopend = null;

// Luister één keer. Geeft { goed, gehoord, gehoordAlles, fout } terug.
// `bij(stap, tekst)` laat tussendoor zien wat er gebeurt: "aan" (microfoon staat aan),
// "geluid" (er wordt iets gezegd), "tussen" (wat er tot nu toe verstaan is).
// fout: "geen-toegang", "geen-dienst", "geen-microfoon", "geen-internet", "stil", "geen-taal", "kan-niet".
export function luister(woord, taal = "nl-NL", bij = () => {}) {
  return new Promise((klaar) => {
    if (!Herkenning) return klaar({ goed: false, gehoord: "", fout: "kan-niet" });
    if (kanSpreken()) speechSynthesis.cancel(); // anders hoort hij de voorleesstem
    try { lopend?.abort(); } catch {}
    const h = new Herkenning();
    lopend = h;
    h.lang = taal;
    h.interimResults = true;
    h.continuous = false;
    h.maxAlternatives = 5;
    let uitkomst = { goed: false, gehoord: "" };
    let laatsteTussen = "";
    let klaarGemeld = false;
    const einde = () => {
      if (klaarGemeld) return;
      klaarGemeld = true;
      clearTimeout(noodrem);
      if (lopend === h) lopend = null;
      // Alleen tussenresultaten (gebeurt op iPhone): die ook nakijken.
      if (!uitkomst.gehoord && !uitkomst.fout && laatsteTussen)
        uitkomst = { goed: lijktOp(laatsteTussen, woord, taal), gehoord: laatsteTussen };
      klaar(uitkomst);
    };
    // Nooit langer dan 8 seconden blijven hangen op "ik luister".
    const noodrem = setTimeout(() => {
      try { h.stop(); } catch {}
      setTimeout(einde, 800);
    }, 8000);
    h.onaudiostart = () => bij("aan");
    h.onspeechstart = () => bij("geluid");
    h.onresult = (e) => {
      for (let i = e.resultIndex ?? 0; i < e.results.length; i++) {
        const r = e.results[i];
        const opties = Array.from(r).map((a) => a.transcript);
        if (!r.isFinal) {
          laatsteTussen = opties[0] || laatsteTussen;
          bij("tussen", laatsteTussen);
          // Al goed? Dan meteen klaar, niet wachten tot de browser stopt.
          if (lijktOp(laatsteTussen, woord, taal)) {
            uitkomst = { goed: true, gehoord: laatsteTussen };
            try { h.stop(); } catch {}
          }
          continue;
        }
        const raak = opties.find((t) => lijktOp(t, woord, taal));
        uitkomst = { goed: !!raak, gehoord: raak || opties[0] || "", gehoordAlles: opties };
      }
    };
    h.onerror = (e) => {
      if (uitkomst.goed) return;
      uitkomst = { ...uitkomst, fout: FOUTEN[e.error] || e.error || "kan-niet" };
    };
    h.onend = einde;
    try {
      h.start();
    } catch {
      uitkomst = { goed: false, gehoord: "", fout: "kan-niet" };
      einde();
    }
  });
}

export function stopLuisteren() {
  try { lopend?.abort(); } catch {}
  lopend = null;
}
