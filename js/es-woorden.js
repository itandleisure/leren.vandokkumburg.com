// Spaanse woordenbank: honderden woorden met plaatje (emoji) en Nederlandse vertaling, per thema.
// Gebruikt door Leer la palabra (niveaus 1–4 worden automatisch gevuld op lettergreepvorm),
// Woordjes en het Sílabas-spel. Nieuwe woorden: achteraan bij een thema, als "spaans|nederlands|emoji".
// Liefst een plaatje dat nog niet gebruikt is, zodat de keuzes in een vraag altijd te onderscheiden zijn.

import { silabasES } from "./hakken.js";

const THEMAS = {
  animales: [
    "gato|kat|🐈", "perro|hond|🐕", "pato|eend|🦆", "vaca|koe|🐄", "cerdo|varken|🐖", "oveja|schaap|🐑",
    "cabra|geit|🐐", "caballo|paard|🐎", "burro|ezel|🫏", "gallina|kip|🐔", "gallo|haan|🐓", "pollito|kuikentje|🐤",
    "conejo|konijn|🐇", "ratón|muis|🐁", "rata|rat|🐀", "ardilla|eekhoorn|🐿️", "erizo|egel|🦔", "zorro|vos|🦊",
    "lobo|wolf|🐺", "oso|beer|🐻", "panda|panda|🐼", "koala|koala|🐨", "tigre|tijger|🐅", "león|leeuw|🦁",
    "leopardo|luipaard|🐆", "cebra|zebra|🦓", "jirafa|giraf|🦒", "elefante|olifant|🐘", "mono|aap|🐒", "gorila|gorilla|🦍",
    "camello|kameel|🐫", "canguro|kangoeroe|🦘", "hipopótamo|nijlpaard|🦛", "rinoceronte|neushoorn|🦏", "ciervo|hert|🦌", "bisonte|bizon|🦬",
    "murciélago|vleermuis|🦇", "nutria|otter|🦦", "mapache|wasbeer|🦝", "castor|bever|🦫", "llama|lama|🦙", "jabalí|wild zwijn|🐗",
    "pájaro|vogel|🐦", "águila|arend|🦅", "búho|uil|🦉", "loro|papegaai|🦜", "pingüino|pinguïn|🐧", "flamenco|flamingo|🦩",
    "pavo|kalkoen|🦃", "paloma|duif|🕊️", "cisne|zwaan|🦢", "pavo real|pauw|🦚", "dodo|dodo|🦤", "pez|vis|🐟",
    "pez tropical|tropische vis|🐠", "pez globo|kogelvis|🐡", "tiburón|haai|🦈", "ballena|walvis|🐋", "delfín|dolfijn|🐬", "foca|zeehond|🦭",
    "pulpo|octopus|🐙", "calamar|inktvis|🦑", "cangrejo|krab|🦀", "langosta|kreeft|🦞", "gamba|garnaal|🦐", "medusa|kwal|🪼",
    "tortuga|schildpad|🐢", "cocodrilo|krokodil|🐊", "serpiente|slang|🐍", "lagarto|hagedis|🦎", "rana|kikker|🐸", "dinosaurio|dinosaurus|🦕",
    "caracol|slak|🐌", "mariposa|vlinder|🦋", "abeja|bij|🐝", "hormiga|mier|🐜", "mariquita|lieveheersbeestje|🐞", "araña|spin|🕷️",
    "mosca|vlieg|🪰", "mosquito|mug|🦟", "gusano|worm|🪱", "escarabajo|kever|🪲", "grillo|krekel|🦗", "escorpión|schorpioen|🦂",
    "unicornio|eenhoorn|🦄", "dragón|draak|🐉",
  ],
  frutas: [
    "manzana|appel|🍎", "pera|peer|🍐", "plátano|banaan|🍌", "naranja|sinaasappel|🍊", "limón|citroen|🍋", "uva|druif|🍇",
    "fresa|aardbei|🍓", "cereza|kers|🍒", "sandía|watermeloen|🍉", "melón|meloen|🍈", "piña|ananas|🍍", "mango|mango|🥭",
    "kiwi|kiwi|🥝", "melocotón|perzik|🍑", "coco|kokosnoot|🥥", "arándano|blauwe bes|🫐", "aguacate|avocado|🥑", "tomate|tomaat|🍅",
    "zanahoria|wortel|🥕", "patata|aardappel|🥔", "maíz|maïs|🌽", "pepino|komkommer|🥒", "lechuga|sla|🥬", "brócoli|broccoli|🥦",
    "cebolla|ui|🧅", "ajo|knoflook|🧄", "pimiento|paprika|🫑", "berenjena|aubergine|🍆", "seta|paddenstoel|🍄", "cacahuete|pinda|🥜",
    "castaña|kastanje|🌰", "guisante|erwt|🫛", "jengibre|gember|🫚", "aceituna|olijf|🫒",
  ],
  comida: [
    "pan|brood|🍞", "queso|kaas|🧀", "huevo|ei|🥚", "leche|melk|🥛", "mantequilla|boter|🧈", "pizza|pizza|🍕",
    "hamburguesa|hamburger|🍔", "patatas fritas|patat|🍟", "sándwich|broodje|🥪", "taco|taco|🌮", "burrito|burrito|🌯",
    "sopa|soep|🍲", "ensalada|salade|🥗", "arroz|rijst|🍚", "espaguetis|spaghetti|🍝", "paella|paella|🥘", "pollo|kippenbout|🍗",
    "carne|vlees|🥩", "beicon|spek|🥓", "salchicha|worst|🌭", "tortita|pannenkoek|🥞", "gofre|wafel|🧇", "cruasán|croissant|🥐",
    "rosquilla|donut|🍩", "galleta|koekje|🍪", "pastel|taart|🎂", "tarta|taartpunt|🍰", "magdalena|cupcake|🧁", "chocolate|chocolade|🍫",
    "caramelo|snoepje|🍬", "piruleta|lolly|🍭", "helado|ijsje|🍦", "polo|waterijsje|🍧", "palomitas|popcorn|🍿", "miel|honing|🍯",
    "sal|zout|🧂", "agua|water|💧", "zumo|sap|🧃", "café|koffie|☕", "té|thee|🍵", "pretzel|pretzel|🥨",
    "empanada|pasteitje|🥟", "flan|pudding|🍮", "brocheta|spies|🍢", "sushi|sushi|🍣", "fideos|noedels|🍜", "barra de pan|stokbrood|🥖",
  ],
  casa: [
    "casa|huis|🏠", "puerta|deur|🚪", "ventana|raam|🪟", "cama|bed|🛏️", "silla|stoel|🪑", "sofá|bank|🛋️",
    "mesa|tafel|🍽️", "vela|kaars|🕯️", "reloj|klok|🕰️", "espejo|spiegel|🪞", "ducha|douche|🚿",
    "bañera|bad|🛁", "váter|wc|🚽", "jabón|zeep|🧼", "esponja|spons|🧽", "cepillo de dientes|tandenborstel|🪥", "papel higiénico|wc-papier|🧻",
    "llave|sleutel|🔑", "escoba|bezem|🧹", "cesta|mand|🧺", "cubo|emmer|🪣", "plato|bord|🥣", "cuchara|lepel|🥄",
    "tenedor|vork|🍴", "cuchillo|mes|🔪", "vaso|glas|🥃", "tetera|theepot|🫖", "botella|fles|🍾", "sartén|koekenpan|🍳",
    "nevera|koelkast|🧊", "teléfono|telefoon|📱", "ordenador|computer|💻", "televisión|televisie|📺", "radio|radio|📻", "cámara|camera|📷",
    "regalo|cadeau|🎁", "globo|ballon|🎈", "caja|doos|📦", "bolsa|tas|👜", "maleta|koffer|🧳", "paraguas|paraplu|☂️",
    "tijeras|schaar|✂️", "martillo|hamer|🔨", "escalera|ladder|🪜", "candado|slot|🔒", "imán|magneet|🧲",
    "carta|brief|✉️", "sobre|envelop|📩", "periódico|krant|📰", "bombilla|gloeilamp|💡",
  ],
  ropa: [
    "camiseta|t-shirt|👕", "pantalón|broek|👖", "vestido|jurk|👗", "pantalón corto|korte broek|🩳", "abrigo|jas|🧥", "bufanda|sjaal|🧣",
    "guantes|handschoenen|🧤", "calcetín|sok|🧦", "zapato|schoen|👞", "zapatilla|sportschoen|👟", "bota|laars|👢", "sandalia|sandaal|🩴",
    "gorra|pet|🧢", "sombrero|hoed|👒", "corona|kroon|👑", "gafas|bril|👓", "gafas de sol|zonnebril|🕶️", "bolso|handtas|👛",
    "mochila|rugzak|🎒", "anillo|ring|💍", "collar|ketting|📿", "bañador|badpak|🩱", "bikini|bikini|👙",     "corbata|stropdas|👔", "chaleco|vest|🦺", "casco|helm|⛑️", "botón|knoop|🔘",
  ],
  cuerpo: [
    "mano|hand|✋", "pie|voet|🦶", "pierna|been|🦵", "brazo|arm|💪", "ojos|ogen|👀",
    "nariz|neus|👃", "oreja|oor|👂", "boca|mond|👄", "diente|tand|🦷", "lengua|tong|👅", "cara|gezicht|🙂",
    "pelo|haar|💇", "corazón|hart|❤️", "hueso|bot|🦴", "cerebro|hersenen|🧠", "dedo|vinger|👆", "pulgar|duim|👍",
    "uña|nagel|💅", "pulmones|longen|🫁", "barba|baard|🧔", "beso|kus|💋", "puño|vuist|✊", "aplauso|applaus|👏",
  ],
  naturaleza: [
    "sol|zon|☀️", "luna|maan|🌙", "estrella|ster|⭐", "nube|wolk|☁️", "lluvia|regen|🌧️", "nieve|sneeuw|❄️",
    "rayo|bliksem|⚡", "arcoíris|regenboog|🌈", "viento|wind|🌬️", "tornado|tornado|🌪️", "niebla|mist|🌫️", "fuego|vuur|🔥",
    "gota|druppel|💦", "ola|golf|🌊", "mar|zee|🏖️", "isla|eiland|🏝️", "montaña|berg|⛰️", "volcán|vulkaan|🌋",
    "árbol|boom|🌳", "pino|dennenboom|🌲", "palmera|palmboom|🌴", "cactus|cactus|🌵", "flor|bloem|🌸", "rosa|roos|🌹",
    "girasol|zonnebloem|🌻", "tulipán|tulp|🌷", "hoja|blad|🍃", "trébol|klaver|☘️", "hoja seca|herfstblad|🍂", "piedra|steen|🪨",
    "planeta|planeet|🪐", "tierra|aarde|🌍", "meteorito|meteoriet|☄️", "desierto|woestijn|🏜️", "bosque|bos|🏞️", "rama|tak|🪵",
    "concha|schelp|🐚", "semilla|zaadje|🌱", "hierba|gras|🌾", "luna llena|volle maan|🌕", "sol y nubes|half bewolkt|⛅", "copo de nieve|sneeuwvlok|🌨️",
  ],
  transporte: [
    "coche|auto|🚗", "autobús|bus|🚌", "tren|trein|🚆", "avión|vliegtuig|✈️", "barco|boot|⛵", "bici|fiets|🚲",
    "moto|motor|🏍️", "camión|vrachtwagen|🚚", "taxi|taxi|🚕", "tractor|tractor|🚜", "cohete|raket|🚀", "helicóptero|helikopter|🚁",
    "ambulancia|ambulance|🚑", "coche de policía|politieauto|🚓", "camión de bomberos|brandweerauto|🚒", "patinete|step|🛴", "monopatín|skateboard|🛹", "metro|metro|🚇",
    "tranvía|tram|🚊", "barca|roeiboot|🛶", "lancha|speedboot|🚤", "ferri|veerboot|⛴️", "paracaídas|parachute|🪂", "furgoneta|busje|🚐",
    "semáforo|stoplicht|🚦", "gasolinera|tankstation|⛽", "ancla|anker|⚓", "puente|brug|🌉", "carretera|weg|🛣️", "rueda|wiel|🛞",
    "platillo volante|vliegende schotel|🛸", "teleférico|kabelbaan|🚡", "carrito|winkelwagen|🛒", "silla de ruedas|rolstoel|🦽",
  ],
  escuela: [
    "libro|boek|📕", "lápiz|potlood|✏️", "bolígrafo|pen|🖊️", "pincel|kwast|🖌️", "cera|krijtje|🖍️", "regla|liniaal|📏",
    "cuaderno|schrift|📓", "mapa|kaart|🗺️", "globo terráqueo|globe|🌐", "calculadora|rekenmachine|🧮", "lupa|vergrootglas|🔍", "papel|papier|📄",
    "escuela|school|🏫", "clip|paperclip|📎", "chincheta|punaise|📌", "carpeta|map|📁", "calendario|kalender|📅",
    "microscopio|microscoop|🔬", "telescopio|telescoop|🔭", "paleta|palet|🎨", "crema|crème|🧴", "diploma|diploma|📜", "campana|bel|🔔",
  ],
  juegos: [
    "pelota|bal|⚽", "baloncesto|basketbal|🏀", "raqueta|racket|🎾", "cometa|vlieger|🪁", "muñeca|pop|🪆", "osito|knuffelbeer|🧸",
    "dado|dobbelsteen|🎲", "puzle|puzzel|🧩", "disco volador|frisbee|🥏", "patines|rolschaatsen|🛼", "yoyó|jojo|🪀",
    "tambor|trommel|🥁", "guitarra|gitaar|🎸", "piano|piano|🎹", "trompeta|trompet|🎺", "violín|viool|🎻", "flauta|fluit|🪈",
    "micrófono|microfoon|🎤", "auriculares|koptelefoon|🎧", "medalla|medaille|🏅", "copa|beker|🏆", "bandera|vlag|🚩", "petardo|vuurwerk|🎆",
    "piñata|piñata|🪅", "circo|circus|🎪", "payaso|clown|🤡", "fantasma|spook|👻", "robot|robot|🤖", "pirata|piraat|🏴‍☠️",
    "castillo|kasteel|🏰", "tienda de campaña|tent|⛺", "noria|reuzenrad|🎡", "tobogán|glijbaan|🛝", "tiovivo|draaimolen|🎠", "videojuego|computerspel|🎮",
    "esquí|ski|🎿", "trineo|slee|🛷", "caña de pescar|hengel|🎣", "bolos|bowling|🎳", "diana|dartbord|🎯", "ajedrez|schaken|♟️",
    "boxeo|boksen|🥊", "natación|zwemmen|🏊", "surf|surfen|🏄", "hockey|hockey|🏑", "béisbol|honkbal|⚾", "voleibol|volleybal|🏐",
  ],
  personas: [
    "bebé|baby|👶", "niño|jongen|👦", "niña|meisje|👧", "hombre|man|👨", "mujer|vrouw|👩", "abuelo|opa|👴",
    "abuela|oma|👵", "familia|gezin|👪", "médico|dokter|🧑‍⚕️", "policía|politieagent|👮", "bombero|brandweerman|🧑‍🚒", "cocinero|kok|🧑‍🍳",
    "granjero|boer|🧑‍🌾", "maestro|leraar|🧑‍🏫", "astronauta|astronaut|🧑‍🚀", "pintor|schilder|🧑‍🎨", "cantante|zanger|🧑‍🎤", "princesa|prinses|👸",
    "príncipe|prins|🤴", "hada|fee|🧚", "bruja|heks|🧙", "sirena|zeemeermin|🧜", "vampiro|vampier|🧛", "superhéroe|superheld|🦸",
    "Papá Noel|kerstman|🎅", "ninja|ninja|🥷", "detective|detective|🕵️", "mecánico|monteur|🧑‍🔧", "científico|wetenschapper|🧑‍🔬",
  ],
  lugares: [
    "hospital|ziekenhuis|🏥", "banco|bank|🏦", "hotel|hotel|🏨", "tienda|winkel|🏪", "iglesia|kerk|⛪", "fábrica|fabriek|🏭",
    "estadio|stadion|🏟️", "torre|toren|🗼", "fuente|fontein|⛲", "ciudad|stad|🏙️", "pueblo|dorp|🏘️", "cabaña|hut|🛖",
    "estación|station|🚉", "aeropuerto|vliegveld|🛫", "oficina de correos|postkantoor|🏤", "museo|museum|🏛️",
    "estatua|standbeeld|🗽", "sombrilla|parasol|⛱️",
  ],
  formas: [
    "círculo|cirkel|⚪", "cuadrado|vierkant|🟥", "triángulo|driehoek|🔺", "rombo|ruit|🔷", "flecha|pijl|➡️", "cruz|kruis|❌",
    "rojo|rood|🔴", "azul|blauw|🔵", "verde|groen|🟢", "amarillo|geel|🟡", "morado|paars|🟣",
    "negro|zwart|⚫", "marrón|bruin|🟤", "blanco|wit|🤍",   ],
  emociones: [
    "feliz|blij|😀", "triste|verdrietig|😢", "enfadado|boos|😠", "sorpresa|verrassing|😮", "miedo|bang|😱", "cansado|moe|😴",
    "risa|lachen|😂", "amor|liefde|😍", "frío|koud|🥶", "calor|warm|🥵", "enfermo|ziek|🤒", "guiño|knipoog|😉",
    "silencio|stil|🤫", "pensar|denken|🤔", "llorar|huilen|😭", "dormir|slapen|💤", "saludar|zwaaien|👋", "bailar|dansen|💃",
    "correr|rennen|🏃", "leer|lezen|📖", "escribir|schrijven|✍️", "cantar|zingen|🎶", "rico|lekker|😋",
  ],
};

