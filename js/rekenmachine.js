// Rekenmachine: gewoon een simpele rekenmachine met plus, min, keer en delen.
// Alleen hele getallen. Delen geeft een rest als het niet precies uitkomt (7 : 2 = 3 rest 1),
// zoals op school; breuken en kommagetallen doen we (nog) niet.
// Werkt met tikken en, op een computer, ook met het toetsenbord.

const MAX_CIJFERS = 9;
const TEKEN = { "+": "+", "-": "−", "*": "×", "/": ":" };

// Getal met puntjes per duizendtal (12.345), zoals in het Nederlands en Spaans.
const mooi = (n) => (n < 0 ? "−" : "") + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function reken(a, op, b) {
  if (op === "+") return { uit: a + b };
  if (op === "-") return { uit: a - b };
  if (op === "*") return { uit: a * b };
  if (b === 0) return { fout: true };
  // Delen met rest; bij een negatief getal (kan na een min) gewoon afronden naar beneden zoals op school.
  const uit = Math.trunc(a / b);
  return { uit, rest: a - uit * b };
}

// Icoon voor het blokje: een strak, donker rekenmachientje (geen emoji).
export const REKENMACHINE_ICOON = `<svg class="rm-icoon" viewBox="0 0 60 60" role="img" aria-label="Rekenmachine">
  <rect width="60" height="60" rx="14" fill="#1c1c1e"/>
  <rect x="11" y="9" width="38" height="11" rx="3" fill="#3a3a3c"/>
  ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((k) => `<circle cx="${14.5 + k * 10.3}" cy="${27 + r * 8.6}" r="3.6" fill="${k === 3 ? "#ff9f0a" : r === 0 ? "#a5a5a5" : "#505050"}"/>`).join("")).join("")}
</svg>`;

export function openRekenmachine({ app, toon, terug, piep, zetOpruimen }) {
  // invoer: het getal dat nu getypt wordt (tekst); a en op: het eerste getal en de bewerking;
  // som: de regel boven het grote getal; groot: wat er groot staat als het geen gewoon getal is
  // (een rest of een melding); naKlaar: er staat een uitkomst, een nieuw cijfer begint opnieuw.
  let invoer = "0", a = null, op = null, som = "", groot = "", naKlaar = false, getypt = false;

  const tik = () => piep?.(700, 0.04, "triangle", 0.05);

  toon(`
    <button class="terug" id="terug">← Terug</button>
    <h1>Rekenmachine</h1>
    <div class="rekenmachine">
      <div class="rm-scherm" aria-live="polite">
        <div class="rm-som" id="rm-som">&nbsp;</div>
        <div class="rm-getal" id="rm-getal">0</div>
      </div>
      <div class="rm-toetsen">
        <button class="rm-toets rm-wis rm-breed" data-k="C" aria-label="Alles wissen">C</button>
        <button class="rm-toets rm-wis" data-k="⌫" aria-label="Eén cijfer weg">⌫</button>
        <button class="rm-toets rm-op" data-k="/" aria-label="Delen">:</button>
        ${[7, 8, 9].map((c) => `<button class="rm-toets" data-k="${c}">${c}</button>`).join("")}
        <button class="rm-toets rm-op" data-k="*" aria-label="Keer">×</button>
        ${[4, 5, 6].map((c) => `<button class="rm-toets" data-k="${c}">${c}</button>`).join("")}
        <button class="rm-toets rm-op" data-k="-" aria-label="Min">−</button>
        ${[1, 2, 3].map((c) => `<button class="rm-toets" data-k="${c}">${c}</button>`).join("")}
        <button class="rm-toets rm-op" data-k="+" aria-label="Plus">+</button>
        <button class="rm-toets rm-nul" data-k="0">0</button>
        <button class="rm-toets rm-is" data-k="=" aria-label="Is">=</button>
      </div>
    </div>
  `);
  const somEl = document.getElementById("rm-som");
  const getalEl = document.getElementById("rm-getal");

  function bij() {
    somEl.innerHTML = som || "&nbsp;";
    getalEl.textContent = groot || mooi(Number(invoer));
    getalEl.classList.toggle("rm-melding", !!groot && !/\d/.test(groot));
    getalEl.classList.toggle("rm-klein", (groot || invoer).length > 7);
    app.querySelectorAll(".rm-op").forEach((b) => b.classList.toggle("aan", b.dataset.k === op && !getypt && !naKlaar));
  }

  function wisAlles() { invoer = "0"; a = null; op = null; som = ""; groot = ""; naKlaar = false; getypt = false; }

  function cijfer(c) {
    if (naKlaar) wisAlles();
    if (invoer.replace("-", "").length >= MAX_CIJFERS) return;
    invoer = invoer === "0" ? c : invoer + c;
    getypt = true;
  }

  // Rekent "a op invoer" uit. Geeft false als het niet kan (delen door 0 of een te groot getal).
  function uitrekenen() {
    const b = Number(invoer);
    const r = reken(a, op, b);
    som = `${mooi(a)} ${TEKEN[op]} ${mooi(b)} =`;
    a = null; op = null; naKlaar = true;
    if (r.fout || String(Math.abs(r.uit)).length > MAX_CIJFERS) {
      invoer = "0";
      groot = r.fout ? "Delen door 0 kan niet · No se puede" : "Te groot! · ¡Demasiado grande!";
      return false;
    }
    invoer = String(r.uit);
    groot = r.rest ? `${mooi(r.uit)} rest ${mooi(r.rest)}` : "";
    return true;
  }

  function bewerking(k) {
    if (groot && !/\d/.test(groot)) wisAlles(); // na een melding opnieuw beginnen
    // Meteen nog een teken achter een teken: het laatste telt.
    if (op !== null && !getypt && !naKlaar) { op = k; som = `${mooi(a)} ${TEKEN[k]}`; return; }
    if (op !== null && !uitrekenen()) return;
    a = Number(invoer); // na een deling met rest gaan we verder met de uitkomst zonder rest
    op = k;
    som = `${mooi(a)} ${TEKEN[k]}`;
    invoer = "0"; groot = ""; naKlaar = false; getypt = false;
  }

  function druk(k) {
    tik();
    if (/^\d$/.test(k)) cijfer(k);
    else if (k === "C") wisAlles();
    else if (k === "⌫") {
      if (naKlaar) wisAlles();
      else invoer = invoer.length > 1 ? invoer.slice(0, -1) : "0";
    } else if (k === "=") {
      if (op !== null && uitrekenen()) [523, 784].forEach((f, i) => setTimeout(() => piep?.(f, 0.1), 60 + i * 90));
    } else if (TEKEN[k]) bewerking(k);
    bij();
  }

  app.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => druk(b.dataset.k)));
  document.getElementById("terug").onclick = terug;

  // Toetsenbord (computer): cijfers, + - * x / :, Enter of =, Backspace, Escape of C.
  const toetsen = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    let k = e.key;
    if (k === "x" || k === "X") k = "*";
    if (k === ":") k = "/";
    if (k === "Enter") k = "=";
    if (k === "Backspace") k = "⌫";
    if (k === "Escape" || k === "c" || k === "C" || k === "Delete") k = "C";
    if (/^\d$/.test(k) || k === "=" || k === "⌫" || k === "C" || TEKEN[k]) {
      e.preventDefault();
      druk(k);
    }
  };
  document.addEventListener("keydown", toetsen);
  zetOpruimen(() => document.removeEventListener("keydown", toetsen));
}
