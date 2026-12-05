// Aprende a leer: een leesroute voor kinderen die in het Spaans nog niet (goed) lezen.
// Volgorde zoals de gangbare métodos silábicos op Spaanse scholen: eerst de klinkers,
// dan per les één nieuwe letter (m, p, l, s, t, n, d …), daarna de sílabas trabadas
// (pla, tra …) en tot slot langere verhalen.
//
// Elke les gebruikt ALLEEN letters die het kind al gehad heeft (decodeerbaar).
// Controleer dat na elke wijziging met: node gereedschap/controleer-lectura.mjs
//
// Woorden en zinnen: "tekst|emoji". Zonder emoji wordt het een luister-en-kies-vraag.
// Vragen bij een verhaal: [bewering, waar of niet waar].

export const LECCIONES = [
  {
    nr: 1, letra: "a e i o u", titulo: "Las vocales", claves: ["vocal"],
    nombre: "a, e, i, o, u",
    silabas: ["a", "e", "i", "o", "u"],
    tip: { nl: "Elke klinker heeft in het Spaans altijd dezelfde klank: a, e, i, o, u. Kort en helder.", es: "Las vocales siempre suenan igual." },
    // Bij de klinkers: met welke klinker begint het woord? (het woord wordt voorgelezen)
    inicio: ["abeja|🐝", "avión|✈️", "araña|🕷️", "elefante|🐘", "estrella|⭐", "erizo|🦔", "isla|🏝️", "iglesia|⛪", "imán|🧲", "oso|🐻", "ojo|👁️", "oveja|🐑", "uva|🍇", "uno|1️⃣", "unicornio|🦄"],
  },
  {
    nr: 2, letra: "m", titulo: "La m", claves: ["m"], nombre: "eme",
    silabas: ["ma", "me", "mi", "mo", "mu"],
    palabras: ["mamá|👩", "mima", "mimo", "ama", "amo", "mía", "mío", "memo"],
    frases: ["Mi mamá.", "Mi mamá me mima.", "Amo a mamá.", "Mamá me ama."],
    cuento: {
      titulo: "Mi mamá",
      lineas: ["Mi mamá.", "Mi mamá me ama.", "Mamá me mima.", "¡Amo a mi mamá!"],
    },
  },
  {
    nr: 3, letra: "p", titulo: "La p", claves: ["p"], nombre: "pe",
    silabas: ["pa", "pe", "pi", "po", "pu"],
    palabras: ["papá|👨", "mapa|🗺️", "puma|🐆", "Pepe|👦", "Pepa|👧", "pipa", "pomo", "mapa", "pupa"],
    frases: ["Papá me mima.", "Pepe ama a papá.", "Pepa mima a mamá.", "Mi mapa.|🗺️", "Mamá ama a papá."],
    cuento: {
      titulo: "Pepe, Pepa",
      lineas: ["Pepe ama a papá.", "Papá ama a Pepe.", "Pepa ama a mamá.", "Mamá mima a Pepa.", "¡Papá, mamá, Pepe, Pepa!"],
      preguntas: [["Papá ama a Pepe.", true], ["Mamá mima a Pepe.", false]],
    },
  },
  {
    nr: 4, letra: "l", titulo: "La l", claves: ["l"], nombre: "ele",
    silabas: ["la", "le", "li", "lo", "lu"],
    palabras: ["lupa|🔍", "mula|🫏", "polo|🍧", "papel|📄", "miel|🍯", "ala|🪽", "pala", "palo", "pelo", "lima", "Lola", "loma", "malo", "mil"],
    frases: ["Lola lame el polo.|🍧", "Lola ama la miel.|🍯", "Pepe mima a la mula.|🫏", "Papá lee el papel.|📄", "Mamá pule la pala."],
    cuento: {
      titulo: "La mula Lola",
      lineas: ["Lola, la mula.", "Lola ama la miel.", "Pepe le pela la lima.", "Lola lame la lima: ¡mala!", "Lola lame la miel: ¡mmm!"],
      preguntas: [["Lola ama la miel.", true], ["Lola ama la lima.", false], ["Pepe pela la lima.", true]],
    },
  },
  {
    nr: 5, letra: "s", titulo: "La s", claves: ["s"], nombre: "ese",
    silabas: ["sa", "se", "si", "so", "su"],
    palabras: ["sopa|🍲", "sapo|🐸", "oso|🐻", "sol|☀️", "sal|🧂", "isla|🏝️", "mesa", "masa", "piso", "peso", "sala", "pasa", "solo", "Susi"],
    frases: ["Susi pasa la sal.|🧂", "El sol sale.|☀️", "El sapo es mío.|🐸", "Lola ama la sopa.|🍲", "El oso se asoma.|🐻", "Susi se asoma a la isla.|🏝️"],
    cuento: {
      titulo: "El oso Polo",
      lineas: ["Polo es el oso.", "El oso ama la miel.", "Polo sale al sol.", "Se asoma Susi, la osa.", "Susi le pasa la miel a Polo.", "¡Mmm! ¡Así sí!"],
      preguntas: [["Polo es el sapo.", false], ["Susi le pasa la miel a Polo.", true], ["Polo sale al sol.", true]],
    },
  },
  {
    nr: 6, letra: "t", titulo: "La t", claves: ["t"], nombre: "te",
    silabas: ["ta", "te", "ti", "to", "tu"],
    palabras: ["tomate|🍅", "pato|🦆", "moto|🏍️", "pelota|⚽", "maleta|🧳", "patata|🥔", "lata|🥫", "pastel|🎂", "pasta|🍝", "tapa", "tela", "toma", "Tito", "meta", "tos"],
    frases: ["Tito toma la pelota.|⚽", "El pato sale al sol.|🦆", "Papá mete la maleta.|🧳", "Mamá pela la patata.|🥔", "Lola toma pasta.|🍝", "El pastel es mío.|🎂"],
    cuento: {
      titulo: "La pelota",
      lineas: ["Tito pasa la pelota a Pepe.", "Pepe la pasa a Lola.", "Lola la pasa al pato.", "El pato toma la pelota.", "¡Es el pato atleta!"],
      preguntas: [["Tito pasa la pelota a Pepe.", true], ["Lola pasa la pelota a Tito.", false], ["El pato toma la pelota.", true]],
    },
  },
  {
    nr: 7, letra: "n", titulo: "La n", claves: ["n"], nombre: "ene",
    silabas: ["na", "ne", "ni", "no", "nu"],
    palabras: ["luna|🌙", "mano|✋", "mono|🐒", "pino|🌲", "lana|🧶", "pan|🍞", "limón|🍋", "melón|🍈", "piano|🎹", "antena|📡", "nata", "nene", "enano", "nota", "una"],
    frases: ["El mono toma un limón.|🍋", "Ana tiene un piano.|🎹", "La luna sale.|🌙", "Nino pela el melón.|🍈", "No es tu pan.|🍞", "El mono salta en el pino.|🌲"],
    cuento: {
      titulo: "El mono Nino",
      lineas: ["Nino es un mono.", "Nino está en un pino.", "Nino tiene un melón.", "Pasa un pato:", "—¿Me pasas el melón?", "Nino le pasa el melón al pato.", "¡El pato salta!"],
      preguntas: [["Nino es un pato.", false], ["Nino tiene un melón.", true], ["Nino está en un pino.", true]],
    },
  },
  {
    nr: 8, letra: "d", titulo: "La d", claves: ["d"], nombre: "de",
    silabas: ["da", "de", "di", "do", "du"],
    palabras: ["dado|🎲", "nido|🪺", "dedo|☝️", "moneda|🪙", "sandía|🍉", "soldado|💂", "ensalada|🥗", "dos", "día", "todo", "nada", "lado", "Adela"],
    frases: ["El nido está en el pino.|🪺", "Adela tiene dos dados.|🎲", "Papá pide una sandía.|🍉", "Me duele el dedo.|☝️", "El soldado se sienta.|💂", "Mamá toma ensalada.|🥗"],
    cuento: {
      titulo: "El nido",
      lineas: ["Adela pasea al lado del pino.", "En el pino está el nido de una paloma.", "En el nido están dos palomitas.", "Adela no las molesta.", "Adela se sienta a su lado.", "¡Pío, pío!"],
      preguntas: [["El nido está en el pino.", true], ["En el nido están dos patos.", false], ["Adela molesta a las palomitas.", false]],
    },
  },
  {
    nr: 9, letra: "f", titulo: "La f", claves: ["f"], nombre: "efe",
    silabas: ["fa", "fe", "fi", "fo", "fu"],
    palabras: ["foto|📷", "sofá|🛋️", "fideos|🍜", "elefante|🐘", "delfín|🐬", "teléfono|📞", "fuente|⛲", "falda", "fila", "feo", "fin", "Fede", "Fina"],
    frases: ["Fede toma fideos.|🍜", "El elefante está en la fuente.|⛲", "Fina saluda al delfín.|🐬", "Papá está en el sofá.|🛋️", "Mamá toma una foto.|📷", "Suena el teléfono.|📞"],
    cuento: {
      titulo: "El elefante Fofo",
      lineas: ["Fofo es un elefante.", "Fofo está en la fila de la fuente.", "En la fila están el pato, el mono, Fofo.", "El pato toma.", "El mono toma.", "Fofo toma, toma, toma…", "¡Ups! ¡Fofo se toma toda la fuente!"],
      preguntas: [["Fofo es un delfín.", false], ["Fofo se toma toda la fuente.", true], ["El mono está en la fila.", true]],
    },
  },
  {
    nr: 10, letra: "r", titulo: "La r suave", claves: ["r"], nombre: "ere",
    silabas: ["ra", "re", "ri", "ro", "ru"],
    tip: { nl: "Tussen twee klinkers is de r zacht en kort: pe-ra, to-ro, lo-ro.", es: "Entre vocales, la r suena suave: pe-ra, to-ro." },
    palabras: ["pera|🍐", "toro|🐂", "loro|🦜", "mar|🌊", "pirata|🏴‍☠️", "mariposa|🦋", "sirena|🧜‍♀️", "puerta|🚪", "dinero|💶", "sartén|🍳", "oro", "arena", "María", "Mario", "para", "pero"],
    frases: ["El loro mira el mar.|🦜", "María toma una pera.|🍐", "El pirata tiene oro.|🏴‍☠️", "La mariposa se posa en María.|🦋", "La sirena nada en el mar.|🧜‍♀️", "Mario está en la puerta.|🚪", "El toro mira a Sara.|🐂"],
    cuento: {
      titulo: "El pirata Mario",
      lineas: ["Mario es un pirata.", "Mario tiene un loro: Pirulo.", "Mario mira el mar.", "En una isla está el tesoro.", "Mario nada, nada, nada…", "Mario mete la mano en la arena.", "Pirulo lo mira: ¡oro, oro, oro!"],
      preguntas: [["Mario es un pirata.", true], ["Mario tiene un pato.", false], ["En la isla está el tesoro.", true]],
    },
  },
  {
    nr: 11, letra: "r rr", titulo: "La r fuerte", claves: ["rr"], nombre: "erre",
    silabas: ["ra", "re", "ri", "ro", "ru", "rra", "rre", "rri", "rro", "rru"],
    tip: { nl: "Aan het begin van een woord en bij rr rol je de r: ra-ta, pe-rro, to-rre.", es: "Al principio de la palabra y con rr, la r suena fuerte: ra-ta, pe-rro." },
    palabras: ["rata|🐀", "ratón|🐭", "perro|🐕", "torre|🗼", "rosa|🌹", "rana|🐸", "río|🏞️", "rueda|🛞", "tierra|🌍", "remo|🛶", "Rosa", "Ramón", "Rita", "perrito"],
    frases: ["El perro mira al ratón.|🐕", "Rita tiene una rosa.|🌹", "La rana salta en el río.|🐸", "La rueda no rueda.|🛞", "El ratón sale de la torre.|🗼", "Ramón rema en el río.|🛶"],
    cuento: {
      titulo: "Rita, la rata",
      lineas: ["Rita es una rata.", "Rita está en una torre.", "En la torre está el perro Rufo.", "Rufo no mira a Rita.", "Rita pasa, pasa, pasa…", "¡Rita sale de la torre!", "Rita se ríe en el río."],
      preguntas: [["Rita es una rana.", false], ["Rufo es un perro.", true], ["Rita sale de la torre.", true]],
    },
  },
  {
    nr: 12, letra: "c", titulo: "La c: ca, co, cu", claves: ["c"], nombre: "ce",
    silabas: ["ca", "co", "cu"],
    tip: { nl: "ca, co, cu klinken als ka, ko, koe. (ce en ci komen later: die klinken anders.)", es: "ca, co, cu suenan como k. Ce y ci vienen más tarde." },
    palabras: ["casa|🏠", "cama|🛏️", "coco|🥥", "foca|🦭", "taco|🌮", "camión|🚚", "caracol|🐌", "cometa|🪁", "copa|🏆", "corona|👑", "mosca|🪰", "cactus|🌵", "médico|🧑‍⚕️", "cuna", "cola", "poco", "Paco"],
    frases: ["La foca come pescado.|🦭", "Paco está en la cama.|🛏️", "El caracol camina poco a poco.|🐌", "Carmen tiene una cometa.|🪁", "El camión está en la puerta.|🚚", "Paco come un taco.|🌮", "El cactus pica.|🌵"],
    cuento: {
      titulo: "La foca Paca",
      lineas: ["Paca es una foca.", "Paca está en el mar.", "Paca tiene una pelota.", "Paca toca la pelota con la cola.", "La pelota sale del mar…", "¡La pelota cae en la cara del capitán!", "El capitán se ríe."],
      preguntas: [["Paca es una foca.", true], ["Paca toca la pelota con la mano.", false], ["La pelota cae en el capitán.", true]],
    },
  },
  {
    nr: 13, letra: "b", titulo: "La b", claves: ["b"], nombre: "be",
    silabas: ["ba", "be", "bi", "bo", "bu"],
    palabras: ["bota|👢", "boca|👄", "bebé|👶", "lobo|🐺", "beso|💋", "barco|🚢", "burro|🫏", "abuela|👵", "abuelo|👴", "bolsa|👜", "nube|☁️", "botón|🔘", "búfalo|🦬", "bueno", "bonito", "sábado"],
    frases: ["La abuela besa al bebé.|👶", "El barco está en el mar.|🚢", "Berta se pone las botas.|👢", "El lobo tiene una boca enorme.|🐺", "El abuelo está en el banco.|👴", "La nube tapa el sol.|☁️"],
    cuento: {
      titulo: "El barco del abuelo",
      lineas: ["El abuelo Benito tiene un barco.", "El barco es bonito.", "El sábado, Berta sube al barco.", "El barco sale al mar.", "Berta mira: ¡un delfín!", "El delfín salta, salta…", "Berta le tira un beso."],
      preguntas: [["El barco es del abuelo.", true], ["Berta sube al barco el sábado.", true], ["Berta mira un tiburón.", false]],
    },
  },
  {
    nr: 14, letra: "v", titulo: "La v", claves: ["v"], nombre: "uve",
    silabas: ["va", "ve", "vi", "vo", "vu"],
    tip: { nl: "De v klinkt in het Spaans precies als de b: va-ca, u-va.", es: "La v suena igual que la b." },
    palabras: ["vaca|🐄", "vaso|🥛", "uva|🍇", "vela|🕯️", "nieve|❄️", "volcán|🌋", "avión|✈️", "nave|🚀", "ventana|🪟", "vestido|👗", "verde", "nuevo", "lava", "Vera"],
    frases: ["La vaca vive en el campo.|🐄", "Vera tiene un vaso.|🥛", "El avión vuela alto.|✈️", "Cae nieve.|❄️", "El volcán tiene lava.|🌋", "Vera se pone el vestido verde.|👗"],
    cuento: {
      titulo: "La nave",
      lineas: ["Vera tiene una nave.", "La nave es nueva.", "Vera sube a la nave.", "La nave vuela, vuela, vuela…", "Vera ve la Tierra: ¡es tan bonita!", "Vera ve la luna.", "—¡Vamos a casa, nave!"],
      preguntas: [["Vera tiene un avión.", false], ["La nave es nueva.", true], ["Vera ve la luna.", true]],
    },
  },
  {
    nr: 15, letra: "ñ", titulo: "La ñ", claves: ["ñ"], nombre: "eñe",
    silabas: ["ña", "ñe", "ñi", "ño", "ñu"],
    palabras: ["niño|🧒", "niña|👧", "piña|🍍", "araña|🕷️", "montaña|⛰️", "uña|💅", "baño|🛁", "muñeca|🪆", "leña|🪵", "año", "señor", "mañana", "sueño", "caña"],
    frases: ["La niña come piña.|🍍", "La araña está en el baño.|🕷️", "El niño sube a la montaña.|⛰️", "La niña tiene una muñeca.|🪆", "Papá corta leña.|🪵", "Mañana es mi santo."],
    cuento: {
      titulo: "La araña Toña",
      lineas: ["Toña es una araña.", "Toña vive en el baño.", "Una mañana, una niña pasa al baño.", "La niña ve a Toña.", "—¡Aaaa! ¡Una araña!", "Toña se asusta más.", "Toña se mete en un rincón."],
      preguntas: [["Toña es una niña.", false], ["Toña vive en el baño.", true], ["La niña ve a Toña.", true]],
    },
  },
  {
    nr: 16, letra: "j", titulo: "La j", claves: ["j"], nombre: "jota",
    silabas: ["ja", "je", "ji", "jo", "ju"],
    tip: { nl: "De j klinkt als een harde Nederlandse g (zoals in 'goed'): o-jo, ca-ja.", es: "La j suena fuerte: o-jo, ca-ja." },
    palabras: ["ojo|👁️", "jirafa|🦒", "ajo|🧄", "abeja|🐝", "conejo|🐇", "caja|📦", "oveja|🐑", "tijeras|✂️", "jabón|🧼", "rojo", "Juan", "viejo", "mujer", "dibujo"],
    frases: ["La jirafa es alta.|🦒", "El conejo salta.|🐇", "La abeja vuela.|🐝", "Juan se lava con jabón.|🧼", "La oveja tiene lana.|🐑", "Corto papel con las tijeras.|✂️"],
    cuento: {
      titulo: "El conejo Jano",
      lineas: ["Jano es un conejo.", "Jano tiene unas orejas enormes.", "Jano corre por el monte.", "Una abeja se posa en su oreja.", "—¡Bsss!", "—¡Ja, ja, ja! ¡Abeja, no!"],
      preguntas: [["Jano es un conejo.", true], ["Jano tiene unas orejas enormes.", true], ["La abeja se posa en su pata.", false]],
    },
  },
  {
    nr: 17, letra: "g", titulo: "La g: ga, go, gu", claves: ["g"], nombre: "ge",
    silabas: ["ga", "go", "gu"],
    tip: { nl: "ga, go, gu klinken zacht, zoals de g in het Engelse 'go'. (ge en gi komen later.)", es: "ga, go, gu suenan suave. Ge y gi vienen más tarde." },
    palabras: ["gato|🐈", "mago|🧙", "gusano|🪱", "tortuga|🐢", "gorila|🦍", "gafas|👓", "canguro|🦘", "regalo|🎁", "agua|💧", "gorra|🧢", "guante|🧤", "fuego|🔥", "amigo", "lago", "goma"],
    frases: ["El gato bebe agua.|🐈", "El mago tiene un regalo.|🎁", "La tortuga camina poco a poco.|🐢", "Mi amigo tiene gafas.|👓", "El canguro salta.|🦘", "El fuego está caliente.|🔥"],
    cuento: {
      titulo: "El mago Gus",
      lineas: ["Gus es un mago.", "Gus tiene una varita.", "Gus mueve la varita: ¡pum!", "¡El gato es una tortuga!", "Gus mueve la varita de nuevo: ¡pum!", "¡La tortuga es un gorila!", "Gus mira al gorila. El gorila mira a Gus.", "¡Gus sale corriendo!"],
      preguntas: [["Gus es un mago.", true], ["Gus es un gato.", false], ["Gus sale corriendo.", true]],
    },
  },
  {
    nr: 18, letra: "ll", titulo: "La ll", claves: ["ll"], nombre: "elle",
    silabas: ["lla", "lle", "lli", "llo", "llu"],
    tip: { nl: "Twee l'en samen klinken als een j: ca-ba-llo, ga-lli-na.", es: "La ll suena como la y: ca-ba-llo." },
    palabras: ["llave|🔑", "pollo|🍗", "silla|🪑", "gallina|🐔", "caballo|🐎", "ballena|🐋", "lluvia|🌧️", "llama|🦙", "galleta|🍪", "gallo|🐓", "pollito|🐤", "botella|🍾", "anillo|💍", "ardilla|🐿️", "calle", "amarillo"],
    frases: ["La gallina tiene pollitos.|🐔", "El caballo galopa.|🐎", "La ballena vive en el mar.|🐋", "Mamá tiene la llave.|🔑", "Me siento en la silla.|🪑", "Llueve en la calle.|🌧️"],
    cuento: {
      titulo: "La ardilla Lila",
      lineas: ["Lila es una ardilla.", "Lila vive en un pino alto.", "Lila tiene una bellota.", "¡Llueve!", "Lila se mete en un agujero del pino.", "Allí come su bellota.", "¡Mmm, la bellota está tan rica!"],
      preguntas: [["Lila es una ardilla.", true], ["Lila tiene una galleta.", false], ["Lila se mete en el pino.", true]],
    },
  },
  {
    nr: 19, letra: "ch", titulo: "La ch", claves: ["ch"], nombre: "che",
    silabas: ["cha", "che", "chi", "cho", "chu"],
    tip: { nl: "c en h samen klinken als 'tsj': co-che, le-che.", es: "La ch suena como en co-che." },
    palabras: ["coche|🚗", "leche|🥛", "noche|🌃", "chocolate|🍫", "mochila|🎒", "cuchara|🥄", "ocho|8️⃣", "ducha|🚿", "cuchillo|🔪", "chaleco|🦺", "cucaracha|🪳", "churro", "techo", "mucho", "Nacho"],
    frases: ["Nacho toma leche con chocolate.|🍫", "El coche es rojo.|🚗", "Chema lleva su mochila.|🎒", "Por la noche miro la luna.|🌃", "Me lavo en la ducha.|🚿", "Como la sopa con la cuchara.|🥄"],
    cuento: {
      titulo: "El coche de Nacho",
      lineas: ["Nacho tiene un coche nuevo.", "El coche es rojo.", "Una noche, el coche no está.", "Nacho lo busca en la ducha.", "Lo busca en la mochila.", "¡Está bajo la cama!", "¡Con el perro Chucho!"],
      preguntas: [["El coche es nuevo.", true], ["El coche está en la ducha.", false], ["El perro se llama Chucho.", true]],
    },
  },
  {
    nr: 20, letra: "y", titulo: "La y", claves: ["y"], nombre: "ye",
    silabas: ["ya", "ye", "yi", "yo", "yu"],
    tip: { nl: "Voor een klinker klinkt de y als een j (yo-yó). Los, als woordje 'y' (= en), klinkt hij als i.", es: "Sola, la y suena como i: papá y mamá." },
    palabras: ["yoyó|🪀", "payaso|🤡", "yate|🛥️", "rayo|⚡", "rey|🤴", "joya|💎", "yema", "yogur", "mayo", "muy", "soy", "voy", "yo", "ayer"],
    frases: ["Yo tengo un yoyó.|🪀", "El payaso es muy divertido.|🤡", "El rey tiene una joya.|💎", "Ayer vi un rayo.|⚡", "El yate va por el mar.|🛥️", "Mamá y yo comemos yogur."],
    cuento: {
      titulo: "El rey serio",
      lineas: ["Ayer, el rey estaba muy serio.", "No se reía nada.", "Llegó un payaso con un yoyó.", "El payaso movía el yoyó: arriba, abajo, arriba, abajo.", "Y el yoyó… ¡le dio al rey en la oreja!", "Y el rey… ¡se rio y se rio!"],
      preguntas: [["El rey estaba muy serio.", true], ["El payaso tenía una pelota.", false], ["Al final, el rey se rio.", true]],
    },
  },
  {
    nr: 21, letra: "z", titulo: "La z", claves: ["z"], nombre: "zeta",
    silabas: ["za", "zo", "zu"],
    tip: { nl: "In Spanje spreek je de z uit met je tong tussen je tanden, zoals 'th' in het Engels.", es: "za, zo, zu." },
    palabras: ["zapato|👞", "taza|☕", "pez|🐟", "zorro|🦊", "zumo|🧃", "lápiz|✏️", "pizza|🍕", "arroz|🍚", "calabaza|🎃", "buzón|📮", "nariz|👃", "maíz|🌽", "azul", "luz", "cabeza", "Zoe"],
    frases: ["Zoe toma un zumo.|🧃", "El zorro corre por el monte.|🦊", "Me pongo los zapatos.|👞", "El pez es azul.|🐟", "Comemos pizza.|🍕", "Dibujo con un lápiz.|✏️"],
    cuento: {
      titulo: "El zorro Lazo",
      lineas: ["Lazo es un zorro muy listo.", "Un día, Lazo ve un pez azul en el lago.", "Lazo mete la pata en el agua… ¡nada!", "Lazo mete la cabeza… ¡nada!", "Lazo mete todo el cuerpo… ¡zas!", "¡Lazo está en el agua!", "El pez nada y se ríe."],
      preguntas: [["Lazo es un zorro.", true], ["El pez es rojo.", false], ["Lazo se mete en el agua.", true]],
    },
  },
  {
    nr: 22, letra: "ce ci", titulo: "La c: ce, ci", claves: ["ce"], nombre: "ce",
    silabas: ["ce", "ci"],
    tip: { nl: "Voor e en i klinkt de c net als de z: ce-na, ci-ne.", es: "ce, ci suenan como la z." },
    palabras: ["cebolla|🧅", "cine|🎬", "cerdo|🐖", "cereza|🍒", "cisne|🦢", "cinco|5️⃣", "ciervo|🦌", "cesta|🧺", "cena", "cielo", "dulce", "doce", "cocina", "cien"],
    frases: ["El cerdo está en el barro.|🐖", "El cisne nada en el lago.|🦢", "Mamá cocina la cena.", "Me gustan las cerezas.|🍒", "El ciervo corre.|🦌", "Vamos al cine.|🎬"],
    cuento: {
      titulo: "La cena de Celia",
      lineas: ["Celia cocina la cena.", "Celia pone en la mesa: sopa de cebolla, cerezas y un pastel.", "Su gato Cecilio sube a la mesa.", "Cecilio no come cebolla. ¡Puaj!", "Cecilio no come cerezas.", "Cecilio come… ¡todo el pastel!"],
      preguntas: [["Celia cocina la cena.", true], ["Cecilio es un perro.", false], ["Cecilio come el pastel.", true]],
    },
  },
  {
    nr: 23, letra: "h", titulo: "La h", claves: ["h"], nombre: "hache",
    silabas: ["ha", "he", "hi", "ho", "hu"],
    tip: { nl: "De h is stom: je hoort hem niet. ho-la klinkt als o-la.", es: "La h no suena: ho-la." },
    palabras: ["helado|🍦", "hoja|🍃", "huevo|🥚", "hormiga|🐜", "hada|🧚", "hilo|🧵", "búho|🦉", "hacha|🪓", "zanahoria|🥕", "hielo|🧊", "hospital|🏥", "hueso|🦴", "hola", "hoy", "hermano", "ahora"],
    frases: ["Hoy hace sol.", "La hormiga lleva una hoja.|🐜", "Mi hermano come helado.|🍦", "El perro tiene un hueso.|🦴", "El búho sale de noche.|🦉", "Hay un huevo en el nido.|🥚"],
    cuento: {
      titulo: "La hormiga Hilda",
      lineas: ["Hilda es una hormiga.", "Hilda lleva hojas a su casa todo el día.", "Hoy, Hilda ve un helado en el suelo.", "¡Es enorme! Hilda no lo puede llevar sola.", "—¡Hola, hermanas! ¡Ayuda!", "Llegan cien hormigas.", "Todas juntas llevan el helado a casa."],
      preguntas: [["Hilda es una hormiga.", true], ["Hilda ve un huevo en el suelo.", false], ["Llegan cien hormigas.", true]],
    },
  },
  {
    nr: 24, letra: "que qui", titulo: "que, qui", claves: ["qu"], nombre: "cu",
    silabas: ["que", "qui"],
    tip: { nl: "qu klinkt als k, de u hoor je niet: que-so, a-quí.", es: "En que y qui, la u no suena." },
    palabras: ["queso|🧀", "mosquito|🦟", "paquete|📦", "raqueta|🏸", "mantequilla|🧈", "esquí|⛷️", "parque|🛝", "máquina", "quince", "aquí", "pequeño", "quieto", "Quique"],
    frases: ["Quique come queso.|🧀", "El mosquito me pica.|🦟", "Aquí hay un paquete.|📦", "Vamos al parque.|🛝", "Quiero pan con mantequilla.|🧈", "Juego con la raqueta.|🏸"],
    cuento: {
      titulo: "El queso de Quique",
      lineas: ["Quique es un ratón pequeño.", "Quique quiere queso.", "En la cocina hay un queso enorme.", "Pero el gato está ahí, muy quieto.", "Quique espera, espera, espera…", "El gato se duerme: ¡zzz!", "Quique toma el queso y corre a su casa."],
      preguntas: [["Quique es un ratón.", true], ["El gato está muy quieto.", true], ["Quique se queda sin queso.", false]],
    },
  },
  {
    nr: 25, letra: "gue gui ge gi", titulo: "gue, gui, ge, gi", claves: ["gu", "ge"], nombre: "ge",
    silabas: ["gue", "gui", "ge", "gi"],
    tip: { nl: "gue en gui: zachte g, de u hoor je niet (ju-gue-te). ge en gi: klinken als de j (gi-gan-te).", es: "gue, gui: la u no suena. ge, gi suenan como la j." },
    palabras: ["guitarra|🎸", "juguete|🧸", "hamburguesa|🍔", "guisante|🫛", "girasol|🌻", "pingüino|🐧", "gigante", "gente", "mágico", "página", "Miguel", "manguera"],
    frases: ["Miguel toca la guitarra.|🎸", "Mi juguete es un oso.|🧸", "El pingüino vive en el hielo.|🐧", "El girasol mira al sol.|🌻", "Como una hamburguesa.|🍔", "El gigante es muy alto."],
    cuento: {
      titulo: "El gigante Gerardo",
      lineas: ["Gerardo es un gigante muy bueno.", "Gerardo toca la guitarra.", "Pero toca muy fuerte: ¡la gente se tapa las orejas!", "Un día, un pingüino le dice: —Toca más bajito.", "Gerardo toca bajito, bajito…", "¡Ahora la gente baila!"],
      preguntas: [["Gerardo es un gigante.", true], ["Gerardo toca el piano.", false], ["Al final la gente baila.", true]],
    },
  },
  {
    nr: 26, letra: "k x w", titulo: "La k, la x, la w", claves: ["k", "x", "w"], nombre: "ka, equis, uve doble",
    silabas: ["ka", "ke", "ki", "ko", "ku", "xi", "wi"],
    tip: { nl: "Letters die je weinig ziet: k (ki-wi), x klinkt als ks (ta-xi), w (wi-fi).", es: "Letras que salen poco: k, x, w." },
    palabras: ["taxi|🚕", "kiwi|🥝", "koala|🐨", "karate|🥋", "boxeo|🥊", "sándwich|🥪", "saxofón|🎷", "kilo", "examen", "wifi", "Félix", "Xavi"],
    frases: ["Félix va en taxi.|🚕", "El koala duerme en el árbol.|🐨", "Me como un kiwi.|🥝", "Mi hermano hace karate.|🥋", "Xavi toca el saxofón.|🎷", "Quiero un sándwich.|🥪"],
    cuento: {
      titulo: "El taxi de Félix",
      lineas: ["Félix tiene un taxi amarillo.", "Un día sube un koala.", "—¡Al zoo, por favor!", "Después sube un canguro con un kiwi.", "—¡Al zoo, por favor!", "Félix llega al zoo con su taxi lleno de animales.", "¡El koala le paga con un kiwi!"],
      preguntas: [["Félix tiene un taxi.", true], ["Sube un elefante.", false], ["El koala paga con un kiwi.", true]],
    },
  },
  {
    nr: 27, letra: "pl bl cl fl gl", titulo: "Sílabas con l: pla, bla, cla…", claves: ["trabada-l"], nombre: "pla, bla, cla, fla, gla",
    silabas: ["pla", "ple", "pli", "plo", "plu", "bla", "cla", "fla", "gla"],
    tip: { nl: "Twee medeklinkers samen, zonder klinker ertussen: p-l-a wordt pla (pla-to).", es: "Dos consonantes juntas: pla-to, glo-bo." },
    palabras: ["plato|🍽️", "playa|🏖️", "plátano|🍌", "flor|🌸", "globo|🎈", "regla|📏", "bicicleta|🚲", "pluma|🪶", "flamenco|🦩", "flecha|🏹", "planeta|🪐", "flauta|🪈", "blanco", "clase", "Pablo", "Clara"],
    frases: ["Pablo come un plátano.|🍌", "Clara tiene un globo.|🎈", "En la playa hay arena.|🏖️", "El flamenco es rosa.|🦩", "Voy al colegio en bicicleta.|🚲", "La flor es blanca.|🌸"],
    cuento: {
      titulo: "El globo de Clara",
      lineas: ["Clara tiene un globo azul.", "Un día de viento, ¡plof!, el globo se escapa.", "El globo vuela por la playa, por el pueblo, por el bosque.", "Clara lo busca y lo busca.", "Al final, el globo baja…", "¡en el plato de Pablo!"],
      preguntas: [["El globo es azul.", true], ["Clara tiene un globo blanco.", false], ["El globo baja en el plato de Pablo.", true]],
    },
  },
  {
    nr: 28, letra: "pr br tr dr cr fr gr", titulo: "Sílabas con r: tra, bra, pre…", claves: ["trabada-r"], nombre: "pra, bra, tra, dra, cra, fra, gra",
    silabas: ["pra", "bra", "tra", "dra", "cra", "fra", "gra", "tre", "bro", "pri"],
    tip: { nl: "Zelfde truc met r: t-r-e wordt tre (tren). De r is hier kort.", es: "Dos consonantes juntas: tren, li-bro." },
    palabras: ["tren|🚆", "fresa|🍓", "brazo|💪", "cabra|🐐", "libro|📖", "dragón|🐉", "cocodrilo|🐊", "tigre|🐅", "princesa|👸", "cebra|🦓", "trompeta|🎺", "estrella|⭐", "sombrero|👒", "grande", "otro", "cuatro", "Pedro"],
    frases: ["Pedro lee un libro.|📖", "El tren va muy rápido.|🚆", "La princesa tiene un dragón.|🐉", "El tigre es grande.|🐅", "Me gustan las fresas.|🍓", "Por la noche veo una estrella.|⭐"],
    cuento: {
      titulo: "La princesa y el dragón",
      lineas: ["Había una vez una princesa muy valiente.", "Se llamaba Bruna.", "En el castillo vivía un dragón grande y verde.", "Todos tenían miedo del dragón.", "Pero Bruna no.", "Un día, Bruna le llevó un libro.", "—¿Me lees un cuento? —preguntó el dragón.", "Desde entonces, son grandes amigos."],
      preguntas: [["La princesa se llamaba Bruna.", true], ["Bruna tenía miedo del dragón.", false], ["El dragón quería un cuento.", true]],
    },
  },
  {
    nr: 29, letra: "📖", titulo: "Cuento: El partido", claves: [], soloCuento: true,
    cuento: {
      titulo: "El partido",
      lineas: [
        "Hoy es sábado y hay partido de fútbol.",
        "Leo se pone la camiseta azul y las botas.",
        "Su equipo juega contra el equipo rojo.",
        "El equipo rojo marca un gol. ¡Uno a cero!",
        "Leo corre mucho, pero no toca la pelota.",
        "Al final, su amiga Lucía le pasa la pelota.",
        "Leo chuta muy fuerte…",
        "¡Gol! ¡Uno a uno!",
        "Todos abrazan a Leo. ¡Qué buen partido!",
      ],
      preguntas: [["El partido es el sábado.", true], ["Leo lleva la camiseta roja.", false], ["Lucía le pasa la pelota a Leo.", true], ["Al final ganan dos a uno.", false]],
    },
  },
  {
    nr: 30, letra: "📖", titulo: "Cuento: La excursión", claves: [], soloCuento: true,
    cuento: {
      titulo: "La excursión",
      lineas: [
        "El lunes, la clase de tercero va de excursión al bosque.",
        "La profesora dice: «No os separéis del grupo».",
        "Los niños ven árboles muy altos, setas y un río.",
        "De repente, Marta grita: «¡Mirad, un ciervo!».",
        "El ciervo los mira, quieto como una estatua.",
        "Después salta y desaparece entre los árboles.",
        "A la hora de comer, todos se sientan junto al río.",
        "Marta saca su bocadillo y dice: «¡Este es el mejor día del curso!».",
      ],
      preguntas: [["La clase va a la playa.", false], ["Marta ve un ciervo.", true], ["El ciervo se queda con los niños.", false], ["Comen junto al río.", true]],
    },
  },
];

