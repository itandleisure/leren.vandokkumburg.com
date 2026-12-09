// Telraam (rekenrek): rijen van 10 kralen, 5 rood en 5 wit. Kralen links tellen mee.
// Tik op een kraal rechts: hij en alles links ervan schuift naar links (erbij).
// Tik op een kraal links: hij en alles rechts ervan schuift terug (eraf).
// Knoppen: +1, −1, +5, −5, +10 (een hele rij erbij), −10 (een hele rij eraf) en leegmaken.
// Alleen het telraam zelf, zonder spel: gebruikt door het spel Telraam en als hulp bij Sommen.

const KRALEN = 10;
const BREEDTE = 6; // kraal als % van de draad: 10 kralen = 60%, de rest is ruimte om te schuiven

export function maakTelraam(bak, { rijen = 10, totaalZien = true, onWijzig = () => {}, tik = () => {} } = {}) {
  let stand = Array(rijen).fill(0); // per rij: hoeveel kralen er links staan
  let zien = totaalZien;

  bak.innerHTML = `
    <div class="telraam${rijen <= 2 ? " klein" : ""}">
      <div class="trtotaal" id="trtotaal"></div>
      <div class="trraam">
        ${stand.map((_, r) => `
          <div class="trrij${r === 5 ? " helft" : ""}" data-r="${r}">
            <div class="trdraad">${Array.from({ length: KRALEN }, (_, i) => `<span class="kraal${i < 5 ? " rood" : ""}" data-i="${i}" style="--i:${i}"></span>`).join("")}</div>
          </div>`).join("")}
      </div>
      <div class="trknoppen">
        <button class="trknop" data-d="-10">−10</button>
        <button class="trknop" data-d="-5">−5</button>
        <button class="trknop" data-d="-1">−1</button>
        <button class="trknop" data-d="1">+1</button>
        <button class="trknop" data-d="5">+5</button>
        <button class="trknop" data-d="10">+10</button>
        <button class="trknop leeg" data-d="0" title="Leegmaken">↺</button>
      </div>
    </div>`;
  const raam = bak.querySelector(".trraam");
  const rijEls = [...bak.querySelectorAll(".trrij")];
  const totaalEl = bak.querySelector("#trtotaal");

  const totaal = () => stand.reduce((s, k) => s + k, 0);

  function teken() {
    rijEls.forEach((rij, r) => {
      rij.querySelectorAll(".kraal").forEach((k, i) => k.classList.toggle("links", i < stand[r]));
      rij.classList.toggle("vol", stand[r] === KRALEN);
    });
    const n = totaal();
    const tien = Math.floor(n / 10), los = n % 10;
    const uitleg = n === 0 ? "nog leeg" : [tien && `${tien} ${tien === 1 ? "rij" : "rijen"} van 10`, los && `${los} los`].filter(Boolean).join(" en ");
    totaalEl.innerHTML = zien ? `<strong>${n}</strong><span>${uitleg}</span>` : `<span class="trverstopt">?</span>`;
    bak.querySelector('[data-d="-10"]').disabled = !stand.some((k) => k === KRALEN);
    for (const d of ["-1", "-5"]) bak.querySelector(`[data-d="${d}"]`).disabled = n === 0;
    for (const d of ["1", "5"]) bak.querySelector(`[data-d="${d}"]`).disabled = n === rijen * KRALEN;
    bak.querySelector('[data-d="10"]').disabled = n === rijen * KRALEN;
  }

  function zet(nieuw, geluid = true) {
    const oud = totaal();
    stand = nieuw;
    teken();
    const n = totaal();
    if (n !== oud) {
      if (geluid) tik(n > oud);
      onWijzig(n);
    }
  }

  // Tikken op de rij: de kraal het dichtst bij de vinger bepaalt wat er schuift,
  // zodat je ook op een telefoon met kleine kralen raak tikt.
  raam.addEventListener("pointerdown", (e) => {
    const rij = e.target.closest(".trrij");
    if (!rij) return;
    e.preventDefault();
    const r = Number(rij.dataset.r);
    const draad = rij.querySelector(".trdraad").getBoundingClientRect();
    const x = ((e.clientX - draad.left) / draad.width) * 100; // in %
    const k = stand[r];
    const nieuw = [...stand];
    if (x < k * BREEDTE) nieuw[r] = Math.max(0, Math.floor(x / BREEDTE)); // kraal links: die en alles rechts ervan terug
    else if (x > 100 - (KRALEN - k) * BREEDTE) nieuw[r] = Math.min(KRALEN, KRALEN - Math.floor((100 - x) / BREEDTE)); // kraal rechts: die en alles links ervan erbij
    else return; // in het lege stuk draad
    zet(nieuw);
  });

  bak.querySelectorAll(".trknop").forEach((b) => (b.onclick = () => {
    const d = Number(b.dataset.d);
    const nieuw = [...stand];
    if (d === 0) return zet(Array(rijen).fill(0), false);
    if (d === 10) {
      // een hele nieuwe rij erbij, zoals op een echt telraam; geen lege rij meer? dan aanvullen
      const leeg = nieuw.indexOf(0);
      if (leeg >= 0) nieuw[leeg] = KRALEN;
      else return zet(vul(Math.min(totaal() + 10, rijen * KRALEN)));
    } else if (d === -10) {
      const vol = nieuw.lastIndexOf(KRALEN);
      if (vol < 0) return;
      nieuw[vol] = 0;
    } else {
      // +1/+5 en −1/−5: kraal voor kraal, zodat het vanzelf over de 10 gaat (7 + 5 = rij vol en 2 op de volgende)
      for (let n = 0; n < Math.abs(d); n++) if (!(d > 0 ? een(nieuw, 1) : een(nieuw, -1))) break;
    }
    zet(nieuw);
  }));

  // Eén kraal erbij: bij de laatste rij die begonnen is maar nog niet vol, anders de eerste lege rij.
  // Eén kraal eraf: bij een halve rij als die er is, anders bij de laatste rij met kralen.
  function een(rij, d) {
    let r = rij.findLastIndex((k) => k > 0 && k < KRALEN);
    if (r < 0) r = d > 0 ? rij.indexOf(0) : rij.findLastIndex((k) => k > 0);
    if (r < 0) return false;
    rij[r] += d;
    return true;
  }

  // Niet inzoomen op het telraam: snel tikken of knijpen mag de pagina niet vergroten.
  const tegen = (e) => e.preventDefault();
  bak.querySelector(".telraam").addEventListener("dblclick", tegen);
  ["gesturestart", "gesturechange"].forEach((t) => bak.querySelector(".telraam").addEventListener(t, tegen));
  bak.querySelector(".telraam").addEventListener("touchmove", (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

  // n kralen netjes van boven naar beneden, volle rijen eerst
  const vul = (n) => Array.from({ length: rijen }, (_, r) => Math.max(0, Math.min(KRALEN, n - r * KRALEN)));

  teken();
  return {
    totaal,
    zetGetal: (n) => zet(vul(n), false),
    leeg: () => zet(Array(rijen).fill(0), false),
    toonTotaal: (aan) => { zien = aan; teken(); },
  };
}
