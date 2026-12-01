import { NIVEAUS, STICKERS, STERREN_PER_STICKER } from "./woorden.js";
import * as opslag from "./opslag.js";
import { spreek, kanSpreken } from "./spraak.js";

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
  const kaarten = opslag
    .kinderen()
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
    <h1>Wie speelt er?</h1>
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

// ---------- scherm: menu per kind ----------
function schermMenu(kindId) {
  const k = opslag.kind(kindId);
  const v = opslag.voortgang(kindId);
  const niv = v.niveau ? niveau(v.niveau) : null;
  toon(`
    <button class="terug" id="terug">← Wie speelt er?</button>
    <h1>${k.avatar} Hoi ${esc(k.naam)}!</h1>
    <p class="teller">⭐ ${v.sterren} sterren · ${v.stickers.length} stickers</p>
    <div class="spellen">
      <button class="spelkaart" id="lees">
        <span class="icoon">📖</span>
        <span class="titel">Lees het woord</span>
        <span class="sub">${niv ? `Niveau ${niv.nr}: ${niv.naam}` : "Begin met een korte test"}</span>
      </button>
      <button class="spelkaart" disabled>
        <span class="icoon">🔤</span>
        <span class="titel">Klankenspel</span>
        <span class="sub">Komt binnenkort</span>
      </button>
      <button class="spelkaart" disabled>
        <span class="icoon">🇪🇸</span>
        <span class="titel">Spaans</span>
        <span class="sub">Komt binnenkort</span>
      </button>
      <button class="spelkaart" id="album">
        <span class="icoon">🏅</span>
        <span class="titel">Stickerboek</span>
        <span class="sub">${v.stickers.length} van ${STICKERS.length}</span>
      </button>
    </div>
    ${niv ? `<button class="link" id="opnieuw">Test opnieuw doen</button>` : ""}
  `);
  document.getElementById("terug").onclick = schermKiezen;
  document.getElementById("lees").onclick = () => (v.niveau ? speelLezen(kindId) : startToets(kindId));
  document.getElementById("album").onclick = () => schermAlbum(kindId);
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
    <p class="teller">Nog ${nog} ⭐ tot je volgende sticker</p>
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

function toonVraag({ kop, vraag, nr, flits, onAntwoord, onTerug }) {
  const zin = nr === 4;
  toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div>${kop}</div>
    </div>
    <div class="woordvak">
      <div class="woord ${zin ? "zin" : ""}" id="woord">${esc(vraag.goed.nl)}</div>
      <button class="link verborgen" id="nogeens">👀 Nog eens zien</button>
    </div>
    <p class="opdracht">${zin ? "Welk plaatje past bij de zin?" : "Welk plaatje hoort bij het woord?"}</p>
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
  luister.onclick = () => spreek(vraag.goed.nl);

  let eersteKeer = true;
  app.querySelectorAll(".optie").forEach((b) => {
    b.onclick = () => {
      const keuze = vraag.opties[Number(b.dataset.i)];
      if (keuze === vraag.goed) {
        b.classList.add("goed");
        woordEl.classList.remove("weg");
        app.querySelectorAll(".optie").forEach((x) => (x.disabled = true));
        spreek(vraag.goed.nl);
        onAntwoord(eersteKeer);
      } else {
        b.classList.add("fout");
        b.disabled = true;
        eersteKeer = false;
        woordEl.classList.remove("weg");
        if (kanSpreken()) luister.classList.remove("verborgen");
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
    <p class="uitleg">${esc(k.naam)}, je krijgt een paar woorden te lezen. Tik op het plaatje dat erbij hoort. Het wordt steeds een beetje moeilijker. Geeft niks als je iets niet weet!</p>
    <button class="groot" id="start">Start</button>
  `);
  document.getElementById("terug").onclick = () => schermMenu(kindId);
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
    onTerug: () => schermMenu(kindId),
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
    onTerug: () => schermMenu(kindId),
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

function verwerkAntwoord(kindId, inEenKeer) {
  const v = opslag.voortgang(kindId);
  let { sterren, stickers, niveau: nr } = v;
  let geschiedenis = [...v.geschiedenis, inEenKeer].slice(-RONDE);

  if (inEenKeer) {
    sterren += 1;
    if (sterren % STERREN_PER_STICKER === 0) {
      const nieuw = STICKERS.find((s) => !stickers.includes(s));
      if (nieuw) {
        stickers = [...stickers, nieuw];
        melding(`<div class="groot-icoon">${nieuw}</div>Nieuwe sticker!`, 2500);
      }
    }
  }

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

  opslag.wijzigVoortgang(kindId, { sterren, stickers, niveau: nr, geschiedenis });
}

schermKiezen();