export const ES_WOORDEN = Object.entries(THEMAS).flatMap(([thema, lijst]) =>
  lijst.map((r) => {
    const [es, nl, plaatje] = r.split("|");
    return { es, nl, plaatje, thema };
  })
);

// Losse woorden (zonder spatie) voor de lees- en lettergreepspellen.
export const ES_LOSSE_WOORDEN = ES_WOORDEN.filter((w) => !w.es.includes(" ") && /^[a-záéíóúüñ]+$/.test(w.es));

// Leenwoorden die niet volgens de Spaanse leesregels gaan: wel bij Woordjes, niet bij lezen en sílabas.
const LEENWOORDEN = new Set(["sándwich", "hockey", "pretzel", "surf", "sushi", "kiwi", "ferri", "puzle", "clip", "koala", "bikini", "taxi", "dodo", "ninja", "boxeo"]);
export const ES_LEESWOORDEN = ES_LOSSE_WOORDEN.filter((w) => !LEENWOORDEN.has(w.es));

// Extra zinnen voor Leer la palabra (niveaus 5–7), naast die in woorden.js. "zin|emoji".
const r = (lijst) => lijst.map((x) => { const [nl, plaatje] = x.split("|"); return { nl, plaatje }; });
export const FRASES_CORTAS = r([
  "La rana salta.|🐸", "El pato nada.|🦆", "Mi gato es gris.|🐈‍⬛", "La luna brilla.|🌙", "Tengo una pelota.|⚽",
  "El tren pita.|🚆", "La vaca come hierba.|🐄", "Me gusta la pizza.|🍕", "El oso tiene sueño.|🐻", "Mira la estrella.|⭐",
  "La niña canta.|👧", "Hace frío.|🥶", "El coche es rojo.|🚗", "Bebo leche.|🥛", "La flor es bonita.|🌸",
  "El mono come.|🐒", "Hay una nube.|☁️", "El pollito pía.|🐤", "Abro la puerta.|🚪", "La abeja vuela.|🐝",
  "El caracol va lento.|🐌", "Toco el tambor.|🥁", "Como una pera.|🍐", "La tortuga duerme.|🐢", "Llevo mi gorra.|🧢",
  "El avión sube.|✈️", "Pinto con ceras.|🖍️", "La mesa es de madera.|🪵", "Mi mamá ríe.|😂", "El dado tiene seis lados.|🎲",
]);
export const FRASES_LARGAS = r([
  "La jirafa tiene el cuello muy largo.|🦒", "En verano vamos a la playa con la familia.|🏖️", "El bombero apaga el fuego con agua.|🧑‍🚒",
  "Mi hermano juega al fútbol en el patio.|⚽", "El pirata busca un tesoro en la isla.|🏴‍☠️", "La mariquita es roja con puntos negros.|🐞",
  "Por la noche miramos las estrellas.|🌌", "El médico cura a los niños enfermos.|🧑‍⚕️", "El panadero hace pan muy temprano.|🥖",
  "La ballena es el animal más grande del mar.|🐋", "Después del colegio como un bocadillo.|🥪", "El dragón vive en una cueva oscura.|🐉",
  "Mi abuela cocina una paella los domingos.|🥘", "El caballo corre rápido por el campo.|🐎", "Cuando hace sol me pongo las gafas de sol.|🕶️",
  "El robot camina y habla como una persona.|🤖", "La princesa vive en un castillo grande.|🏰", "Los pájaros cantan en el árbol por la mañana.|🐦",
  "En invierno cae nieve en la montaña.|🏔️", "El cocinero prepara una sopa caliente.|🍲", "Mi perro mueve la cola cuando está contento.|🐕",
  "Los astronautas viajan al espacio en un cohete.|🧑‍🚀", "El payaso del circo nos hace reír.|🤡", "La profesora escribe en la pizarra.|🧑‍🏫",
  "Hoy llevo mi mochila nueva al colegio.|🎒", "El cangrejo camina de lado por la arena.|🦀", "Para mi cumpleaños hay globos y tarta.|🎈",
  "El tiburón tiene muchos dientes afilados.|🦈", "Las fresas son rojas y dulces.|🍓", "El tractor trabaja en la granja.|🚜",
]);
export const ADIVINANZAS = r([
  "Tengo cuello largo y manchas marrones. ¿Qué soy?|🦒", "Doy leche y digo muu. ¿Qué soy?|🐄", "Salgo por la noche y brillo en el cielo. No soy la luna. ¿Qué soy?|⭐",
  "Soy roja y pequeña, y tengo las semillas por fuera. ¿Qué soy?|🍓", "Tengo teclas blancas y negras y hago música. ¿Qué soy?|🎹", "Me usas para cortar papel. ¿Qué soy?|✂️",
  "Vivo en el mar, soy muy grande y echo agua por la cabeza. ¿Qué soy?|🐋", "Tengo agujas pero no sé coser. Te digo la hora. ¿Qué soy?|🕰️", "Tengo alas de colores y antes era una oruga. ¿Qué soy?|🦋",
  "Soy blanco y frío, y caigo del cielo en invierno. ¿Qué soy?|❄️", "Me pones en los pies cuando hace frío, antes de los zapatos. ¿Qué soy?|🧦", "Hago miel y vivo en una colmena. ¿Qué soy?|🐝",
  "Tengo siete colores y salgo después de la lluvia. ¿Qué soy?|🌈", "Me abres para entrar en casa. ¿Qué soy?|🚪", "Salto mucho y llevo a mi bebé en una bolsa. ¿Qué soy?|🦘",
  "Soy verde, vivo en el charco y digo croac. ¿Qué soy?|🐸", "Tengo dos ruedas y un motor, y hago mucho ruido. ¿Qué soy?|🏍️", "Soy de hielo y de muchos sabores. Me comes en verano. ¿Qué soy?|🍦",
  "Tengo corona pero no soy rey. Soy una fruta amarilla. ¿Qué soy?|🍍", "Sirvo para ver de lejos las estrellas. ¿Qué soy?|🔭", "Soy pequeña y sirvo para abrir la puerta. ¿Qué soy?|🔑",
  "Tengo ocho brazos y vivo en el mar. ¿Qué soy?|🐙", "Vuelo en el cielo atada a un hilo largo. ¿Qué soy?|🪁", "Tengo rayas negras y blancas, y parezco un caballo. ¿Qué soy?|🦓",
  "Soy el rey de la selva. ¿Qué soy?|🦁",
]);

