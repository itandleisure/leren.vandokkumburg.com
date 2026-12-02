// Leerlijnen voor "Lees het woord" (Nederlands) en "Leer la palabra" (Spaans).
// Elk niveau hoort bij een groep (NL) of curso (ES); zie docs/LEERLIJN.md.
// Item: tekst in de taal van de leerlijn, plaatje (emoji) en bij NL-woorden
// het Spaanse woord (gebruikt door het spel Woordjes).
// `zin: true` = zinnen of raadsels (kleinere letters, geen flitslezen).

export const NIVEAUS = [
  {
    nr: 1, groep: "groep 3", naam: "Korte klanken", uitleg: "Korte woorden zoals vis, kat en bus",
    items: [
      { nl: "vis", plaatje: "🐟", es: "pez" }, { nl: "kat", plaatje: "🐈", es: "gato" },
      { nl: "bus", plaatje: "🚌", es: "autobús" }, { nl: "pen", plaatje: "🖊️", es: "bolígrafo" },
      { nl: "kip", plaatje: "🐔", es: "gallina" }, { nl: "bal", plaatje: "⚽", es: "pelota" },
      { nl: "zon", plaatje: "☀️", es: "sol" }, { nl: "sok", plaatje: "🧦", es: "calcetín" },
      { nl: "bed", plaatje: "🛏️", es: "cama" }, { nl: "pet", plaatje: "🧢", es: "gorra" },
      { nl: "vos", plaatje: "🦊", es: "zorro" }, { nl: "web", plaatje: "🕸️", es: "telaraña" },
    ],
  },
  {
    nr: 2, groep: "groep 3", naam: "Lange klanken", uitleg: "Woorden met aa, ee, oo en uu, zoals maan en boom",
    items: [
      { nl: "maan", plaatje: "🌙", es: "luna" }, { nl: "boom", plaatje: "🌳", es: "árbol" },
      { nl: "roos", plaatje: "🌹", es: "rosa" }, { nl: "boot", plaatje: "⛵", es: "barco" },
      { nl: "been", plaatje: "🦵", es: "pierna" }, { nl: "vuur", plaatje: "🔥", es: "fuego" },
      { nl: "zee", plaatje: "🌊", es: "mar" }, { nl: "aap", plaatje: "🐒", es: "mono" },
      { nl: "peer", plaatje: "🍐", es: "pera" }, { nl: "beer", plaatje: "🐻", es: "oso" },
      { nl: "haan", plaatje: "🐓", es: "gallo" }, { nl: "raam", plaatje: "🪟", es: "ventana" },
    ],
  },
  {
    nr: 3, groep: "groep 3", naam: "Klanken van twee letters", uitleg: "Woorden met oe, ie, eu, ui, ei, ij, ou en au",
    items: [
      { nl: "koe", plaatje: "🐄", es: "vaca" }, { nl: "voet", plaatje: "🦶", es: "pie" },
      { nl: "muis", plaatje: "🐭", es: "ratón" }, { nl: "huis", plaatje: "🏠", es: "casa" },
      { nl: "neus", plaatje: "👃", es: "nariz" }, { nl: "ei", plaatje: "🥚", es: "huevo" },
      { nl: "ijs", plaatje: "🍦", es: "helado" }, { nl: "mier", plaatje: "🐜", es: "hormiga" },
      { nl: "uil", plaatje: "🦉", es: "búho" }, { nl: "hout", plaatje: "🪵", es: "madera" },
      { nl: "pauw", plaatje: "🦚", es: "pavo real" }, { nl: "boek", plaatje: "📕", es: "libro" },
    ],
  },
  {
    nr: 4, groep: "groep 3", naam: "Medeklinkers samen", uitleg: "Woorden zoals slang, brood en plant",
    items: [
      { nl: "slang", plaatje: "🐍", es: "serpiente" }, { nl: "spin", plaatje: "🕷️", es: "araña" },
      { nl: "brood", plaatje: "🍞", es: "pan" }, { nl: "stoel", plaatje: "🪑", es: "silla" },
      { nl: "krab", plaatje: "🦀", es: "cangrejo" }, { nl: "kroon", plaatje: "👑", es: "corona" },
      { nl: "bloem", plaatje: "🌸", es: "flor" }, { nl: "fles", plaatje: "🍾", es: "botella" },
      { nl: "plant", plaatje: "🪴", es: "planta" }, { nl: "strand", plaatje: "🏖️", es: "playa" },
      { nl: "klok", plaatje: "⏰", es: "reloj" }, { nl: "draak", plaatje: "🐉", es: "dragón" },
      { nl: "slak", plaatje: "🐌", es: "caracol" }, { nl: "trein", plaatje: "🚆", es: "tren" },
    ],
  },
  {
    nr: 5, groep: "groep 3", naam: "Twee klankgroepen", uitleg: "Woorden zoals ap-pel en ha-mer",
    items: [
      { nl: "appel", hak: "ap-pel", plaatje: "🍎", es: "manzana" }, { nl: "tijger", hak: "tij-ger", plaatje: "🐯", es: "tigre" },
      { nl: "wortel", hak: "wor-tel", plaatje: "🥕", es: "zanahoria" }, { nl: "sleutel", hak: "sleu-tel", plaatje: "🔑", es: "llave" },
      { nl: "vogel", hak: "vo-gel", plaatje: "🐦", es: "pájaro" }, { nl: "hamer", hak: "ha-mer", plaatje: "🔨", es: "martillo" },
      { nl: "lepel", hak: "le-pel", plaatje: "🥄", es: "cuchara" }, { nl: "zebra", hak: "ze-bra", plaatje: "🦓", es: "cebra" },
      { nl: "raket", hak: "ra-ket", plaatje: "🚀", es: "cohete" }, { nl: "tomaat", hak: "to-maat", plaatje: "🍅", es: "tomate" },
      { nl: "konijn", hak: "ko-nijn", plaatje: "🐰", es: "conejo" }, { nl: "pizza", hak: "piz-za", plaatje: "🍕", es: "pizza" },
      { nl: "robot", hak: "ro-bot", plaatje: "🤖", es: "robot" }, { nl: "banaan", hak: "ba-naan", plaatje: "🍌", es: "plátano" },
    ],
  },
  {
    nr: 6, groep: "groep 4", naam: "Lange woorden", uitleg: "Woorden zoals olifant en helikopter",
    items: [
      { nl: "olifant", hak: "o-li-fant", plaatje: "🐘", es: "elefante" }, { nl: "schildpad", hak: "schild-pad", plaatje: "🐢", es: "tortuga" },
      { nl: "vlinder", hak: "vlin-der", plaatje: "🦋", es: "mariposa" }, { nl: "paraplu", hak: "pa-ra-plu", plaatje: "☂️", es: "paraguas" },
      { nl: "aardbei", hak: "aard-bei", plaatje: "🍓", es: "fresa" }, { nl: "pinguïn", hak: "pin-gu-ïn", plaatje: "🐧", es: "pingüino" },
      { nl: "telefoon", hak: "te-le-foon", plaatje: "📱", es: "teléfono" }, { nl: "pompoen", hak: "pom-poen", plaatje: "🎃", es: "calabaza" },
      { nl: "eekhoorn", hak: "eek-hoorn", plaatje: "🐿️", es: "ardilla" }, { nl: "helikopter", hak: "he-li-kop-ter", plaatje: "🚁", es: "helicóptero" },
      { nl: "sneeuwpop", hak: "sneeuw-pop", plaatje: "⛄", es: "muñeco de nieve" }, { nl: "ananas", hak: "a-na-nas", plaatje: "🍍", es: "piña" },
      { nl: "krokodil", hak: "kro-ko-dil", plaatje: "🐊", es: "cocodrilo" }, { nl: "kangoeroe", hak: "kan-goe-roe", plaatje: "🦘", es: "canguro" },
    ],
  },
  {
    nr: 7, groep: "groep 4", naam: "Korte zinnen", uitleg: "Lees de zin en kies het plaatje", zin: true,
    items: [
      { nl: "De kat slaapt.", plaatje: "🐈" }, { nl: "Ik eet een ijsje.", plaatje: "🍦" },
      { nl: "De zon is heet.", plaatje: "☀️" }, { nl: "Wij gaan met de bus.", plaatje: "🚌" },
      { nl: "De vis zwemt.", plaatje: "🐟" }, { nl: "Mama leest een boek.", plaatje: "📕" },
      { nl: "De baby huilt.", plaatje: "👶" }, { nl: "Ik zie een koe.", plaatje: "🐄" },
      { nl: "Het regent hard.", plaatje: "🌧️" }, { nl: "Opa heeft een hond.", plaatje: "🐕" },
      { nl: "Wij eten soep.", plaatje: "🍲" }, { nl: "De boot is op zee.", plaatje: "⛵" },
    ],
  },
  {
    nr: 8, groep: "groep 5", naam: "Langere zinnen", uitleg: "Lees de zin en kies het plaatje", zin: true,
    items: [
      { nl: "De hond rent in het park.", plaatje: "🐕" }, { nl: "Ik eet een rode appel.", plaatje: "🍎" },
      { nl: "De raket vliegt naar de maan.", plaatje: "🚀" }, { nl: "Papa fietst naar zijn werk.", plaatje: "🚲" },
      { nl: "Het regent, pak je paraplu.", plaatje: "☂️" }, { nl: "De uil slaapt overdag.", plaatje: "🦉" },
      { nl: "Wij bouwen een sneeuwpop.", plaatje: "⛄" }, { nl: "Op mijn pizza ligt kaas.", plaatje: "🍕" },
      { nl: "De trein rijdt heel snel.", plaatje: "🚆" }, { nl: "Oma bakt een grote taart.", plaatje: "🎂" },
      { nl: "De aap zit hoog in de boom.", plaatje: "🐒" }, { nl: "De vis zwemt in de zee.", plaatje: "🐟" },
    ],
  },
  {
    nr: 9, groep: "groep 6", naam: "Raadsels", uitleg: "Lees het raadsel: wat is het?", zin: true,
    items: [
      { nl: "Ik ben geel en krom. Apen eten mij graag. Wat ben ik?", plaatje: "🍌" },
      { nl: "Ik heb acht poten en ik maak een web. Wat ben ik?", plaatje: "🕷️" },
      { nl: "Ik ben groot en grijs en ik heb een lange slurf. Wat ben ik?", plaatje: "🐘" },
      { nl: "Als het regent, houd je mij boven je hoofd. Wat ben ik?", plaatje: "☂️" },
      { nl: "Ik sta in de winter in de tuin en ik smelt als het warm wordt. Wat ben ik?", plaatje: "⛄" },
      { nl: "Ik vlieg heel hard omhoog, de ruimte in. Wat ben ik?", plaatje: "🚀" },
      { nl: "Ik ben oranje en ik groei in de grond. Konijnen vinden mij lekker. Wat ben ik?", plaatje: "🥕" },
      { nl: "Ik draag mijn huis op mijn rug en ik loop heel langzaam. Wat ben ik?", plaatje: "🐢" },
      { nl: "Als het donker is, doe je mij aan. Wat ben ik?", plaatje: "💡" },
      { nl: "Ik heb bladzijden en je kunt mij lezen. Wat ben ik?", plaatje: "📕" },
      { nl: "Ik heb twee wielen en trappers. Wat ben ik?", plaatje: "🚲" },
      { nl: "Een koning draagt mij op zijn hoofd. Wat ben ik?", plaatje: "👑" },
    ],
  },
];

