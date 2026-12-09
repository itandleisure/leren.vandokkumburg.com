// Complimentjes die afwisselen, zodat je niet steeds "Goed zo!" hoort (wens van Frans, 9 december 2026).
// Alle zinnetjes staan in gereedschap/teksten.mjs, dus ze worden ingesproken door Daantje (nl) en Lydia (es).
export const LOF = {
  nl: ["Goed zo!", "Super!", "Knap gedaan!", "Helemaal goed!", "Wat goed!", "Top!", "Geweldig!", "Prima!", "Netjes!", "Hoera, goed!"],
  es: ["¡Muy bien!", "¡Genial!", "¡Estupendo!", "¡Perfecto!", "¡Fantástico!", "¡Bravo!", "¡Qué bien!", "¡Excelente!", "¡Así se hace!", "¡Bien hecho!"],
};
const vorige = {};
// lof("nl") of lof("es"): een willekeurig complimentje, nooit twee keer hetzelfde achter elkaar.
export function lof(taal) {
  taal = String(taal).slice(0, 2);
  const lijst = LOF[taal] || LOF.nl;
  let z;
  do z = lijst[Math.floor(Math.random() * lijst.length)]; while (lijst.length > 1 && z === vorige[taal]);
  vorige[taal] = z;
  return z;
}
