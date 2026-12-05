// Scherm "Leerstof per kind" voor ouders. Staat in Leren (👪 op het beginscherm) én in Beheer op
// familie.vandokkumburg.com, die dit bestand laadt vanaf /leren/js/leerstof-beheer.js.
// Per kind en per vak: 🐣 Beginner, 🦖 Gevorderd of Alles; daaronder per spel aan/uit en bij spellen
// met niveaus het laagste en hoogste niveau. Elke wijziging wordt meteen bewaard (leren.instellingen).
import { CATALOGUS } from "./catalogus.js";
import { FASES, faseVan, zichtbaarVoor, overzicht, zet, stickerboekVan, STICKER_KEUZES, STICKER_STANDAARD } from "./instellingen.js";

const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const STIJL = `
.ls-uitleg { margin: 0 0 1rem; line-height: 1.5; }
.ls-kind { background: #fff; color: #2d3436; border-radius: 1rem; padding: .8rem 1rem; margin: 0 0 1rem; text-align: left; box-shadow: 0 4px 0 rgba(0,0,0,.08); border: 1px solid #eee; }
.ls-kind h3 { margin: .2rem 0 .4rem; font-size: 1.3rem; }
.ls-vak { border-top: 1px solid #eee; padding: .6rem 0; }
.ls-vak:first-of-type { border-top: 0; }
.ls-balk { display: flex; gap: .4rem; margin: .4rem 0; flex-wrap: wrap; }
.ls-fase { flex: 1; min-width: 6rem; background: #efeafe; color: #2d3436; border: 0; border-radius: 999px; padding: .45rem .8rem; font: inherit; font-size: 1rem; font-weight: 700; cursor: pointer; }
.ls-fase[aria-pressed="true"] { background: #6c5ce7; color: #fff; }
.ls-kind details { font-size: 1rem; }
.ls-kind summary { color: #6c5ce7; cursor: pointer; padding: .2rem 0; }
.ls-spel { display: block; padding: .25rem 0; }
.ls-grenzen { display: flex; flex-direction: column; gap: .25rem; margin: 0 0 .4rem 1.6rem; font-size: .95rem; color: #636e72; }
.ls-grenzen select { font: inherit; max-width: 100%; margin-left: .3rem; }
.ls-sticker { margin-left: 0; margin-top: .3rem; }
.ls-status { min-height: 1.4em; font-weight: 700; color: #00b894; }
.ls-status.fout { color: #d63031; }
`;

