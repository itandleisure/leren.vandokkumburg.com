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
// Bij elke lettergreep een paar bekende woorden met plaatje ("mo de mono"). Het spel kiest
// elke keer een ander woord, zodat een kind niet twee keer hetzelfde voorbeeld hoort.
// Het eerste woord is het vaste voorbeeld (zoals op de kaartjes van school).
const v = (tekst) => tekst.split(", ").map((x) => x.split(" "));
export const SILABARIO = [
  { letra: "", naam: "A E I O U", voorbeelden: {
    a: v("abeja 🐝, araña 🕷️, avión ✈️, árbol 🌳, ardilla 🐿️, ancla ⚓"),
    e: v("elefante 🐘, estrella ⭐, erizo 🦔, escoba 🧹, espejo 🪞"),
    i: v("imán 🧲, isla 🏝️, iglesia ⛪, iguana 🦎"),
    o: v("oso 🐻, ojo 👁️, oreja 👂, oveja 🐑, ola 🌊"),
    u: v("uva 🍇, uña 💅, unicornio 🦄, uno 1️⃣"),
  } },
  { letra: "m", voorbeelden: {
    ma: v("mano ✋, mapa 🗺️, maleta 🧳, mariposa 🦋, manzana 🍎"),
    me: v("melón 🍈, mesa 🍽️, medusa 🪼, medalla 🏅, melocotón 🍑"),
    mi: v("micrófono 🎤, mitones 🧤, microscopio 🔬, mirar 👀"),
    mo: v("mono 🐒, moto 🏍️, mochila 🎒, mosca 🪰, moneda 🪙"),
    mu: v("muñeca 🪆, música 🎵, mundo 🌍, murciélago 🦇, mujer 👩"),
  } },
  { letra: "p", voorbeelden: {
    pa: v("pato 🦆, pan 🍞, pájaro 🐦, payaso 🤡, paraguas ☂️, patata 🥔"),
    pe: v("pera 🍐, perro 🐕, pelota ⚽, pez 🐟, pepino 🥒"),
    pi: v("piña 🍍, pizza 🍕, pirata 🏴‍☠️, pingüino 🐧, pino 🌲"),
    po: v("pollito 🐤, pollo 🍗, policía 👮, polo 🍧"),
    pu: v("pulpo 🐙, puño 👊, puma 🐆, pupa 🩹"),
  } },
  { letra: "l", voorbeelden: {
    la: v("lápiz ✏️, lagarto 🦎, lata 🥫, lazo 🎀"),
    le: v("león 🦁, leche 🥛, lechuga 🥬, lengua 👅, leña 🪵"),
    li: v("limón 🍋, libro 📖, linterna 🔦, lista 📝"),
    lo: v("lobo 🐺, loro 🦜, lombriz 🪱"),
    lu: v("luna 🌙, lupa 🔍, luz 💡, lunes 📅"),
  } },
  { letra: "s", voorbeelden: {
    sa: v("sapo 🐸, sandía 🍉, salchicha 🌭, sal 🧂"),
    se: v("seta 🍄, semáforo 🚦, serpiente 🐍"),
    si: v("silla 🪑, sirena 🧜‍♀️, siete 7️⃣"),
    so: v("sopa 🍲, sol ☀️, sofá 🛋️, sombrero 👒, sobre ✉️"),
    su: v("superhéroe 🦸, sushi 🍣, suma ➕"),
  } },
  { letra: "t", voorbeelden: {
    ta: v("taza ☕, tarta 🎂, taco 🌮, tambor 🥁, taxi 🚕"),
    te: v("tetera 🫖, teléfono 📱, tenedor 🍴, tele 📺, telaraña 🕸️"),
    ti: v("tigre 🐅, tijeras ✂️, tiburón 🦈, tienda ⛺"),
    to: v("tomate 🍅, toro 🐂, tortuga 🐢, tobogán 🛝, torre 🗼"),
    tu: v("tulipán 🌷, tucán 🐦, tuba 🎺, tuerca 🔩"),
  } },
  { letra: "n", voorbeelden: {
    na: v("nariz 👃, naranja 🍊, nave 🚀, nadar 🏊"),
    ne: v("nene 👶, nevera 🧊, negro ⚫, nenúfar 🪷"),
    ni: v("niño 🧒, nido 🪺, niña 👧, nieve ❄️"),
    no: v("noria 🎡, noche 🌃, nota 🎵"),
    nu: v("nube ☁️, nutria 🦦, nuez 🌰, nudo 🪢, nueve 9️⃣"),
  } },
  { letra: "d", voorbeelden: {
    da: v("dado 🎲, dardo 🎯, danza 💃"),
    de: v("dedo 👆, delfín 🐬, dentista 🦷, desierto 🏜️"),
    di: v("dinosaurio 🦕, dinero 💰, disco 💿, diamante 💎"),
    do: v("dónut 🍩, doctor 🧑‍⚕️, dos 2️⃣, dormir 😴"),
    du: v("ducha 🚿, dulce 🍬, duende 🧝"),
  } },
];