// Spaanse leerlijn (lectoescritura), per curso.
export const NIVELES_ES = [
  {
    nr: 1, groep: "Infantil 5", naam: "Sílabas directas", uitleg: "Palabras como ma-no y ga-to",
    items: [
      { nl: "mano", plaatje: "✋" }, { nl: "casa", plaatje: "🏠" }, { nl: "pato", plaatje: "🦆" },
      { nl: "luna", plaatje: "🌙" }, { nl: "sopa", plaatje: "🍲" }, { nl: "gato", plaatje: "🐈" },
      { nl: "foca", plaatje: "🦭" }, { nl: "vaca", plaatje: "🐄" }, { nl: "pera", plaatje: "🍐" },
      { nl: "mono", plaatje: "🐒" }, { nl: "dado", plaatje: "🎲" }, { nl: "rana", plaatje: "🐸" },
      { nl: "taza", plaatje: "☕" }, { nl: "lobo", plaatje: "🐺" },
    ],
  },
  {
    nr: 2, groep: "1º", naam: "Tres sílabas", uitleg: "Palabras como pe-lo-ta y to-ma-te",
    items: [
      { nl: "pelota", plaatje: "⚽" }, { nl: "tomate", plaatje: "🍅" }, { nl: "camisa", plaatje: "👕" },
      { nl: "patata", plaatje: "🥔" }, { nl: "paloma", plaatje: "🕊️" }, { nl: "conejo", plaatje: "🐰" },
      { nl: "gusano", plaatje: "🐛" }, { nl: "pepino", plaatje: "🥒" }, { nl: "caballo", plaatje: "🐴" },
      { nl: "corona", plaatje: "👑" }, { nl: "cohete", plaatje: "🚀" }, { nl: "zapato", plaatje: "👞" },
    ],
  },
  {
    nr: 3, groep: "1º", naam: "Sílabas inversas", uitleg: "Palabras como sol, ár-bol y ra-tón",
    items: [
      { nl: "sol", plaatje: "☀️" }, { nl: "pan", plaatje: "🍞" }, { nl: "árbol", plaatje: "🌳" },
      { nl: "mar", plaatje: "🌊" }, { nl: "pez", plaatje: "🐟" }, { nl: "ratón", plaatje: "🐭" },
      { nl: "limón", plaatje: "🍋" }, { nl: "avión", plaatje: "✈️" }, { nl: "camión", plaatje: "🚚" },
      { nl: "sal", plaatje: "🧂" }, { nl: "elefante", plaatje: "🐘" }, { nl: "escoba", plaatje: "🧹" },
    ],
  },
  {
    nr: 4, groep: "2º", naam: "Sílabas trabadas", uitleg: "Palabras como pla-to, tren y glo-bo",
    items: [
      { nl: "plato", plaatje: "🍽️" }, { nl: "tren", plaatje: "🚆" }, { nl: "globo", plaatje: "🎈" },
      { nl: "fresa", plaatje: "🍓" }, { nl: "bruja", plaatje: "🧙" }, { nl: "libro", plaatje: "📕" },
      { nl: "flor", plaatje: "🌸" }, { nl: "dragón", plaatje: "🐉" }, { nl: "tigre", plaatje: "🐯" },
      { nl: "cabra", plaatje: "🐐" }, { nl: "brazo", plaatje: "💪" }, { nl: "planta", plaatje: "🪴" },
      { nl: "bicicleta", plaatje: "🚲" }, { nl: "trompeta", plaatje: "🎺" },
    ],
  },
  {
    nr: 5, groep: "2º", naam: "Frases cortas", uitleg: "Lee la frase y elige el dibujo", zin: true,
    items: [
      { nl: "El gato duerme.", plaatje: "🐈" }, { nl: "Me gusta el helado.", plaatje: "🍦" },
      { nl: "El sol calienta.", plaatje: "☀️" }, { nl: "Vamos en autobús.", plaatje: "🚌" },
      { nl: "El pez nada.", plaatje: "🐟" }, { nl: "Mamá lee un libro.", plaatje: "📕" },
      { nl: "El bebé llora.", plaatje: "👶" }, { nl: "Veo una vaca.", plaatje: "🐄" },
      { nl: "Llueve mucho.", plaatje: "🌧️" }, { nl: "El abuelo tiene un perro.", plaatje: "🐕" },
      { nl: "Comemos sopa.", plaatje: "🍲" }, { nl: "El barco está en el mar.", plaatje: "⛵" },
    ],
  },
  {
    nr: 6, groep: "3º", naam: "Frases largas", uitleg: "Lee la frase y elige el dibujo", zin: true,
    items: [
      { nl: "El perro corre en el parque.", plaatje: "🐕" }, { nl: "Como una manzana roja.", plaatje: "🍎" },
      { nl: "El cohete vuela a la luna.", plaatje: "🚀" }, { nl: "Papá va en bici al trabajo.", plaatje: "🚲" },
      { nl: "Llueve, coge tu paraguas.", plaatje: "☂️" }, { nl: "El búho duerme de día.", plaatje: "🦉" },
      { nl: "Hacemos un muñeco de nieve.", plaatje: "⛄" }, { nl: "Mi pizza tiene queso.", plaatje: "🍕" },
      { nl: "El tren va muy rápido.", plaatje: "🚆" }, { nl: "La abuela hace una tarta grande.", plaatje: "🎂" },
      { nl: "El mono está en lo alto del árbol.", plaatje: "🐒" }, { nl: "El pez nada en el mar.", plaatje: "🐟" },
    ],
  },
  {
    nr: 7, groep: "4º", naam: "Adivinanzas", uitleg: "Lee la adivinanza: ¿qué es?", zin: true,
    items: [
      { nl: "Soy amarillo y curvo. A los monos les encanto. ¿Qué soy?", plaatje: "🍌" },
      { nl: "Tengo ocho patas y hago telarañas. ¿Qué soy?", plaatje: "🕷️" },
      { nl: "Soy grande y gris, y tengo una trompa muy larga. ¿Qué soy?", plaatje: "🐘" },
      { nl: "Cuando llueve, me pones sobre tu cabeza. ¿Qué soy?", plaatje: "☂️" },
      { nl: "En invierno estoy en el jardín y me derrito con el calor. ¿Qué soy?", plaatje: "⛄" },
      { nl: "Subo muy rápido hasta el espacio. ¿Qué soy?", plaatje: "🚀" },
      { nl: "Soy naranja y crezco bajo la tierra. Los conejos me comen. ¿Qué soy?", plaatje: "🥕" },
      { nl: "Llevo mi casa a cuestas y camino muy despacio. ¿Qué soy?", plaatje: "🐢" },
      { nl: "Cuando está oscuro, me enciendes. ¿Qué soy?", plaatje: "💡" },
      { nl: "Tengo páginas y me puedes leer. ¿Qué soy?", plaatje: "📕" },
      { nl: "Tengo dos ruedas y pedales. ¿Qué soy?", plaatje: "🚲" },
      { nl: "Un rey me lleva en la cabeza. ¿Qué soy?", plaatje: "👑" },
    ],
  },
];