// ---------- letters per woord ----------
// Welke "klanktekens" heeft een woord nodig? Bijvoorbeeld "queso" → qu, vocal, s.
// Zo kan elke les controleren of al zijn woorden leesbaar zijn met wat het kind al kent.
const ACCENT = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };
export function grafemas(woord) {
  const w = woord.toLowerCase().split("").map((c) => ACCENT[c] || c).join("");
  const uit = new Set();
  const KL = "aeiouü";
  for (let i = 0; i < w.length; i++) {
    const c = w[i], na = w[i + 1] || "", twee = c + na;
    if (KL.includes(c)) { uit.add("vocal"); continue; }
    if (!/[a-zñ]/.test(c)) continue;
    if (twee === "ch" || twee === "ll") { uit.add(twee); i++; continue; }
    if (twee === "rr") { uit.add("rr"); i++; continue; }
    if (twee === "qu") { uit.add("qu"); i++; continue; }
    if (c === "g" && (na === "u" || na === "ü") && /[eiü]/.test(w[i + 2] || "") ) { uit.add("gu"); i++; continue; }
    if (c === "g" && na === "ü") { uit.add("gu"); i++; continue; }
    if (c === "g" && /[ei]/.test(na)) { uit.add("ge"); continue; }
    if (c === "c" && /[ei]/.test(na)) { uit.add("ce"); continue; }
    if (c === "r" && (i === 0 || "nls".includes(w[i - 1]))) { uit.add("rr"); continue; }
    if (/[bcfgp]/.test(c) && na === "l") uit.add("trabada-l");
    if (/[bcdfgpt]/.test(c) && na === "r") uit.add("trabada-r");
    uit.add(c);
  }
  return uit;
}

