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
