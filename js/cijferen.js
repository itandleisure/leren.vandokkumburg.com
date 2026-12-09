// Onder elkaar: cijferend aftrekken (met lenen) en cijferend optellen (met onthouden).
// De som staat onder elkaar en je rekent kolom voor kolom, van rechts naar links.
//
// Aftrekken: kan het bovenste cijfer er niet af (1 − 3), dan tik je op het cijfer links ervan.
// Daar komt een streep door, het wordt 1 minder, en het cijfer rechts krijgt een 1 ervoor (1 wordt 11).
// Staat er links een 0, dan leent die 0 eerst zelf van verder links (0 wordt 10, en na het uitlenen 9).
// Optellen: komt een kolom op 10 of meer (8 + 5 = 13), dan schrijf je de 3 op en tik je
// boven de volgende kolom om de 1 te onthouden.
// Eén ster per som zonder fouten en zonder 💡-hulp.
// Alles wordt in het Nederlands voorgelezen (voor kinderen die nog niet lezen): elke kolom
// ("0 min 5"), elke hint en elke fout. 🔊 leest het laatste nog een keer voor.

const SLEUTEL = "leren.cijferen"; // laatst gekozen aantal cijfers, per apparaat
const MAX_CIJFERS = 6;

const cijfers = (n) => String(n).split("").map(Number);
const mooi = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const TEKEN = { "-": "−", "+": "+" };
const willekeurig = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

function bewaardAantal() {
  try { return Number(localStorage.getItem(SLEUTEL)) || 3; } catch { return 3; }
}

// Lenen per kolom (van rechts) bij a − b, en onthouden bij a + b.
function aantalLeen(a, b) {
  let n = 0, leen = 0;
  for (let x = a, y = b; x > 0 || y > 0; x = Math.floor(x / 10), y = Math.floor(y / 10)) {
    const boven = (x % 10) - leen;
    leen = boven < y % 10 ? 1 : 0;
    n += leen;
  }
  return n;
}
function aantalOnthoud(a, b) {
  let n = 0, mee = 0;
  for (let x = a, y = b; x > 0 || y > 0; x = Math.floor(x / 10), y = Math.floor(y / 10)) {
    mee = (x % 10) + (y % 10) + mee >= 10 ? 1 : 0;
    n += mee;
  }
  return n;
}

// Een som met `n` cijfers waarin minstens één keer geleend of onthouden moet worden.
// Bij aftrekken heeft het antwoord ook `n` cijfers (geen 0 vooraan).
export function maakCijferSom(op, n) {
  const laag = 10 ** (n - 1), hoog = 10 ** n - 1;
  for (let poging = 0; poging < 500; poging++) {
    const a = willekeurig(laag, hoog);
    const bLang = n > 2 && Math.random() < 0.3 ? n - 1 : n;
    const b = willekeurig(10 ** (bLang - 1), 10 ** bLang - 1);
    if (op === "-") {
      if (a - b < laag) continue;
      if (aantalLeen(a, b) === 0) continue;
      return { a, b, op };
    }
    if (aantalOnthoud(a, b) === 0) continue;
    return { a, b, op };
  }
  return op === "-" ? { a: 4111, b: 1333, op } : { a: 478, b: 356, op };
}

// ---------- het spel ----------
// Helpers komen uit app.js: app, toon, piep, geefSter, sterren (tekst "12/160"), tweetalig, terug.
export function openCijferen(h) {
  menu(h);
}