// Stickerboeken: elk boek heeft 16 stickers. Elke 10 sterren = 1 sticker.
// Vol boek = 15 minuten extra speeltijd in Games, en je krijgt het volgende boek.
// Na het laatste boek begint de rij weer bij het eerste.
export const ALBUMS = [
  { naam: "Fantasie", es: "Fantasía", stickers: ["🦄", "🐯", "🦖", "🐬", "🦊", "🐼", "🦁", "🐙", "🦜", "🐳", "🌈", "🏆", "🚒", "🛸", "🎸", "⚡"] },
  { naam: "Ruimte", es: "Espacio", stickers: ["🚀", "🌍", "🌙", "⭐", "☄️", "🪐", "👽", "🛰️", "🌞", "🔭", "👩‍🚀", "🌌", "🌠", "🛸", "🌕", "🤖"] },
  { naam: "Zee", es: "Mar", stickers: ["🐠", "🐡", "🦈", "🐋", "🦀", "🦞", "🐚", "🪸", "🦭", "🐢", "🦑", "🐙", "⚓", "🏝️", "🌊", "🧜"] },
  { naam: "Boerderij", es: "Granja", stickers: ["🐄", "🐖", "🐑", "🐓", "🐴", "🐐", "🦆", "🐇", "🚜", "🌽", "🥕", "🍎", "🐕", "🐈", "🌻", "🥚"] },
  { naam: "Snoep", es: "Dulces", stickers: ["🍭", "🍬", "🍫", "🍩", "🧁", "🍪", "🍰", "🍦", "🍓", "🍒", "🍉", "🍿", "🥞", "🧃", "🎂", "🍡"] },
  { naam: "Voertuigen", es: "Vehículos", stickers: ["🚗", "🚕", "🚓", "🚑", "🚒", "🚌", "🚜", "🏎️", "🚲", "🛴", "🚂", "✈️", "🚁", "⛵", "🚤", "🛻"] },
];
export const STERREN_PER_STICKER = 10;
export const BONUS_MINUTEN = 15;
