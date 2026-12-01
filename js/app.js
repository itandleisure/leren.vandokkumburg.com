import { NIVEAUS, STICKERS, STERREN_PER_STICKER } from "./woorden.js";
import * as opslag from "./opslag.js";
import { spreek, spreekReeks, spreekTweeKeer, kanSpreken } from "./spraak.js";
import { KLANKEN, KLANK_NIVEAUS } from "./klanken.js";
import { REKEN_NIVEAUS, maakSom, maakTelvraag, startNiveau } from "./rekenen.js";

const app = document.getElementById("app");

// ---------- hulpjes ----------
const schud = (lijst) => {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const willekeurig = (lijst) => lijst[Math.floor(Math.random() * lijst.length)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const niveau = (nr) => NIVEAUS.find((n) => n.nr === nr);

// Uitleg in het Nederlands en het Spaans, elk met een vlaggetje ervoor.
function tweetalig(nl, es, klasse = "opdracht") {
  return `<div class="tweetalig ${klasse}"><p>🇳🇱 ${nl}</p><p class="es">🇪🇸 ${es}</p></div>`;
}
// Alleen de Spaanse regel, onder een Nederlandse kop.
const esOnder = (tekst) => `<p class="ondertitel">🇪🇸 ${tekst}</p>`;

function toon(html) {
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

function melding(html, ms = 1800) {
  const el = document.createElement("div");
  el.className = "melding";
  el.innerHTML = html;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

// ---------- scherm: wie speelt er? ----------
function schermKiezen() {
  const eigen = ingelogd && opslag.kinderen().find((k) => k.userId === ingelogd.id);
  const kaarten = opslag
    .kinderen()
    .slice()
    .sort((a, b) => (b === eigen) - (a === eigen))
    .map(
      (k) => `
      <button class="kindkaart" data-kind="${k.id}">
        <span class="avatar">${k.avatar}</span>
        <span class="naam">${esc(k.naam)}</span>
        <span class="sterren">⭐ ${opslag.voortgang(k.id).sterren}</span>
      </button>`
    )
    .join("");
  toon(`
    <a class="terug familie" href="https://familie.vandokkumburg.com/">🏠 Familie</a>
    <h1>Wie speelt er?</h1>
    ${esOnder("¿Quién juega?")}
    <div class="kindkaarten">${kaarten}</div>
    <button class="link" id="aanpassen">✏️ Namen aanpassen</button>
  `);
  app.querySelectorAll("[data-kind]").forEach((b) => (b.onclick = () => schermMenu(b.dataset.kind)));
  document.getElementById("aanpassen").onclick = schermAanpassen;
}

// ---------- scherm: namen en avatars aanpassen ----------
const AVATARS = ["🦖", "🦄", "🐯", "🐼", "🦊", "🐸", "🐱", "🐶", "🦁", "🐰", "🚀", "⚽"];

function schermAanpassen() {
  const rijen = opslag
    .kinderen()
    .map(
      (k) => `
      <fieldset class="aanpassen" data-kind="${k.id}">
        <label>Naam <input name="naam" value="${esc(k.naam)}" maxlength="20"></label>
        <label>Leeftijd <input name="leeftijd" type="number" min="2" max="14" value="${k.leeftijd}"></label>
        <div class="avatarkeuze">
          ${AVATARS.map((a) => `<button type="button" class="${a === k.avatar ? "gekozen" : ""}" data-avatar="${a}">${a}</button>`).join("")}
        </div>
      </fieldset>`
    )
    .join("");
  toon(`
    <h1>Namen aanpassen</h1>
    <form id="form">${rijen}<button class="groot" type="submit">Klaar</button></form>
  `);
  app.querySelectorAll(".avatarkeuze button").forEach(
    (b) =>
      (b.onclick = () => {
        b.parentElement.querySelectorAll("button").forEach((x) => x.classList.remove("gekozen"));
        b.classList.add("gekozen");
      })
  );
  document.getElementById("form").onsubmit = (e) => {
    e.preventDefault();
    app.querySelectorAll("fieldset[data-kind]").forEach((f) => {
      opslag.wijzigKind(f.dataset.kind, {
        naam: f.querySelector("[name=naam]").value.trim() || "Speler",
        leeftijd: Number(f.querySelector("[name=leeftijd]").value) || 6,
        avatar: f.querySelector(".gekozen")?.dataset.avatar || "🙂",
      });
    });
    schermKiezen();
  };
}

// ---------- vakken en spellen ----------
// Elk vak is een blokje met spellen. Een nieuw vak of spel toevoegen = hier
// een regel bijzetten en een functie schrijven die het spel start.
// `sub` mag een functie zijn die de voortgang krijgt; `jongEerst` zet een spel
// bovenaan bij kinderen onder de 6.
const VAKKEN = [
  {
    id: "nl",
    titel: "Nederlands",
    icoon: "🇳🇱",
    spellen: [
      {
        id: "lees",
        titel: "Lees het woord",
        icoon: "📖",
        sub: (v) => (v.niveau ? `Niveau ${v.niveau}: ${niveau(v.niveau).naam}` : "Begin met een korte test"),
        start: (kindId) => (opslag.voortgang(kindId).niveau ? speelLezen(kindId) : startToets(kindId)),
      },
      {
        id: "klank",
        titel: "Klankenspel",
        icoon: "🔤",
        sub: () => "Met welke letter begint het?",
        jongEerst: true,
        start: (kindId) => speelKlanken(kindId),
      },
    ],
  },
  {
    id: "es",
    titel: "Spaans",
    icoon: "🇪🇸",
    spellen: [
      {
        id: "es-woordjes",
        titel: "Woordjes",
        icoon: "🗣️",
        sub: () => "Hoor het Spaanse woord en kies het plaatje",
        start: (kindId) => speelSpaans(kindId),
      },
    ],
  },
  {
    id: "reken",
    titel: "Rekenen",
    icoon: "🔢",
    spellen: [
      {
        id: "tellen",
        titel: "Tellen",
        icoon: "🍎",
        sub: () => "Hoeveel zie je er?",
        jongEerst: true,
        start: (kindId) => speelTellen(kindId),
      },
      {
        id: "sommen",
        titel: "Sommen",
        icoon: "➕",
        sub: (v) => {
          const n = REKEN_NIVEAUS.find((x) => x.nr === v.rekenNiveau);
          return n ? `Niveau ${n.nr}: ${n.naam}` : "Plus, min, keer en delen";
        },
        start: (kindId) => speelSommen(kindId),
      },
    ],
  },
];

let huidigVak = null;
const terugNaarVak = (kindId) => (huidigVak ? schermVak(kindId, huidigVak) : schermMenu(kindId));

// ---------- scherm: vak kiezen ----------
function schermMenu(kindId) {
  huidigVak = null;
  const k = opslag.kind(kindId);
  const v = opslag.voortgang(kindId);
  const kaarten = VAKKEN.map(
    (vak) => `
      <button class="spelkaart vakkaart" data-vak="${vak.id}" ${vak.binnenkort ? "disabled" : ""}>
        <span class="icoon">${vak.icoon}</span>
        <span class="titel">${vak.titel}</span>
        <span class="sub">${vak.binnenkort ? "Komt binnenkort" : `${vak.spellen.length} ${vak.spellen.length === 1 ? "spel" : "spellen"}`}</span>
      </button>`
  ).join("");
  toon(`
    <a class="terug familie" href="https://familie.vandokkumburg.com/">🏠 Familie</a>
    ${ingelogd?.rol === "kind" ? "" : '<button class="terug" id="terug">← Wie speelt er?</button>'}
    <h1>${k.avatar} Hoi ${esc(k.naam)}!</h1>
    <p class="teller">⭐ ${v.sterren} sterren · ${v.stickers.length} stickers</p>
    ${tweetalig("Wat wil je leren?", "¿Qué quieres aprender?")}
    <div class="spellen">
      ${kaarten}
      <button class="spelkaart" id="album">
        <span class="icoon">🏅</span>
        <span class="titel">Stickerboek</span>
        <span class="sub">${v.stickers.length} van ${STICKERS.length}</span>
      </button>
    </div>
  `);
  const terugKnop = document.getElementById("terug");
  if (terugKnop) terugKnop.onclick = schermKiezen;
  document.getElementById("album").onclick = () => schermAlbum(kindId);
  app.querySelectorAll("[data-vak]").forEach((b) => (b.onclick = () => schermVak(kindId, b.dataset.vak)));
}

// ---------- scherm: spellen binnen een vak ----------
function schermVak(kindId, vakId) {
  huidigVak = vakId;
  const k = opslag.kind(kindId);
  const v = opslag.voortgang(kindId);
  const vak = VAKKEN.find((x) => x.id === vakId);
  let spellen = vak.spellen;
  if (k.leeftijd < 6) spellen = [...spellen.filter((s) => s.jongEerst), ...spellen.filter((s) => !s.jongEerst)];
  toon(`
    <button class="terug" id="terug">← Vakken</button>
    <h1>${vak.icoon} ${vak.titel}</h1>
    <p class="teller">⭐ ${v.sterren} sterren</p>
    <div class="spellen">
      ${spellen
        .map(
          (s) => `
      <button class="spelkaart" data-spel="${s.id}">
        <span class="icoon">${s.icoon}</span>
        <span class="titel">${s.titel}</span>
        <span class="sub">${s.sub(v)}</span>
      </button>`
        )
        .join("")}
    </div>
    ${vakId === "nl" && v.niveau ? `<button class="link" id="opnieuw">Leestest opnieuw doen</button>` : ""}
  `);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
  app.querySelectorAll("[data-spel]").forEach((b) => (b.onclick = () => vak.spellen.find((s) => s.id === b.dataset.spel).start(kindId)));
  const opnieuw = document.getElementById("opnieuw");
  if (opnieuw) opnieuw.onclick = () => startToets(kindId);
}

// ---------- scherm: stickerboek ----------
function schermAlbum(kindId) {
  const v = opslag.voortgang(kindId);
  const vakjes = STICKERS.map((s) => `<div class="vakje ${v.stickers.includes(s) ? "" : "leeg"}">${v.stickers.includes(s) ? s : "?"}</div>`).join("");
  const nog = STERREN_PER_STICKER - (v.sterren % STERREN_PER_STICKER);
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>Stickerboek</h1>
    ${esOnder("Álbum de pegatinas")}
    ${tweetalig(`Nog ${nog} ⭐ tot je volgende sticker`, `Faltan ${nog} ⭐ para tu próxima pegatina`, "teller")}
    <div class="album">${vakjes}</div>
  `);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
}

// ---------- een vraag: woord + drie plaatjes ----------
function maakVraag(nr, recent) {
  const items = niveau(nr).items;
  const kandidaten = items.filter((i) => !recent.includes(i.nl));
  const goed = willekeurig(kandidaten.length ? kandidaten : items);
  const fout = schud(items.filter((i) => i.plaatje !== goed.plaatje)).slice(0, 2);
  return { goed, opties: schud([goed, ...fout]) };
}

function toonVraag({ kop, vraag, nr, flits, onAntwoord, onTerug, taal = "nl-NL", voorlezen = false }) {
  const zin = nr === 4 && taal.startsWith("nl");
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div>${kop}</div>
    </div>
    <div class="woordvak">
      <div class="woord ${zin ? "zin" : ""}" id="woord">${esc(vraag.goed.nl)}</div>
      <button class="link verborgen" id="nogeens">👀 Nog eens zien</button>
    </div>
    ${zin ? tweetalig("Welk plaatje past bij de zin?", "¿Qué dibujo va con la frase?") : tweetalig("Welk plaatje hoort bij het woord?", "¿Qué dibujo va con la palabra?")}
    <div class="opties">
      ${vraag.opties.map((o, i) => `<button class="optie" data-i="${i}">${o.plaatje}</button>`).join("")}
    </div>
    <button class="link verborgen" id="luister">🔊 Luister</button>
  `);
  document.getElementById("terug").onclick = onTerug;

  const woordEl = document.getElementById("woord");
  const nogEl = document.getElementById("nogeens");
  if (flits) {
    const duur = nr >= 3 ? 1500 : 1000;
    setTimeout(() => {
      woordEl.classList.add("weg");
      nogEl.classList.remove("verborgen");
    }, duur + (zin ? 1500 : 0));
    nogEl.onclick = () => {
      woordEl.classList.remove("weg");
      nogEl.classList.add("verborgen");
    };
  }

  const luister = document.getElementById("luister");
  luister.onclick = () => spreek(vraag.goed.nl, taal);
  if (voorlezen) {
    luister.classList.remove("verborgen");
    spreek(vraag.goed.nl, taal);
  }

  let eersteKeer = true;
  app.querySelectorAll(".optie").forEach((b) => {
    b.onclick = () => {
      const keuze = vraag.opties[Number(b.dataset.i)];
      if (keuze === vraag.goed) {
        b.classList.add("goed");
        woordEl.classList.remove("weg");
        app.querySelectorAll(".optie").forEach((x) => (x.disabled = true));
        spreek(vraag.goed.nl, taal);
        onAntwoord(eersteKeer);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        woordEl.classList.remove("weg");
        if (kanSpreken()) luister.classList.remove("verborgen");
        if (voorlezen) spreek(vraag.goed.nl, taal);
      }
    };
  });
}

// ---------- instaptoets ----------
const TOETS_PER_NIVEAU = 3;

function startToets(kindId) {
  const k = opslag.kind(kindId);
  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>Even kijken wat je al kunt</h1>
    ${esOnder("Vamos a ver lo que ya sabes")}
    ${tweetalig(
      `${esc(k.naam)}, je krijgt een paar woorden te lezen. Tik op het plaatje dat erbij hoort. Het wordt steeds een beetje moeilijker. Geeft niks als je iets niet weet!`,
      "Vas a leer unas palabras. Toca el dibujo que va con cada palabra. Poco a poco será más difícil. ¡No pasa nada si no sabes alguna!",
      "uitleg"
    )}
    <button class="groot" id="start">Start</button>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  document.getElementById("start").onclick = () => toetsVraag(kindId, { nr: 1, vraagNr: 0, goed: 0, recent: [] });
}

function toetsVraag(kindId, t) {
  const vraag = maakVraag(t.nr, t.recent);
  const bolletjes = NIVEAUS.map((n) => `<span class="bol ${n.nr < t.nr ? "klaar" : n.nr === t.nr ? "nu" : ""}"></span>`).join("");
  toonVraag({
    kop: `<span class="bolletjes">${bolletjes}</span>`,
    vraag,
    nr: t.nr,
    flits: false,
    onTerug: () => terugNaarVak(kindId),
    onAntwoord: (inEenKeer) => {
      setTimeout(() => {
        const s = { ...t, vraagNr: t.vraagNr + 1, goed: t.goed + (inEenKeer ? 1 : 0), recent: [...t.recent, vraag.goed.nl] };
        if (s.vraagNr < TOETS_PER_NIVEAU) return toetsVraag(kindId, s);
        const gehaald = s.goed >= 2;
        if (gehaald && s.nr < NIVEAUS.length) return toetsVraag(kindId, { nr: s.nr + 1, vraagNr: 0, goed: 0, recent: [] });
        eindToets(kindId, s.nr);
      }, 900);
    },
  });
}

function eindToets(kindId, nr) {
  opslag.wijzigVoortgang(kindId, { niveau: nr, geschiedenis: [] });
  const niv = niveau(nr);
  toon(`
    <h1>🎉 Goed gedaan!</h1>
    ${esOnder("¡Muy bien!")}
    <p class="uitleg">Jij begint bij <strong>niveau ${niv.nr}: ${niv.naam}</strong>.<br>${niv.uitleg}.</p>
    <button class="groot" id="spelen">Spelen!</button>
  `);
  document.getElementById("spelen").onclick = () => speelLezen(kindId);
}

// ---------- het spel zelf ----------
const RONDE = 10; // na 10 vragen kijken of het niveau omhoog of omlaag moet

function speelLezen(kindId, recent = []) {
  const v = opslag.voortgang(kindId);
  const flits = !!v.flits;
  const vraag = maakVraag(v.niveau, recent);
  const niv = niveau(v.niveau);
  toonVraag({
    kop: `<span>Niveau ${niv.nr} · ⭐ ${v.sterren}</span>
          <label class="flits"><input type="checkbox" id="flits" ${flits ? "checked" : ""}> ⚡ Flits</label>`,
    vraag,
    nr: v.niveau,
    flits,
    onTerug: () => terugNaarVak(kindId),
    onAntwoord: (inEenKeer) => {
      verwerkAntwoord(kindId, inEenKeer);
      setTimeout(() => speelLezen(kindId, [...recent, vraag.goed.nl].slice(-6)), 1200);
    },
  });
  document.getElementById("flits").onchange = (e) => {
    opslag.wijzigVoortgang(kindId, { flits: e.target.checked });
    speelLezen(kindId, recent);
  };
}

// Eén ster per goed antwoord (in één keer); elke 10 sterren een sticker.
function geefSter(kindId) {
  const v = opslag.voortgang(kindId);
  const sterren = v.sterren + 1;
  let stickers = v.stickers;
  if (sterren % STERREN_PER_STICKER === 0) {
    const nieuw = STICKERS.find((s) => !stickers.includes(s));
    if (nieuw) {
      stickers = [...stickers, nieuw];
      melding(`<div class="groot-icoon">${nieuw}</div>Nieuwe sticker!`, 2500);
    }
  }
  opslag.wijzigVoortgang(kindId, { sterren, stickers });
}

function verwerkAntwoord(kindId, inEenKeer) {
  if (inEenKeer) geefSter(kindId);
  const v = opslag.voortgang(kindId);
  let nr = v.niveau;
  let geschiedenis = [...v.geschiedenis, inEenKeer].slice(-RONDE);

  const aantalGoed = geschiedenis.filter(Boolean).length;
  const laatste6 = geschiedenis.slice(-6);
  if (geschiedenis.length >= RONDE && aantalGoed >= 9 && nr < NIVEAUS.length) {
    nr += 1;
    geschiedenis = [];
    melding(`🚀 Knap! Door naar niveau ${nr}`, 2500);
  } else if (laatste6.length === 6 && laatste6.filter(Boolean).length <= 2 && nr > 1) {
    nr -= 1;
    geschiedenis = [];
    melding(`Even een stapje terug naar niveau ${nr}`, 2500);
  }

  opslag.wijzigVoortgang(kindId, { niveau: nr, geschiedenis });
}

// ---------- klankenspel: met welke letter begint het? ----------
// Alles wordt voorgelezen, zodat een kind dat nog niet leest zelf kan spelen.
function speelKlanken(kindId, recent = []) {
  const v = opslag.voortgang(kindId);
  const nr = v.klankNiveau || 1;
  const niv = KLANK_NIVEAUS.find((n) => n.nr === nr);

  const letter = willekeurig(niv.letters.filter((l) => !recent.slice(-2).includes(l)));
  const woorden = KLANKEN[letter];
  const woord = willekeurig(woorden);
  const andere = schud(niv.letters.filter((l) => l !== letter)).slice(0, niv.keuzes - 1);
  const opties = schud([letter, ...andere]);

  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>⭐ ${v.sterren}</span></div>
    </div>
    <button class="woordvak klankplaatje" id="luister" aria-label="Luister nog eens">
      <span class="plaatje">${woord.p}</span>
      <span class="luister">🔊</span>
    </button>
    ${tweetalig("Met welke letter begint het?", "¿Con qué letra empieza?")}
    <div class="opties letters keuzes-${niv.keuzes}">
      ${opties.map((l) => `<button class="optie letter" data-l="${l}">${l}</button>`).join("")}
    </div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  // Alleen het woord, even wachten, en nog een keer: "kat … kat".
  const zegWoord = () => spreekTweeKeer(woord.w, 1500);
  document.getElementById("luister").onclick = zegWoord;
  zegWoord();

  let eersteKeer = true;
  app.querySelectorAll(".letter").forEach((b) => {
    b.onclick = () => {
      if (b.dataset.l === letter) {
        b.classList.add("goed");
        app.querySelectorAll(".letter").forEach((x) => (x.disabled = true));
        spreek(`Goed zo! ${woord.w}`);
        verwerkKlank(kindId, eersteKeer);
        setTimeout(() => speelKlanken(kindId, [...recent, letter].slice(-4)), 1800);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        zegWoord();
      }
    };
  });
}

function verwerkKlank(kindId, inEenKeer) {
  if (inEenKeer) geefSter(kindId);
  const v = opslag.voortgang(kindId);
  let nr = v.klankNiveau || 1;
  let geschiedenis = [...(v.klankGeschiedenis || []), inEenKeer].slice(-RONDE);
  const goed = geschiedenis.filter(Boolean).length;
  const laatste6 = geschiedenis.slice(-6);
  if (nr === 1 && geschiedenis.length >= RONDE && goed >= 8) {
    nr = 2;
    geschiedenis = [];
    melding("🚀 Knap! Nu met drie letters", 2500);
  } else if (nr === 2 && laatste6.length === 6 && laatste6.filter(Boolean).length <= 2) {
    nr = 1;
    geschiedenis = [];
  }
  opslag.wijzigVoortgang(kindId, { klankNiveau: nr, klankGeschiedenis: geschiedenis });
}

// ---------- Spaans: woordjes ----------
// Het Spaanse woord staat in beeld en wordt voorgelezen; kies het plaatje.
// Gebruikt de Spaanse vertalingen uit woorden.js (niveau 1 t/m 3).
const SPAANSE_WOORDEN = NIVEAUS.filter((n) => n.nr <= 3).flatMap((n) => n.items);

function speelSpaans(kindId, recent = []) {
  const v = opslag.voortgang(kindId);
  const kandidaten = SPAANSE_WOORDEN.filter((i) => !recent.includes(i.es));
  const goedItem = willekeurig(kandidaten);
  const fout = schud(SPAANSE_WOORDEN.filter((i) => i.plaatje !== goedItem.plaatje && i.es !== goedItem.es)).slice(0, 2);
  const naarVraag = (i) => ({ nl: i.es, plaatje: i.plaatje });
  const goed = naarVraag(goedItem);
  const vraag = { goed, opties: schud([goed, ...fout.map(naarVraag)]) };
  toonVraag({
    kop: `<span>🇪🇸 Spaans · ⭐ ${v.sterren}</span>`,
    vraag,
    nr: 1,
    flits: false,
    taal: "es-ES",
    voorlezen: true,
    onTerug: () => terugNaarVak(kindId),
    onAntwoord: (inEenKeer) => {
      if (inEenKeer) geefSter(kindId);
      melding(`${goedItem.plaatje} ${esc(goedItem.es)} = ${esc(goedItem.nl)}`, 1500);
      spreekReeks([[goedItem.es, "es-ES"], [goedItem.nl, "nl-NL"]]);
      setTimeout(() => speelSpaans(kindId, [...recent, goedItem.es].slice(-8)), 1700);
    },
  });
}

// ---------- Rekenen ----------
// Na elk antwoord een korte uitleg in het Nederlands en het Spaans.
function uitlegBlok(uitleg, beeld = "") {
  return `<div class="uitlegvak">
      ${beeld ? `<div class="beeld">${beeld}</div>` : ""}
      <p>🇳🇱 ${uitleg.nl}</p>
      <p class="es">🇪🇸 ${uitleg.es}</p>
      <button class="link luisteruitleg" id="luisteruitleg">🔊 Luister · Escucha</button>
      <button class="groot" id="volgende">Volgende ▶</button>
    </div>`;
}

function toonUitleg(uitleg, beeld, volgende, voorlezen = true) {
  document.getElementById("uitleg").innerHTML = uitlegBlok(uitleg, beeld);
  document.getElementById("volgende").onclick = volgende;
  const lees = () => spreekReeks([[uitleg.nl, "nl-NL"], [uitleg.es, "es-ES"]]);
  document.getElementById("luisteruitleg").onclick = lees;
  if (voorlezen) lees();
}

function speelTellen(kindId) {
  const v = opslag.voortgang(kindId);
  const q = maakTelvraag(10);
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>⭐ ${v.sterren}</span></div>
    </div>
    <div class="woordvak telvak">${Array(q.n).fill(`<span>${q.ding.p}</span>`).join("")}</div>
    ${tweetalig(`Hoeveel ${q.ding.nl} zie je?`, `¿${q.ding.m ? "Cuántos" : "Cuántas"} ${q.ding.es} ves?`)}
    <div class="opties">${q.opties.map((n) => `<button class="optie getal" data-n="${n}">${n}</button>`).join("")}</div>
    <div id="uitleg"></div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  const vraagNl = `Hoeveel ${q.ding.nl} zie je?`;
  const vraagEs = `¿${q.ding.m ? "Cuántos" : "Cuántas"} ${q.ding.es} ves?`;
  spreekReeks([[vraagNl, "nl-NL"], [vraagEs, "es-ES"]]);
  let eersteKeer = true;
  app.querySelectorAll(".getal").forEach((b) => {
    b.onclick = () => {
      if (Number(b.dataset.n) === q.n) {
        b.classList.add("goed");
        app.querySelectorAll(".getal").forEach((x) => (x.disabled = true));
        if (eersteKeer) geefSter(kindId);
        toonUitleg(q.uitleg, "", () => speelTellen(kindId));
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        spreekReeks([["Tel nog eens goed", "nl-NL"], ["Cuenta otra vez", "es-ES"]]);
      }
    };
  });
}

function speelSommen(kindId) {
  const k = opslag.kind(kindId);
  let v = opslag.voortgang(kindId);
  if (!v.rekenNiveau) {
    opslag.wijzigVoortgang(kindId, { rekenNiveau: startNiveau(k.leeftijd), rekenGeschiedenis: [] });
    v = opslag.voortgang(kindId);
  }
  const niv = REKEN_NIVEAUS.find((x) => x.nr === v.rekenNiveau);
  const q = maakSom(niv.nr);
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>Niveau ${niv.nr} · ⭐ ${v.sterren}</span></div>
    </div>
    <div class="woordvak"><div class="woord som">${q.som} = ?</div></div>
    ${tweetalig("Reken uit en tik op het goede antwoord.", "Calcula y toca la respuesta correcta.")}
    <div class="opties vier">${q.opties.map((n) => `<button class="optie getal" data-n="${n}">${n}</button>`).join("")}</div>
    <button class="link" id="hulp">❓ Hulp · Ayuda</button>
    <div id="uitleg"></div>
  `);
  document.getElementById("terug").onclick = () => terugNaarVak(kindId);
  const hulp = document.getElementById("hulp");
  hulp.onclick = () => {
    hulp.remove();
    document.getElementById("uitleg").innerHTML = q.beeld ? `<div class="uitlegvak"><div class="beeld">${q.beeld}</div></div>` : "";
  };
  let eersteKeer = true;
  app.querySelectorAll(".getal").forEach((b) => {
    b.onclick = () => {
      if (Number(b.dataset.n) === q.antwoord) {
        b.classList.add("goed");
        app.querySelectorAll(".getal").forEach((x) => (x.disabled = true));
        hulp.remove();
        verwerkReken(kindId, eersteKeer);
        toonUitleg(q.uitleg, q.beeld, () => speelSommen(kindId));
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
      }
    };
  });
}

function verwerkReken(kindId, inEenKeer) {
  if (inEenKeer) geefSter(kindId);
  const v = opslag.voortgang(kindId);
  let nr = v.rekenNiveau;
  let geschiedenis = [...(v.rekenGeschiedenis || []), inEenKeer].slice(-RONDE);
  const laatste6 = geschiedenis.slice(-6);
  if (geschiedenis.length >= RONDE && geschiedenis.filter(Boolean).length >= 9 && nr < REKEN_NIVEAUS.length) {
    nr += 1;
    geschiedenis = [];
    const n = REKEN_NIVEAUS[nr - 1];
    melding(`🚀 Niveau ${nr}: ${n.naam}<br><small>🇪🇸 ${n.es}</small>`, 2800);
  } else if (laatste6.length === 6 && laatste6.filter(Boolean).length <= 2 && nr > 1) {
    nr -= 1;
    geschiedenis = [];
  }
  opslag.wijzigVoortgang(kindId, { rekenNiveau: nr, rekenGeschiedenis: geschiedenis });
}

// Ingelogd via familie.vandokkumburg.com: een kind gaat meteen naar zijn eigen profiel,
// een ouder krijgt ook een eigen profiel (vooraan) en kiest zelf wie er speelt.
let ingelogd = null;
function naInloggen(ik) {
  ingelogd = ik;
  opslag.noemKinderen();
  const id = ik ? opslag.koppelGebruiker(ik) : null;
  if (ik?.rol === "kind" && id) return schermMenu(id);
  schermKiezen();
}
window.addEventListener("vdk-ingelogd", (e) => naInloggen(e.detail));
if (window.vdkIk) naInloggen(window.vdkIk);
else schermKiezen();
