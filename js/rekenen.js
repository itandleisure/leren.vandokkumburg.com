// Rekenen: sommen maken met korte uitleg in het Nederlands én het Spaans.
// Alleen logica (geen schermen), zodat het los te testen is.

const r = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const schud = (a) => [...a].sort(() => Math.random() - 0.5);

export const GETAL_NL = ["nul", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien"];
export const GETAL_ES = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"];

// "son" in het Spaans, behalve bij 1: "es".
const son = (n) => (n === 1 ? "es" : "son");

export const REKEN_NIVEAUS = [
  { nr: 1, groep: "groep 3", curso: "1º", naam: "Plus tot 10", es: "Sumas hasta 10" },
  { nr: 2, groep: "groep 3", curso: "1º", naam: "Min tot 10", es: "Restas hasta 10" },
  { nr: 3, groep: "groep 3", curso: "1º", naam: "Plus en min tot 20", es: "Sumas y restas hasta 20" },
  { nr: 4, groep: "groep 3-4", curso: "1º-2º", naam: "Tot 20, over de 10 heen", es: "Hasta 20, pasando la decena" },
  { nr: 5, groep: "groep 4", curso: "2º", naam: "Plus en min tot 100", es: "Sumas y restas hasta 100" },
  { nr: 6, groep: "groep 4", curso: "2º", naam: "Tafels van 1, 2, 5 en 10", es: "Tablas del 1, 2, 5 y 10" },
  { nr: 7, groep: "groep 4-5", curso: "2º-3º", naam: "Tot 100, over het tiental", es: "Hasta 100, llevando" },
  { nr: 8, groep: "groep 5", curso: "3º", naam: "Alle tafels", es: "Todas las tablas" },
  { nr: 9, groep: "groep 6", curso: "4º", naam: "Deelsommen", es: "Divisiones" },
];

// Startniveau op leeftijd, bewust aan de makkelijke kant.
export function startNiveau(leeftijd) {
  if (leeftijd >= 9) return 4;
  if (leeftijd >= 8) return 3;
  if (leeftijd >= 7) return 2;
  return 1;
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

function plusUitleg(a, b, c) {
  const [groot, klein] = a >= b ? [a, b] : [b, a];
  if (c <= 20 && groot < 10 && c > 10) {
    // over de 10 heen: eerst naar 10
    const naar10 = 10 - groot;
    return {
      nl: `${a} plus ${b} is ${c}. Eerst naar 10: ${groot} + ${naar10} = 10. Dan nog ${klein - naar10} erbij: 10 + ${klein - naar10} = ${c}.`,
      es: `${a} más ${b} ${son(c)} ${c}. Primero hasta 10: ${groot} + ${naar10} = 10. Luego ${klein - naar10} más: 10 + ${klein - naar10} = ${c}.`,
    };
  }
  if (c > 20) {
    const tien = Math.floor(b / 10) * 10, een = b % 10;
    const tussen = a + tien;
    return {
      nl: `${a} plus ${b} is ${c}. Eerst de tientallen: ${a} + ${tien} = ${tussen}. Dan de eenheden: ${tussen} + ${een} = ${c}.`,
      es: `${a} más ${b} ${son(c)} ${c}. Primero las decenas: ${a} + ${tien} = ${tussen}. Luego las unidades: ${tussen} + ${een} = ${c}.`,
    };
  }
  return {
    nl: `${a} plus ${b} is ${c}. Begin bij ${groot} en tel er ${klein} bij.`,
    es: `${a} más ${b} ${son(c)} ${c}. Empieza en ${groot} y cuenta ${klein} más.`,
  };
}

function minUitleg(a, b, c) {
  if (a > 10 && a <= 20 && c < 10) {
    // over de 10 heen: eerst terug naar 10
    const naar10 = a - 10;
    return {
      nl: `${a} min ${b} is ${c}. Eerst terug naar 10: ${a} − ${naar10} = 10. Dan nog ${b - naar10} eraf: 10 − ${b - naar10} = ${c}.`,
      es: `${a} menos ${b} ${son(c)} ${c}. Primero hasta 10: ${a} − ${naar10} = 10. Luego quitas ${b - naar10} más: 10 − ${b - naar10} = ${c}.`,
    };
  }
  if (a > 20) {
    const tien = Math.floor(b / 10) * 10, een = b % 10;
    const tussen = a - tien;
    return {
      nl: `${a} min ${b} is ${c}. Eerst de tientallen eraf: ${a} − ${tien} = ${tussen}. Dan de eenheden: ${tussen} − ${een} = ${c}.`,
      es: `${a} menos ${b} ${son(c)} ${c}. Primero quitas las decenas: ${a} − ${tien} = ${tussen}. Luego las unidades: ${tussen} − ${een} = ${c}.`,
    };
  }
  return {
    nl: `${a} min ${b} is ${c}. Je hebt ${a} en haalt er ${b} weg. Dan ${c === 1 ? "blijft" : "blijven"} er ${c} over.`,
    es: `${a} menos ${b} ${son(c)} ${c}. Tienes ${a} y quitas ${b}. Te ${c === 1 ? "queda" : "quedan"} ${c}.`,
  };
}

export function maakSom(nr) {
  let a, b, c, teken, uitleg, beeld = "";
  const kies = (...soorten) => soorten[r(0, soorten.length - 1)];

  if (nr === 1) {
    // plus tot 10
    c = r(2, 10); a = r(1, c - 1); b = c - a; teken = "+";
  } else if (nr === 2) {
    // min tot 10
    a = r(2, 10); b = r(1, a - 1); c = a - b; teken = "−";
  } else if (nr === 3) {
    // tot 20 zonder over de 10: 12 + 5, 17 − 4
    if (kies("plus", "min") === "plus") {
      a = r(10, 18); b = r(1, 19 - a); c = a + b; teken = "+";
    } else {
      a = r(11, 19); b = r(1, a - 10); c = a - b; teken = "−";
    }
  } else if (nr === 4) {
    // tot 20 over de 10: 8 + 5, 13 − 6
    if (kies("plus", "min") === "plus") {
      a = r(2, 9); b = r(11 - a, 9); c = a + b; teken = "+";
    } else {
      a = r(11, 18); b = r(a - 9, 9); c = a - b; teken = "−";
    }
  } else if (nr === 5) {
    // tot 100 zonder over het tiental: 34 + 25, 67 − 23
    if (kies("plus", "min") === "plus") {
      const ae = r(0, 8), be = r(0, 9 - ae);
      a = r(1, 6) * 10 + ae; b = r(1, 9 - Math.floor(a / 10)) * 10 + be; c = a + b; teken = "+";
    } else {
      a = r(3, 9) * 10 + r(1, 9); const at = Math.floor(a / 10), ae = a % 10;
      b = r(1, at - 1) * 10 + r(0, ae); c = a - b; teken = "−";
    }
  } else if (nr === 6) {
    // tafels van 1, 2, 5, 10
    a = r(1, 10); b = kies(1, 2, 5, 10); c = a * b; teken = "×";
  } else if (nr === 7) {
    // tot 100 over het tiental: 38 + 47, 62 − 27
    if (kies("plus", "min") === "plus") {
      const ae = r(2, 9), be = r(11 - ae, 9);
      a = r(1, 6) * 10 + ae; b = r(1, 8 - Math.floor(a / 10)) * 10 + be; c = a + b; teken = "+";
      if (c > 99) { b -= 10; c -= 10; }
    } else {
      const ae = r(0, 8), be = r(ae + 1, 9);
      a = r(3, 9) * 10 + ae; b = r(1, Math.floor(a / 10) - 1) * 10 + be; c = a - b; teken = "−";
    }
  } else if (nr === 8) {
    // alle tafels
    a = r(1, 10); b = r(2, 10); c = a * b; teken = "×";
  } else {
    // deeltafels zonder rest
    c = r(1, 10); b = r(2, 10); a = b * c; teken = "÷";
  }

  if (teken === "+") {
    uitleg = plusUitleg(a, b, c);
    if (c <= 20) beeld = `${bolletjes(a)} <b>+</b> ${bolletjes(b, "tweede")}`;
  } else if (teken === "−") {
    uitleg = minUitleg(a, b, c);
    if (a <= 20) beeld = `${bolletjes(c)}${bolletjes(b, "weg")}`;
  } else if (teken === "×") {
    uitleg = {
      nl: `${a} keer ${b} is ${c}: ${a} ${a === 1 ? "groepje" : "groepjes"} van ${b}.`,
      es: `${a} por ${b} ${son(c)} ${c}: ${a} ${a === 1 ? "grupo" : "grupos"} de ${b}.`,
    };
    if (a >= 2 && a <= 5) {
      const reeks = Array(a).fill(b).join(" + ");
      uitleg.nl += ` Dat is ${reeks}.`;
      uitleg.es += ` Es ${reeks}.`;
    }
    if (c <= 40) beeld = Array(a).fill(bolletjes(b)).join(" ");
  } else {
    uitleg = {
      nl: `${a} gedeeld door ${b} is ${c}. Verdeel ${a} eerlijk over ${b} groepjes: elk groepje krijgt ${c}. Want ${b} × ${c} = ${a}.`,
      es: `${a} entre ${b} ${son(c)} ${c}. Reparte ${a} entre ${b} grupos: cada grupo recibe ${c}. Porque ${b} × ${c} = ${a}.`,
    };
    if (a <= 40) beeld = Array(b).fill(bolletjes(c)).join(" ");
  }
  // telraam als hulp bij plus en min: 2 rijen (tot 20) of 10 rijen (tot 100)
  const telraam = teken === "+" || teken === "−" ? (Math.max(a, c) > 20 ? 10 : 2) : 0;
  return { som: `${a} ${teken} ${b}`, antwoord: c, opties: maakOpties(c), uitleg, beeld, telraam };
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

// Tafels op volgorde (0×t, 1×t … 10×t): drie keuzes, het goede antwoord plus
// twee die er logisch naast liggen (een stapje van de tafel ernaast of net ernaast).
export function tafelOpties(i, t) {
  const antwoord = i * t;
  const kandidaten = schud([antwoord + t, antwoord - t, antwoord + 1, antwoord - 1, antwoord + 2, antwoord + 10, (i + 1) * (t + 1)]);
  const set = new Set([antwoord]);
  for (const k of kandidaten) if (k >= 0 && set.size < 3) set.add(k);
  for (let k = 1; set.size < 3; k++) set.add(antwoord + k);
  return schud([...set]);
}
