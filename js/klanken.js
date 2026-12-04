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

// Spaans voor de kleintjes (Infantil): met welke lettergreep begint het woord?
export const SILABAS = {
  ma: [{ w: "mano", p: "✋" }, { w: "mariposa", p: "🦋" }, { w: "manzana", p: "🍎" }],
  pa: [{ w: "pato", p: "🦆" }, { w: "patata", p: "🥔" }, { w: "paloma", p: "🕊️" }],
  ca: [{ w: "casa", p: "🏠" }, { w: "caballo", p: "🐴" }, { w: "cama", p: "🛏️" }],
  lu: [{ w: "luna", p: "🌙" }],
  so: [{ w: "sopa", p: "🍲" }, { w: "sol", p: "☀️" }],
  ga: [{ w: "gato", p: "🐈" }, { w: "gallina", p: "🐔" }, { w: "gafas", p: "👓" }],
  va: [{ w: "vaca", p: "🐄" }, { w: "vaso", p: "🥛" }],
  pe: [{ w: "pera", p: "🍐" }, { w: "perro", p: "🐕" }, { w: "pez", p: "🐟" }, { w: "pelota", p: "⚽" }],
  mo: [{ w: "mono", p: "🐒" }, { w: "moto", p: "🏍️" }],
  ra: [{ w: "rana", p: "🐸" }, { w: "ratón", p: "🐭" }],
  ta: [{ w: "taza", p: "☕" }, { w: "tarta", p: "🎂" }],
  to: [{ w: "tomate", p: "🍅" }, { w: "toro", p: "🐂" }, { w: "tortuga", p: "🐢" }],
  co: [{ w: "conejo", p: "🐰" }, { w: "coche", p: "🚗" }, { w: "corona", p: "👑" }, { w: "cohete", p: "🚀" }],
  pi: [{ w: "piña", p: "🍍" }, { w: "pizza", p: "🍕" }],
};

export const SILABA_NIVEAUS = [
  { nr: 1, naam: "Dos sílabas", keuzes: 2, letters: ["ma", "pa", "ca", "lu", "so", "ga", "mo", "ra"] },
  { nr: 2, naam: "Tres sílabas", keuzes: 3, letters: ["ma", "pa", "ca", "lu", "so", "ga", "va", "pe", "mo", "ra", "ta", "to", "co", "pi"] },
];

// Silabario (MA ME MI MO MU): per letter de vijf lettergrepen, zoals in Infantil.
// Volgorde zoals de meeste Spaanse scholen: eerst de klinkers, dan m, p, l, s, t, n, d.
// Bij elke lettergreep een bekend woord met plaatje ("mo de mono").
export const SILABARIO = [
  { letra: "", naam: "A E I O U", voorbeelden: { a: ["abeja", "🐝"], e: ["elefante", "🐘"], i: ["imán", "🧲"], o: ["oso", "🐻"], u: ["uva", "🍇"] } },
  { letra: "m", voorbeelden: { ma: ["mano", "✋"], me: ["melón", "🍈"], mi: ["micrófono", "🎤"], mo: ["mono", "🐒"], mu: ["muñeca", "🪆"] } },
  { letra: "p", voorbeelden: { pa: ["pato", "🦆"], pe: ["pera", "🍐"], pi: ["piña", "🍍"], po: ["pollito", "🐤"], pu: ["pulpo", "🐙"] } },
  { letra: "l", voorbeelden: { la: ["lápiz", "✏️"], le: ["león", "🦁"], li: ["limón", "🍋"], lo: ["lobo", "🐺"], lu: ["luna", "🌙"] } },
  { letra: "s", voorbeelden: { sa: ["sapo", "🐸"], se: ["seta", "🍄"], si: ["silla", "🪑"], so: ["sopa", "🍲"], su: ["superhéroe", "🦸"] } },
  { letra: "t", voorbeelden: { ta: ["taza", "☕"], te: ["tetera", "🫖"], ti: ["tigre", "🐅"], to: ["tomate", "🍅"], tu: ["tulipán", "🌷"] } },
  { letra: "n", voorbeelden: { na: ["nariz", "👃"], ne: ["nene", "👶"], ni: ["niño", "🧒"], no: ["noria", "🎡"], nu: ["nube", "☁️"] } },
  { letra: "d", voorbeelden: { da: ["dado", "🎲"], de: ["dedo", "👆"], di: ["dinosaurio", "🦕"], do: ["dónut", "🍩"], du: ["ducha", "🚿"] } },
];
