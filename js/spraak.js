// Laat de browser een woord voorlezen (Web Speech API, geen account nodig).

export function kanSpreken() {
  return "speechSynthesis" in window;
}

export function spreek(tekst, taal = "nl-NL") {
  if (!kanSpreken()) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(tekst);
  u.lang = taal;
  u.rate = 0.85;
  const stem = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(taal.slice(0, 2)));
  if (stem) u.voice = stem;
  speechSynthesis.speak(u);
}
