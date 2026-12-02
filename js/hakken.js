// Hakken en plakken: een woord in stukjes knippen en weer aan elkaar plakken.
// Nederlands: korte woorden in klanken (m-aa-n), lange woorden in klankgroepen (ap-pel).
// Spaans: in lettergrepen (Eu-ro-pa).

// ---------- Nederlands ----------
// Klanken van meer letters, langste eerst.
const NL_KLANKEN = ["eeuw", "ieuw", "aai", "ooi", "oei", "auw", "ouw", "aa", "ee", "oo", "uu", "oe", "ie", "eu", "ui", "ei", "ij", "ou", "au", "ng", "ch"];

export function klankenNL(woord) {
  const delen = [];
  let i = 0;
  const w = woord.toLowerCase();
  while (i < w.length) {
    const k = NL_KLANKEN.find((x) => w.startsWith(x, i));
    const stuk = k ? woord.slice(i, i + k.length) : woord[i];
    delen.push(stuk);
    i += stuk.length;
  }
  return delen;
}

// Item kan zelf een indeling hebben (hak: "ap-pel"); anders in klanken.
export function hakNL(item) {
  if (item.hak) return item.hak.split("-");
  return klankenNL(item.nl);
}

// ---------- Spaans ----------
const KLINKER = /[aeiouáéíóúü]/i;
const STERK = /[aeoáéíóú]/i; // í en ú met accent tellen als sterk (hiaat)
const ONSCHEIDBAAR = ["pl", "bl", "cl", "gl", "fl", "pr", "br", "cr", "gr", "fr", "dr", "tr"];

// Splits in klanken-eenheden: medeklinkers (ch, ll, rr, qu, gu+e/i als één) en klinkers.
function eenheden(w) {
  const u = [];
  let i = 0;
  const l = w.toLowerCase();
  while (i < w.length) {
    const twee = l.slice(i, i + 2);
    if (["ch", "ll", "rr"].includes(twee)) { u.push({ t: w.slice(i, i + 2), k: false }); i += 2; continue; }
    if ((twee === "qu" || twee === "gu") && /[eiéí]/.test(l[i + 2] || "")) { u.push({ t: w.slice(i, i + 2), k: false }); i += 2; continue; }
    const c = l[i];
    const isY = c === "y" && i === w.length - 1; // y aan het eind klinkt als i
    u.push({ t: w[i], k: KLINKER.test(c) || isY });
    i++;
  }
  return u;
}

function lettergrepenWoord(w) {
  const u = eenheden(w);
  // klinkers samenvoegen tot kernen (tweeklank) of splitsen (twee sterke klinkers)
  const kernen = []; // [start, eind] indexen in u
  for (let i = 0; i < u.length; i++) {
    if (!u[i].k) continue;
    const vorige = kernen[kernen.length - 1];
    if (vorige && vorige[1] === i - 1) {
      const a = u[i - 1].t, b = u[i].t;
      if (!(STERK.test(a) && STERK.test(b))) { vorige[1] = i; continue; }
    }
    kernen.push([i, i]);
  }
  if (kernen.length <= 1) return [w];
  // medeklinkers tussen twee kernen verdelen
  const grenzen = [];
  for (let n = 0; n < kernen.length - 1; n++) {
    const van = kernen[n][1] + 1, tot = kernen[n + 1][0]; // medeklinkers u[van..tot-1]
    const m = tot - van;
    let grens;
    if (m <= 1) grens = van;
    else {
      const laatsteTwee = (u[tot - 2].t + u[tot - 1].t).toLowerCase();
      grens = ONSCHEIDBAAR.includes(laatsteTwee) ? tot - 2 : tot - 1;
    }
    grenzen.push(grens);
  }
  const delen = [];
  let start = 0;
  for (const g of grenzen) {
    delen.push(u.slice(start, g).map((x) => x.t).join(""));
    start = g;
  }
  delen.push(u.slice(start).map((x) => x.t).join(""));
  return delen;
}

// Zinnetjes en woordgroepen ("muñeco de nieve"): per woord, met een spatie ertussen.
export function silabasES(tekst) {
  const woorden = tekst.split(" ");
  const delen = [];
  woorden.forEach((w, i) => {
    delen.push(...lettergrepenWoord(w));
    if (i < woorden.length - 1) delen.push(" ");
  });
  return delen;
}
