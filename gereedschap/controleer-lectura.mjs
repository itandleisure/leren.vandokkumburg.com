// Controleert of elke les van Aprende a leer (js/lectura.js) alleen letters gebruikt
// die het kind al gehad heeft, en of de woorden echt de nieuwe letter bevatten.
// Gebruik: node gereedschap/controleer-lectura.mjs
import { LECCIONES, onbekend, grafemas, deel } from "../js/lectura.js";

let fouten = 0;
const meld = (nr, wat, tekst, mis) => { fouten++; console.log(`les ${nr} ${wat}: "${tekst}" mist ${mis.join(", ")}`); };
for (const l of LECCIONES) {
  for (const x of l.palabras || []) {
    const { t } = deel(x);
    const mis = onbekend(t, l.nr);
    if (mis.length) meld(l.nr, "woord", t, mis);
    if (l.claves.length && !l.claves.some((k) => grafemas(t).has(k))) { fouten++; console.log(`les ${l.nr} woord "${t}" heeft de nieuwe letter niet`); }
  }
  for (const x of l.frases || []) { const { t } = deel(x); const mis = onbekend(t, l.nr); if (mis.length) meld(l.nr, "zin", t, mis); }
  if (l.cuento) {
    const c = l.cuento;
    for (const t of [c.titulo, ...c.lineas, ...(c.preguntas || []).map((p) => p[0])]) { const mis = onbekend(t, l.nr); if (mis.length) meld(l.nr, "verhaal", t, mis); }
  }
  const emo = (l.frases || []).map(deel).filter((d) => d.e).length;
  if (l.frases && emo < 3) console.log(`(les ${l.nr}: ${emo} zinnen met plaatje)`);
}
console.log(fouten ? `\n${fouten} problemen` : "Alles leesbaar ✔");
process.exit(fouten ? 1 : 0);