// ---------- niveaus automatisch vullen ----------

const KLINKER = "aeiouáéíóúü";
const zonderAccent = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "");

// Leesniveau van een los woord: 1 = twee directe lettergrepen (ga-to), 2 = drie directe (ca-ba-llo),
// 3 = met inversa of tweeklank (sol, ár-bol, pie-dra niet), 4 = trabada (pl, br, tr…) of lang.
export function leesNiveauES(woord) {
  const s = silabasES(woord);
  const t = s.map((x) => x.replace(/ch|ll|rr|qu|gu(?=[eiéí])/g, "C"));
  const direct = t.every((x) => new RegExp(`^[^${KLINKER}]?[${KLINKER}]$`).test(x));
  const traba = t.some((x) => /^[bcfgpt][lr]|^dr/.test(x));
  if (direct && s.length === 2) return 1;
  if (direct && s.length === 3) return 2;
  if (!traba && s.length <= 3) return 3;
  return 4;
}

// Voegt de woorden uit de bank toe aan de woordniveaus (1–4) en de extra zinnen aan 5–7.
export function bouwNivelesES(basis) {
  const extra = { 5: FRASES_CORTAS, 6: FRASES_LARGAS, 7: ADIVINANZAS };
  return basis.map((n) => {
    const bestaand = new Set(n.items.map((i) => i.nl));
    const nieuw = n.zin
      ? extra[n.nr] || []
      : ES_LEESWOORDEN.filter((w) => leesNiveauES(w.es) === n.nr).map((w) => ({ nl: w.es, plaatje: w.plaatje }));
    return { ...n, items: [...n.items, ...nieuw.filter((i) => !bestaand.has(i.nl))] };
  });
}

// Sílabas-spel: alle woorden uit de bank bij hun eerste lettergreep (alleen eenvoudige, zoals ma, pe, lu).
export function bouwSilabas(basis) {
  const uit = {};
  for (const [s, lijst] of Object.entries(basis)) uit[s] = [...lijst];
  for (const w of ES_LEESWOORDEN) {
    const eerste = zonderAccent(silabasES(w.es)[0]);
    if (!/^[bcdfgjlmnprstvz][aeiou]$/.test(eerste)) continue; // geen ca/ce-verwarring met k/z-klank
    if (/^(ce|ci|ge|gi)$/.test(eerste)) continue;
    (uit[eerste] ||= []);
    if (!uit[eerste].some((x) => x.w === w.es)) uit[eerste].push({ w: w.es, p: w.plaatje });
  }
  return uit;
}
