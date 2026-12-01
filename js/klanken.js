// Woorden voor het klankenspel, gegroepeerd per beginklank.
// Kleine letters, zoals op school. Alleen woorden waarvan de eerste klank
// duidelijk is (geen "ei", "ij", "ui" of "sch" aan het begin).

export const KLANKEN = {
  m: [{ w: "maan", p: "🌙" }, { w: "muis", p: "🐭" }, { w: "melk", p: "🥛" }, { w: "mier", p: "🐜" }],
  s: [{ w: "sok", p: "🧦" }, { w: "ster", p: "⭐" }, { w: "slak", p: "🐌" }, { w: "slang", p: "🐍" }],
  v: [{ w: "vis", p: "🐟" }, { w: "vogel", p: "🐦" }, { w: "vos", p: "🦊" }, { w: "vlinder", p: "🦋" }],
  r: [{ w: "raket", p: "🚀" }, { w: "roos", p: "🌹" }, { w: "rups", p: "🐛" }, { w: "regenboog", p: "🌈" }],
  a: [{ w: "aap", p: "🐒" }, { w: "appel", p: "🍎" }, { w: "auto", p: "🚗" }],
  o: [{ w: "olifant", p: "🐘" }, { w: "oog", p: "👁️" }, { w: "oor", p: "👂" }],
  k: [{ w: "kat", p: "🐈" }, { w: "koe", p: "🐄" }, { w: "kip", p: "🐔" }, { w: "kaas", p: "🧀" }],
  h: [{ w: "hond", p: "🐕" }, { w: "huis", p: "🏠" }, { w: "hart", p: "❤️" }, { w: "hamer", p: "🔨" }],
  b: [{ w: "boom", p: "🌳" }, { w: "beer", p: "🐻" }, { w: "bus", p: "🚌" }, { w: "banaan", p: "🍌" }],
  p: [{ w: "paard", p: "🐴" }, { w: "peer", p: "🍐" }, { w: "pizza", p: "🍕" }, { w: "pinguïn", p: "🐧" }],
  t: [{ w: "taart", p: "🎂" }, { w: "tomaat", p: "🍅" }, { w: "trein", p: "🚆" }, { w: "tijger", p: "🐯" }],
  d: [{ w: "dolfijn", p: "🐬" }, { w: "draak", p: "🐉" }, { w: "deur", p: "🚪" }],
  l: [{ w: "leeuw", p: "🦁" }, { w: "lepel", p: "🥄" }, { w: "lamp", p: "💡" }],
  z: [{ w: "zon", p: "☀️" }, { w: "zebra", p: "🦓" }, { w: "zee", p: "🌊" }],
};

// Niveau 1: twee keuzes uit letters die makkelijk uit elkaar te houden zijn.
// Niveau 2: drie keuzes uit alle letters, ook lastige paren als b/d en p/b.
export const KLANK_NIVEAUS = [
  { nr: 1, naam: "Twee letters", keuzes: 2, letters: ["m", "s", "v", "r", "a", "o", "k", "h"] },
  { nr: 2, naam: "Drie letters", keuzes: 3, letters: Object.keys(KLANKEN) },
];