// Alle klanktekens die je kent na les nr (inclusief die les zelf).
export function bekendNa(nr) {
  const s = new Set();
  for (const l of LECCIONES) if (l.nr <= nr) l.claves.forEach((k) => s.add(k));
  if (nr >= 28) s.add("*"); // na de laatste letterles mag alles
  return s;
}

// Woorden van een zin (zonder leestekens), om op te tikken en te controleren.
export const woordenVan = (zin) => zin.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || [];

// Ontbrekende klanktekens van een tekst bij les nr, bijv. ["ch"]. Leeg = goed leesbaar.
export function onbekend(tekst, nr) {
  const k = bekendNa(nr);
  if (k.has("*")) return [];
  const mis = new Set();
  for (const w of woordenVan(tekst)) for (const g of grafemas(w)) if (!k.has(g)) mis.add(`${g} (${w})`);
  return [...mis];
}

// Splits "tekst|emoji".
export const deel = (s) => { const [t, e] = s.split("|"); return { t, e: e || null }; };

// Alle teksten die worden voorgelezen (voor de opgenomen stemmen).
export function textosLectura() {
  const uit = new Set();
  for (const l of LECCIONES) {
    (l.silabas || []).forEach((s) => uit.add(s));
    if (l.nombre) uit.add(l.nombre);
    for (const lijst of [l.inicio, l.palabras, l.frases]) (lijst || []).forEach((x) => uit.add(deel(x).t));
    if (l.cuento) {
      uit.add(l.cuento.titulo);
      l.cuento.lineas.forEach((x) => { uit.add(x); woordenVan(x).forEach((w) => uit.add(w)); });
      (l.cuento.preguntas || []).forEach(([p]) => uit.add(p));
    }
  }
  return [...uit];
}
