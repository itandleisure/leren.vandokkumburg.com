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

export function kanLuisteren() {
  return !!Herkenning;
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

// Lijkt wat de browser hoorde genoeg op het woord? Een klein foutje mag (de herkenning is niet
// perfect bij kinderstemmen), maar bij korte woorden (kat, pez) moet het precies kloppen.
export function lijktOp(gehoord, woord) {
  const w = kaal(woord);
  const g = kaal(gehoord);
  if (!w || !g) return false;
  if (g === w) return true;
  const losseWoorden = w.split(" ").length;
  const stukjes = g.split(" ");
  // Het woord mag ergens in wat er gezegd is staan ("de kat", "el gato").
  for (let i = 0; i + losseWoorden <= stukjes.length; i++) {
    const stuk = stukjes.slice(i, i + losseWoorden).join(" ");
    if (stuk === w) return true;
    const mag = w.length >= 8 ? 2 : w.length >= 5 ? 1 : 0;
    if (mag && afstand(stuk, w) <= mag) return true;
  }
  return false;
}

let lopend = null;

// Luister één keer. Geeft { goed, gehoord } terug; gehoord is wat de browser verstond ("" als niets).
// fout: "geen-toegang" als de microfoon niet mag, "kan-niet" als de browser het niet kan.
export function luister(woord, taal = "nl-NL") {
  return new Promise((klaar) => {
    if (!Herkenning) return klaar({ goed: false, gehoord: "", fout: "kan-niet" });
    if (kanSpreken()) speechSynthesis.cancel(); // anders hoort hij de voorleesstem
    try { lopend?.abort(); } catch {}
    const h = new Herkenning();
    lopend = h;
    h.lang = taal;
    h.interimResults = false;
    h.continuous = false;
    h.maxAlternatives = 5;
    let uitkomst = { goed: false, gehoord: "" };
    h.onresult = (e) => {
      const opties = Array.from(e.results[0] || []).map((r) => r.transcript);
      const raak = opties.find((t) => lijktOp(t, woord));
      uitkomst = { goed: !!raak, gehoord: raak || opties[0] || "" };
    };
    h.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") uitkomst = { goed: false, gehoord: "", fout: "geen-toegang" };
    };
    h.onend = () => {
      if (lopend === h) lopend = null;
      klaar(uitkomst);
    };
    try {
      h.start();
    } catch {
      klaar({ goed: false, gehoord: "", fout: "kan-niet" });
    }
  });
}

export function stopLuisteren() {
  try { lopend?.abort(); } catch {}
  lopend = null;
}
