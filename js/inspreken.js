// Proef: het kind zegt het woord hardop en de tablet luistert mee (spraakherkenning
// van de browser). Werkt in Chrome en Edge, en in Safari op iPhone/iPad. Niet in
// elke browser: dan blijft de knop weg.

const Herkenning = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

export function kanLuisteren() {
  return !!Herkenning;
}

// Kleine letters, zonder accenten, leestekens en dubbele spaties.
export function gewoon(t) {
  return String(t || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9ñ ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function afstand(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// Soepel keuren: kinderen spreken niet altijd precies uit, en de herkenning
// hoort soms een woord ernaast ("de maan" voor "maan").
export function lijktOp(gehoord, doel) {
  const g = gewoon(gehoord), w = gewoon(doel);
  if (!g || !w) return false;
  if (g === w) return true;
  const doelWoorden = w.split(" ");
  const gehoordWoorden = g.split(" ");
  if (doelWoorden.length === 1) {
    // één woord: komt het voor, of lijkt een gehoord woord er genoeg op?
    return gehoordWoorden.some((x) => x === w || afstand(x, w) <= Math.max(1, Math.floor(w.length / 4)));
  }
  // zin: genoeg woorden goed (70%)
  const goed = doelWoorden.filter((x) => gehoordWoorden.some((y) => y === x || afstand(x, y) <= Math.floor(x.length / 4))).length;
  return goed / doelWoorden.length >= 0.7;
}

// Luister één keer. Geeft { gelukt, gehoord } terug, of { fout } als het niet ging.
export function luister(doel, taal) {
  return new Promise((klaar) => {
    if (!Herkenning) return klaar({ fout: "geen" });
    const h = new Herkenning();
    h.lang = taal;
    h.interimResults = false;
    h.maxAlternatives = 5;
    h.continuous = false;
    let klaarGemeld = false;
    const meld = (r) => { if (!klaarGemeld) { klaarGemeld = true; klaar(r); } };
    h.onresult = (e) => {
      const opties = [...e.results[0]].map((a) => a.transcript);
      const raak = opties.find((o) => lijktOp(o, doel));
      meld({ gelukt: !!raak, gehoord: raak || opties[0] || "" });
    };
    h.onerror = (e) => meld({ fout: e.error });
    h.onend = () => meld({ fout: "niets" });
    try { h.start(); } catch (e) { meld({ fout: "start" }); }
    setTimeout(() => { try { h.stop(); } catch (e) {} }, 7000);
  });
}
