// Rekenen: sommen maken met korte uitleg in het Nederlands én het Spaans.
// Alleen logica (geen schermen), zodat het los te testen is.

const r = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const schud = (a) => [...a].sort(() => Math.random() - 0.5);

export const GETAL_NL = ["nul", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien"];
export const GETAL_ES = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"];

// "son" in het Spaans, behalve bij 1: "es".
const son = (n) => (n === 1 ? "es" : "son");

export const REKEN_NIVEAUS = [
  { nr: 1, naam: "Plus tot 10", es: "Sumas hasta 10" },
  { nr: 2, naam: "Min tot 10", es: "Restas hasta 10" },
  { nr: 3, naam: "Plus en min tot 20", es: "Sumas y restas hasta 20" },
  { nr: 4, naam: "Keersommen", es: "Multiplicaciones" },
  { nr: 5, naam: "Deelsommen", es: "Divisiones" },
];

export function startNiveau(leeftijd) {
  return leeftijd >= 9 ? 3 : 1;
}

// Vier antwoordknoppen: het goede antwoord en drie getallen die er dichtbij liggen.
function maakOpties(antwoord) {
  const set = new Set([antwoord]);
  let afstand = 1;
  while (set.size < 4) {
    for (const k of schud([antwoord - afstand, antwoord + afstand])) if (k >= 0 && set.size < 4) set.add(k);
    afstand++;
  }
  return schud([...set]);
}

// Een plaatje met bolletjes, alleen bij kleine getallen.
function bolletjes(n, klasse = "") {
  return `<span class="bolletjes-rij ${klasse}">${"●".repeat(n)}</span>`;
}

export function maakSom(nr) {
  let a, b, c, teken, nl, es, beeld;
  const soort = nr === 3 ? (Math.random() < 0.5 ? "plus" : "min") : { 1: "plus", 2: "min", 4: "keer", 5: "deel" }[nr];
  const max = nr === 3 ? 20 : 10;

  if (soort === "plus") {
    c = r(nr === 3 ? 11 : 2, max);
    a = r(1, c - 1);
    b = c - a;
    teken = "+";
    // tellen vanaf het grootste getal gaat het snelst
    const [groot, klein] = a >= b ? [a, b] : [b, a];
    nl = `${a} plus ${b} is ${c}. Begin bij ${groot} en tel er ${klein} bij.`;
    es = `${a} más ${b} ${son(c)} ${c}. Empieza en ${groot} y cuenta ${klein} más.`;
    beeld = `${bolletjes(a)} <b>+</b> ${bolletjes(b, "tweede")}`;
  } else if (soort === "min") {
    a = r(nr === 3 ? 11 : 2, max);
    b = r(1, a - 1);
    c = a - b;
    teken = "−";
    nl = `${a} min ${b} is ${c}. Je hebt ${a} en haalt er ${b} weg. Dan blijven er ${c} over.`;
    es = `${a} menos ${b} ${son(c)} ${c}. Tienes ${a} y quitas ${b}. Te ${c === 1 ? "queda" : "quedan"} ${c}.`;
    beeld = `${bolletjes(c)}${bolletjes(b, "weg")}`;
  } else if (soort === "keer") {
    a = r(2, 10);
    b = r(1, 10);
    c = a * b;
    teken = "×";
    nl = `${a} keer ${b} is ${c}: ${a} groepjes van ${b}.`;
    es = `${a} por ${b} ${son(c)} ${c}: ${a} grupos de ${b}.`;
    if (a <= 5) {
      const reeks = Array(a).fill(b).join(" + ");
      nl += ` Dat is ${reeks}.`;
      es += ` Es ${reeks}.`;
    }
    beeld = c <= 40 ? Array(a).fill(bolletjes(b)).join(" ") : "";
  } else {
    // delen: altijd zonder rest
    c = r(1, 10); // antwoord
    b = r(2, 10); // deler
    a = b * c;
    teken = "÷";
    nl = `${a} gedeeld door ${b} is ${c}. Verdeel ${a} eerlijk over ${b} groepjes: elk groepje krijgt ${c}. Want ${b} × ${c} = ${a}.`;
    es = `${a} entre ${b} ${son(c)} ${c}. Reparte ${a} entre ${b} grupos: cada grupo recibe ${c}. Porque ${b} × ${c} = ${a}.`;
    beeld = a <= 40 ? Array(b).fill(bolletjes(c)).join(" ") : "";
  }
  return { som: `${a} ${teken} ${b}`, antwoord: c, opties: maakOpties(c), uitleg: { nl, es }, beeld };
}

// Tellen voor de kleintjes: hoeveel zie je er?
const DINGEN = [
  { p: "🍎", nl: "appels", es: "manzanas" },
  { p: "⭐", nl: "sterren", es: "estrellas" },
  { p: "🐟", nl: "visjes", es: "peces", m: true },
  { p: "🎈", nl: "ballonnen", es: "globos", m: true },
  { p: "🐞", nl: "lieveheersbeestjes", es: "mariquitas" },
  { p: "🍓", nl: "aardbeien", es: "fresas" },
  { p: "🚗", nl: "auto's", es: "coches", m: true },
  { p: "🌸", nl: "bloemen", es: "flores" },
];

export function maakTelvraag(max = 10) {
  const n = r(1, max);
  const ding = DINGEN[r(0, DINGEN.length - 1)];
  const opties = new Set([n]);
  while (opties.size < 3) {
    const k = n + r(-2, 2);
    if (k >= 1 && k <= max) opties.add(k);
  }
  const telNl = GETAL_NL.slice(1, n + 1).join(", ");
  const telEs = GETAL_ES.slice(1, n + 1).join(", ");
  return {
    n,
    ding,
    opties: schud([...opties]),
    uitleg: {
      nl: `Tel mee: ${telNl}. Je ziet er ${n}!`,
      es: `Cuenta: ${telEs}. ¡Ves ${n}!`,
    },
  };
}