function menu(h) {
  let aantal = bewaardAantal();
  h.toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>🧾 Onder elkaar</h1>
    ${h.tweetalig("Reken de som onder elkaar uit, van rechts naar links.", "Haz la cuenta en columnas, de derecha a izquierda.")}
    <div class="trschakel" id="aantal">
      ${[2, 3, 4].map((n) => `<button data-n="${n}" class="${n === aantal ? "aan" : ""}">${n} cijfers</button>`).join("")}
    </div>
    <div class="spellen cf-menu">
      <button class="spelkaart" id="min"><span class="icoon">➖</span><span class="titel">Aftrekken</span><span class="sub">Met lenen: kan het er niet af, dan leen je van links</span></button>
      <button class="spelkaart" id="plus"><span class="icoon">➕</span><span class="titel">Optellen</span><span class="sub">Met onthouden: 10 of meer, dan gaat er 1 mee naar links</span></button>
      <button class="spelkaart" id="eigen"><span class="icoon">✏️</span><span class="titel">Eigen som</span><span class="sub">Typ zelf een som, bijvoorbeeld van school</span></button>
    </div>
  `);
  document.getElementById("terug").onclick = h.terug;
  h.app.querySelectorAll("#aantal button").forEach((b) => {
    b.onclick = () => {
      aantal = Number(b.dataset.n);
      try { localStorage.setItem(SLEUTEL, String(aantal)); } catch {}
      h.app.querySelectorAll("#aantal button").forEach((x) => x.classList.toggle("aan", x === b));
    };
  });
  const nieuw = (op) => () => speel(h, maakCijferSom(op, aantal), () => nieuw(op)());
  document.getElementById("min").onclick = nieuw("-");
  document.getElementById("plus").onclick = nieuw("+");
  document.getElementById("eigen").onclick = () => eigenSom(h);
}

function eigenSom(h, vorige = { a: "", b: "", op: "-" }) {
  let op = vorige.op;
  h.toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>✏️ Eigen som</h1>
    ${h.tweetalig("Typ de som die je wilt oefenen.", "Escribe la cuenta que quieres practicar.")}
    <div class="woordvak cf-eigen">
      <input id="ga" inputmode="numeric" pattern="[0-9]*" maxlength="${MAX_CIJFERS}" placeholder="4111" value="${vorige.a}" aria-label="Bovenste getal">
      <div class="trschakel cf-optekens">
        <button data-op="-" class="${op === "-" ? "aan" : ""}">− min</button>
        <button data-op="+" class="${op === "+" ? "aan" : ""}">+ plus</button>
      </div>
      <input id="gb" inputmode="numeric" pattern="[0-9]*" maxlength="${MAX_CIJFERS}" placeholder="1333" value="${vorige.b}" aria-label="Onderste getal">
      <p class="cf-melding" id="melding"></p>
      <button class="groot" id="start">Rekenen ▶</button>
    </div>
  `);
  document.getElementById("terug").onclick = () => menu(h);
  h.app.querySelectorAll(".cf-optekens button").forEach((b) => {
    b.onclick = () => {
      op = b.dataset.op;
      h.app.querySelectorAll(".cf-optekens button").forEach((x) => x.classList.toggle("aan", x === b));
    };
  });
  const ga = document.getElementById("ga"), gb = document.getElementById("gb"), melding = document.getElementById("melding");
  for (const inp of [ga, gb]) inp.oninput = () => (inp.value = inp.value.replace(/\D/g, "").slice(0, MAX_CIJFERS));
  document.getElementById("start").onclick = () => {
    const a = Number(ga.value), b = Number(gb.value);
    if (!ga.value || !gb.value) return (melding.textContent = "Vul allebei de getallen in.");
    if (op === "-" && b > a) return (melding.textContent = "Het onderste getal moet kleiner zijn dan het bovenste.");
    const som = { a, b, op };
    speel(h, som, () => eigenSom(h, { a: String(a), b: String(b), op }), () => eigenSom(h, { a: String(a), b: String(b), op }));
  };
}