// Toon het scherm in `el`. `client` is de Supabase-verbinding (anders window.vdkSb).
export async function toonLeerstof(el, { client = window.vdkSb } = {}) {
  if (!document.getElementById("ls-stijl")) {
    const st = document.createElement("style");
    st.id = "ls-stijl";
    st.textContent = STIJL;
    document.head.appendChild(st);
  }
  el.innerHTML = `<p class="ls-uitleg">Even ophalen…</p>`;
  const rijen = await overzicht(client).catch(() => null);
  if (!rijen) { el.innerHTML = `<p class="ls-uitleg">Kon de instellingen niet ophalen. Is er internet?</p>`; return; }
  const kinderen = rijen.filter((r) => r.rol === "kind").map((r) => ({ ...r, data: r.data || {} }));
  let statusTimer = null;
  const status = (tekst, fout = false) => {
    const s = el.querySelector(".ls-status");
    if (!s) return;
    s.textContent = tekst;
    s.classList.toggle("fout", fout);
    clearTimeout(statusTimer);
    if (!fout) statusTimer = setTimeout(() => { s.textContent = ""; }, 2000);
  };
  const bewaar = async (k) => {
    try { await zet(k.user_id, k.data, client); status(`✅ Bewaard voor ${k.naam}`); }
    catch (e) { console.warn(e); status("⚠️ Niet bewaard. Is er internet?", true); }
  };
  const vakVan = (id) => CATALOGUS.find((v) => v.id === id);

  const teken = () => {
    const open = [...el.querySelectorAll("details")].map((x) => x.open);
    const kaart = (k, i) => {
      const d = k.data;
      const vakRegel = (vak) => {
        const f = faseVan(d, vak.id);
        const knop = (waarde, label) => `<button type="button" class="ls-fase" aria-pressed="${f === waarde}" data-k="${i}" data-vak="${vak.id}" data-fase="${waarde || ""}">${label}</button>`;
        const spellen = vak.spellen.map((s) => {
          const aan = zichtbaarVoor(d, vak.id, s);
          let grens = "";
          if (s.niveaus && aan) {
            const g = d.niveaus?.[s.id] || {};
            const keuze = (soort, waarde) => `<select data-k="${i}" data-grens="${soort}" data-spel="${s.id}">${s.niveaus.map((x) => `<option value="${x.nr}" ${x.nr === waarde ? "selected" : ""}>${x.nr}. ${esc(x.label)}</option>`).join("")}</select>`;
            grens = `<div class="ls-grenzen"><label>vanaf ${keuze("min", Number(g.min) || 1)}</label><label>tot en met ${keuze("max", Number(g.max) || s.niveaus.length)}</label></div>`;
          }
          return `<label class="ls-spel"><input type="checkbox" data-k="${i}" data-vak="${vak.id}" data-aan="${s.id}" ${aan ? "checked" : ""}> ${s.icoon} ${esc(s.titel)}</label>${grens}`;
        }).join("");
        return `<div class="ls-vak">
          <strong>${vak.icoon} ${vak.titel}</strong>
          <div class="ls-balk">${knop("jong", "🐣 Beginner")}${knop("groot", "🦖 Gevorderd")}${knop(null, "Alles")}</div>
          <details><summary>Spellen en niveaus aanpassen</summary>${spellen}</details>
        </div>`;
      };
      const sb = stickerboekVan(d);
      const stKeuze = (soort, eenheid) => `<select data-k="${i}" data-sticker="${soort}">${[...new Set([...STICKER_KEUZES[soort], sb[soort]])].sort((a, b) => a - b).map((n) => `<option value="${n}" ${n === sb[soort] ? "selected" : ""}>${n} ${eenheid}${n === STICKER_STANDAARD[soort] ? " (standaard)" : ""}</option>`).join("")}</select>`;
      const sticker = `<div class="ls-vak"><strong>🏅 Stickerboek</strong>
        <div class="ls-grenzen ls-sticker"><label>Een sticker na ${stKeuze("sterren", "sterren")}</label><label>Boek vol na ${stKeuze("perBoek", "stickers")}</label>
        <span>= ${sb.sterren * sb.perBoek} goede antwoorden voor een vol boek. Hoeveel extra speeltijd een vol boek oplevert, stel je in bij Speeltijd in Beheer.</span></div></div>`;
      return `<div class="ls-kind"><h3>${esc(k.naam || "?")}</h3>${CATALOGUS.map(vakRegel).join("")}${sticker}</div>`;
    };
    el.innerHTML = `
      <p class="ls-uitleg">Kies per vak wat bij het kind past, en onderaan hoe snel het stickerboek vol is. <strong>🐣 Beginner</strong>: ${FASES.jong.uitleg}. <strong>🦖 Gevorderd</strong>: ${FASES.groot.uitleg}. <strong>Alles</strong>: alle spellen.
      Het kind ziet in Leren alleen die spellen. Bij spellen met niveaus kies je vanaf welk niveau het kind begint en tot waar het mag; zelf lager of hoger kiezen kan dan niet. Wijzigingen worden meteen bewaard en gelden op elk apparaat.</p>
      <p class="ls-status" aria-live="polite"></p>
      ${kinderen.length ? kinderen.map(kaart).join("") : `<p class="ls-uitleg">Nog geen kinderen met een account.</p>`}`;
    el.querySelectorAll("details").forEach((x, j) => (x.open = !!open[j]));

    el.querySelectorAll("[data-fase]").forEach((b) => (b.onclick = () => {
      const k = kinderen[b.dataset.k];
      const fases = { ...(k.data.fases || {}) };
      // De oude algemene fase per vak vastzetten, zodat één vak wijzigen de andere niet raakt.
      for (const v of CATALOGUS) if (!(v.id in fases) && k.data.fase) fases[v.id] = k.data.fase;
      fases[b.dataset.vak] = b.dataset.fase || null;
      // Een andere fase begint weer met de standaardspellen van die fase.
      const spellen = { ...(k.data.spellen || {}) };
      for (const s of vakVan(b.dataset.vak).spellen) delete spellen[s.id];
      const { fase, ...rest } = k.data;
      k.data = { ...rest, fases, spellen };
      teken();
      bewaar(k);
    }));
    el.querySelectorAll("[data-aan]").forEach((c) => (c.onchange = () => {
      const k = kinderen[c.dataset.k];
      const spel = vakVan(c.dataset.vak).spellen.find((s) => s.id === c.dataset.aan);
      const spellen = { ...(k.data.spellen || {}) };
      delete spellen[spel.id];
      if (zichtbaarVoor({ ...k.data, spellen }, c.dataset.vak, spel) !== c.checked) spellen[spel.id] = c.checked;
      k.data = { ...k.data, spellen };
      teken();
      bewaar(k);
    }));
    el.querySelectorAll("[data-sticker]").forEach((sel) => (sel.onchange = () => {
      const k = kinderen[sel.dataset.k];
      const sticker = { ...(k.data.sticker || {}), [sel.dataset.sticker]: Number(sel.value) };
      for (const x of Object.keys(sticker)) if (sticker[x] === STICKER_STANDAARD[x]) delete sticker[x];
      const { sticker: _, ...rest } = k.data;
      k.data = Object.keys(sticker).length ? { ...rest, sticker } : rest;
      teken();
      bewaar(k);
    }));
    el.querySelectorAll("[data-grens]").forEach((sel) => (sel.onchange = () => {
      const k = kinderen[sel.dataset.k];
      const niveaus = { ...(k.data.niveaus || {}) };
      const g = { ...(niveaus[sel.dataset.spel] || {}), [sel.dataset.grens]: Number(sel.value) };
      const n = CATALOGUS.flatMap((v) => v.spellen).find((s) => s.id === sel.dataset.spel).niveaus.length;
      if (g.min && g.max && g.min > g.max) { if (sel.dataset.grens === "min") g.max = g.min; else g.min = g.max; }
      if (g.min === 1) delete g.min;
      if (g.max === n) delete g.max;
      if (Object.keys(g).length) niveaus[sel.dataset.spel] = g; else delete niveaus[sel.dataset.spel];
      k.data = { ...k.data, niveaus };
      teken();
      bewaar(k);
    }));
  };
  teken();
}