// Eén som onder elkaar uitrekenen. `volgende` start een nieuwe som, `terugNaar` gaat terug (standaard het menu).
function speel(h, som, volgende, terugNaar = () => menu(h)) {
  const { a, b, op } = som;
  const plus = op === "+";
  const uitkomst = plus ? a + b : a - b;
  // Kolommen: index 0 is links. Bij optellen een kolom extra als het antwoord langer wordt.
  const n = Math.max(String(a).length, String(b).length, plus ? String(uitkomst).length : 0);
  const vul = (getal) => {
    const c = cijfers(getal);
    return [...Array(n - c.length).fill(null), ...c];
  };
  const A = vul(a), B = vul(b);
  const waarde = A.map((c) => c ?? 0); // aftrekken: wat er nu boven staat (na lenen)
  const kreeg = Array(n).fill(false); // aftrekken: kolom heeft 10 geleend (1 ervoor)
  const mee = Array(n).fill(0); // optellen: onthouden 1 boven de kolom
  const antw = Array(n).fill(null);
  let k = n - 1; // de kolom waar we nu zijn
  let wachtOnthoud = false; // optellen: cijfer staat er, nu de 1 boven de volgende kolom zetten
  let fouten = 0, geholpen = false, klaar = false;

  const onderVan = (i) => B[i] ?? 0;
  const moetLenen = (i) => !plus && waarde[i] < onderVan(i);
  const juist = (i) => (plus ? (A[i] ?? 0) + onderVan(i) + mee[i] : waarde[i] - onderVan(i));

  h.toon(`
    <div class="spelkop">
      <button class="terug" id="terug">← Stoppen</button>
      <div><span>🧾 ${plus ? "Optellen" : "Aftrekken"} · ⭐ ${h.sterren()}</span></div>
    </div>
    <div class="woordvak cf-vak">
      <div class="cf-som" id="som" style="--kol:${n + 1}"></div>
    </div>
    <p class="cf-hint" id="hint"></p>
    <div class="cf-toetsen" id="toetsen">
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((c) => `<button class="cf-toets" data-c="${c}">${c}</button>`).join("")}
    </div>
    <div class="cf-knoppen">
      <button class="link cf-help" id="luister">🔊 Nog een keer</button>
      <button class="link cf-help" id="help">💡 Hoe moet het?</button>
    </div>
    <div id="uitleg"></div>
  `);
  document.getElementById("terug").onclick = terugNaar;
  const somEl = document.getElementById("som");
  const hintEl = document.getElementById("hint");

  // Voorlezen in het Nederlands: rekentekens als woorden, zodat de stem "min" en "plus" zegt.
  let laatst = "";
  const zeg = (tekst) => {
    laatst = String(tekst).replace(/<[^>]+>/g, "").replace(/−/g, " min ").replace(/\+/g, " plus ").replace(/=/g, " is ").replace(/\s+/g, " ").trim();
    if (laatst) h.spreek?.(laatst, "nl-NL");
  };
  const hint = (nl, es, soort = "", voorlezen = true) => {
    hintEl.className = `cf-hint ${soort}`;
    hintEl.innerHTML = nl ? `${nl}${es ? `<br><small><i>${es}</i></small>` : ""}` : "";
    if (nl && voorlezen) zeg(nl);
  };
  // De som van de kolom waar je nu bent, om voor te lezen: "0 min 5" of "8 plus 6 plus 1".
  const kolomVraag = () => (plus
    ? [A[k], B[k], mee[k] ? 1 : null].filter((x) => x !== null && x !== undefined).join(" + ")
    : `${waarde[k]} − ${onderVan(k)}`);
  const fout = (nl, es) => {
    fouten++;
    h.piep(220, 0.15, "sawtooth", 0.05);
    hint(nl, es, "fout");
    somEl.classList.remove("schud"); void somEl.offsetWidth; somEl.classList.add("schud");
  };
  const tik = () => h.piep(660, 0.05);

  // ---------- tekenen ----------
  function teken(pulsLinks = false) {
    const cel = (inhoud, klasse = "") => `<div class="cf-cel ${klasse}">${inhoud}</div>`;
    let html = "";
    // rij 1: hulpcijfers (geleend of onthouden)
    html += cel("", "cf-hulp");
    for (let i = 0; i < n; i++) {
      if (plus) {
        const doel = wachtOnthoud && i === k - 1;
        html += doel
          ? `<button class="cf-cel cf-hulp cf-doel" data-mee="${i}" aria-label="Zet de 1 hier">?</button>`
          : cel(mee[i] ? "1" : "", "cf-hulp");
      } else {
        const basis = waarde[i] - (kreeg[i] ? 10 : 0);
        const veranderd = A[i] !== null && basis !== A[i];
        html += cel(veranderd ? `${kreeg[i] ? "<b>1</b>" : ""}${basis}` : "", "cf-hulp");
      }
    }
    // rij 2: bovenste getal
    html += cel("");
    for (let i = 0; i < n; i++) {
      let inhoud = A[i] ?? "";
      if (!plus && A[i] !== null) {
        const basis = waarde[i] - (kreeg[i] ? 10 : 0);
        if (basis !== A[i]) inhoud = `<s>${A[i]}</s>`;
        else if (kreeg[i]) inhoud = `<b class="cf-geleend">1</b>${A[i]}`;
      }
      const leenbaar = !plus && !klaar && !wachtOnthoud && i < k && A[i] !== null;
      const klasse = `cf-boven ${i === k && !klaar ? "cf-nu" : ""} ${pulsLinks && i === k - 1 ? "cf-puls" : ""}`;
      html += leenbaar
        ? `<button class="cf-cel ${klasse} cf-leen" data-leen="${i}">${inhoud}</button>`
        : cel(inhoud, klasse);
    }
    // rij 3: onderste getal met het teken
    html += cel(TEKEN[op], "cf-teken");
    for (let i = 0; i < n; i++) html += cel(B[i] ?? "", `cf-onder ${i === k && !klaar ? "cf-nu" : ""}`);
    // streep
    html += `<div class="cf-streep"></div>`;
    // rij 4: antwoord
    html += cel("", "cf-antw");
    for (let i = 0; i < n; i++) {
      const actief = i === k && !klaar && !wachtOnthoud;
      html += cel(antw[i] ?? "", `cf-antw ${actief ? "cf-actief" : ""} ${antw[i] !== null ? "cf-ingevuld" : ""}`);
    }
    somEl.innerHTML = html;
    somEl.querySelectorAll("[data-leen]").forEach((el) => (el.onclick = () => leen(Number(el.dataset.leen))));
    somEl.querySelectorAll("[data-mee]").forEach((el) => (el.onclick = () => onthoud(Number(el.dataset.mee))));
  }

  // ---------- uitleg per kolom ----------
  function kolomUitleg() {
    const boven = plus ? A[k] ?? 0 : waarde[k];
    const onder = onderVan(k);
    if (plus) {
      const delen = [A[k], B[k], mee[k] ? 1 : null].filter((x) => x !== null && x !== undefined);
      const s = juist(k);
      const somTekst = `${delen.join(" + ")} = ${s}`;
      return s >= 10
        ? [`${somTekst}. Schrijf de ${s % 10} op en onthoud de 1: die zet je boven de volgende kolom.`, `${somTekst}. Escribe ${s % 10} y me llevo 1.`]
        : [`${somTekst}. Schrijf de ${s} op.`, `${somTekst}. Escribe ${s}.`];
    }
    if (moetLenen(k)) {
      const links = waarde[k - 1];
      return links === 0
        ? [`${boven} − ${onder} kan niet. Links staat een 0, die heeft niets. Tik toch op de 0: hij leent eerst zelf 1 van verder links en wordt 10, en geeft er dan 1 aan jou (9 blijft over).`, `${boven} − ${onder} no se puede. Pide prestado a la izquierda.`]
        : [`${boven} − ${onder} kan niet. Leen 1 van links: tik op de ${links}. Die wordt ${links - 1} en jouw ${boven} wordt ${boven + 10}.`, `${boven} − ${onder} no se puede. Pide 1 prestado a la izquierda: ${boven} se convierte en ${boven + 10}.`];
    }
    return [`${boven} − ${onder} = ${boven - onder}. Schrijf de ${boven - onder} op.`, `${boven} − ${onder} = ${boven - onder}. Escribe ${boven - onder}.`];
  }

  // ---------- acties ----------
  function leen(i) {
    if (klaar || wachtOnthoud) return;
    if (!moetLenen(k)) {
      teken();
      return fout(`Lenen hoeft hier niet: ${waarde[k]} − ${onderVan(k)} kan gewoon.`, `Aquí no hace falta pedir prestado.`);
    }
    if (i !== k - 1) {
      teken(true);
      return fout("Leen van het cijfer dat direct links ernaast staat.", "Pide prestado a la cifra de al lado.");
    }
    // Staat er links een 0 (of meer), dan lenen die eerst zelf van verder links.
    let j = i;
    while (j >= 0 && waarde[j] === 0) j--;
    if (j < 0) return;
    waarde[j] -= 1;
    for (let z = j + 1; z <= i; z++) waarde[z] = 9; // 0 → 10 → na uitlenen 9
    waarde[k] += 10;
    kreeg[k] = true;
    h.piep(520, 0.06); setTimeout(() => h.piep(780, 0.08), 90);
    if (j < i) hint(`De 0 had niets, dus die leende eerst van de ${A[j]}. De 0 werd 10, gaf er 1 aan jou en hield 9 over. Nu is het ${waarde[k]} − ${onderVan(k)}.`, "El 0 pidió prestado primero: se convierte en 9.", "goed");
    else hint(`Streep erdoor: ${waarde[i] + 1} wordt ${waarde[i]}. Nu is het ${waarde[k]} − ${onderVan(k)}.`, `Ahora tienes ${waarde[k]} − ${onderVan(k)}.`, "goed");
    teken();
  }

  function onthoud(i) {
    if (!wachtOnthoud || i !== k - 1) return;
    mee[i] = 1;
    wachtOnthoud = false;
    k = i;
    h.piep(520, 0.06); setTimeout(() => h.piep(780, 0.08), 90);
    hint("", "");
    volgendeKolom();
  }

  function typ(c) {
    if (klaar) return;
    if (wachtOnthoud) {
      teken();
      const el = somEl.querySelector(".cf-doel");
      el?.classList.add("cf-puls");
      return hint("Tik eerst boven de volgende kolom om de 1 te onthouden.", "Primero pon el 1 que te llevas.", "fout");
    }
    if (moetLenen(k)) {
      teken(true);
      return fout(`${waarde[k]} − ${onderVan(k)} kan niet: ${waarde[k]} is kleiner dan ${onderVan(k)}. Leen eerst 1 van links: tik op de ${waarde[k - 1]} ernaast.`, `${waarde[k]} − ${onderVan(k)} no se puede. Pide 1 prestado a la izquierda.`);
    }
    const s = juist(k);
    if (c !== s % 10) {
      teken();
      if (plus && s >= 10 && c === Math.floor(s / 10)) return fout(`Bijna! ${s} heeft twee cijfers. Schrijf de ${s % 10} op, de 1 onthoud je.`, `Escribe ${s % 10} y me llevo 1.`);
      return fout(plus ? "Nog niet goed. Tel de cijfers in deze kolom nog eens op." : "Nog niet goed. Reken deze kolom nog eens uit.", "Inténtalo otra vez.");
    }
    antw[k] = c;
    tik();
    if (plus && s >= 10) {
      wachtOnthoud = true;
      hint(`${s}: de ${s % 10} staat er. Tik nu boven de volgende kolom om de 1 te onthouden.`, `Me llevo 1: ponlo arriba.`, "goed");
      return teken();
    }
    hint("", "");
    k--;
    volgendeKolom();
  }

  // Naar de volgende kolom, of klaar. Nullen vooraan in het antwoord schrijf je niet op.
  function volgendeKolom() {
    const rest = k < 0 || (k < n - 1 && Array.from({ length: k + 1 }, (_, i) => (plus ? (A[i] ?? 0) + onderVan(i) + mee[i] : waarde[i] - onderVan(i))).every((x) => x === 0));
    if (rest) return einde();
    teken();
    zeg(kolomVraag());
  }

  function einde() {
    klaar = true;
    k = -1;
    teken();
    hint("", "");
    document.getElementById("toetsen").hidden = true;
    document.getElementById("help").hidden = true;
    document.getElementById("luister").hidden = true;
    const ster = fouten === 0 && !geholpen;
    if (ster) h.geefSter();
    [523, 659, 784].forEach((f, i) => setTimeout(() => h.piep(f, 0.12), i * 120));
    document.getElementById("uitleg").innerHTML = `
      <div class="uitlegvak">
        <p><strong>${ster ? "⭐ Knap, in één keer goed!" : "👍 Goed zo, hij is af!"}</strong></p>
        <p>${mooi(a)} ${TEKEN[op]} ${mooi(b)} = <strong>${mooi(uitkomst)}</strong></p>
        <p class="es">🇪🇸 ${ster ? "¡Muy bien, a la primera!" : "¡Bien hecho!"} ${mooi(a)} ${plus ? "+" : "−"} ${mooi(b)} = ${mooi(uitkomst)}</p>
        ${!ster ? `<p class="es">Zonder fouten en zonder 💡 krijg je een ster.</p>` : ""}
        <button class="groot" id="volgende">Volgende ▶</button>
      </div>`;
    document.getElementById("volgende").onclick = volgende;
    zeg(`${ster ? "Knap, in één keer goed!" : "Goed zo, hij is af!"} ${a} ${TEKEN[op]} ${b} = ${uitkomst}`);
  }

  document.getElementById("luister").onclick = () => (laatst ? h.spreek?.(laatst, "nl-NL") : zeg(kolomVraag()));
  h.app.querySelectorAll(".cf-toets").forEach((b) => (b.onclick = () => typ(Number(b.dataset.c))));
  document.getElementById("help").onclick = () => {
    if (klaar) return;
    geholpen = true;
    if (wachtOnthoud) return hint("Tik op het vakje met het vraagteken boven de volgende kolom: daar zet je de 1.", "Pon el 1 arriba de la siguiente columna.", "help");
    const [nl, es] = kolomUitleg();
    teken(moetLenen(k));
    hint(nl, es, "help");
  };
  // Op een computer kun je ook de cijfertoetsen gebruiken.
  const toets = (e) => {
    if (!document.body.contains(somEl)) return document.removeEventListener("keydown", toets);
    if (/^[0-9]$/.test(e.key)) typ(Number(e.key));
  };
  document.addEventListener("keydown", toets);
  if (h.zetOpruimen) h.zetOpruimen(() => document.removeEventListener("keydown", toets));

  teken();
  hint(plus ? "Begin rechts: tel de cijfers in de gele kolom op." : "Begin rechts: haal het onderste cijfer van het bovenste af.", "Empieza por la derecha.", "", false);
  zeg(`Begin rechts. ${kolomVraag()}`);
}
