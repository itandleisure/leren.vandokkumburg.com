// Speelse, gekleurde illustratie-iconen voor de vakken, spellen en knoppen van Leren (eigen ontwerp,
// dezelfde stijl als de tegels op familie.vandokkumburg.com: 64×64, donkere onderlaag 3 px lager, glimmertje).
// Gebruik: tekenIcoon(id, reserve) geeft de SVG, of de reserve (meestal een emoji) als er geen tekening is.
// Nieuw spel? Teken hier een icoon met de id van het spel, en geef het eventueel een kleur in KLEUREN.

const ster = (cx, cy, r, ri, n = 5) => "M" + Array.from({ length: n * 2 }, (_, i) => {
  const hoek = Math.PI * i / n - Math.PI / 2, s = i % 2 ? ri : r;
  return `${(cx + s * Math.cos(hoek)).toFixed(1)} ${(cy + s * Math.sin(hoek)).toFixed(1)}`;
}).join("L") + "Z";
const schaduw = (cx = 32, rx = 22) => `<ellipse cx="${cx}" cy="59" rx="${rx}" ry="3" fill="#000" opacity=".13"/>`;
const glans = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
const letter = (x, y, t, kleur = "#fff", maat = 15) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito, 'Arial Rounded MT Bold', Arial, sans-serif" font-weight="900" font-size="${maat}" fill="${kleur}">${t}</text>`;
// Blokje met een letter of lettergreep erop (Klankenspel, Sílabas, MA ME MI).
const blok = (x, y, w, kleur, donker, t, maat = 15) =>
  `<rect x="${x}" y="${y + 3}" width="${w}" height="${w}" rx="5" fill="${donker}"/>` +
  `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="5" fill="${kleur}"/>` +
  `<path d="M${x + 4} ${y + 5}h${w * 0.35}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>` +
  letter(x + w / 2, y + w / 2 + maat * 0.36, t, "#fff", maat);
// Wapperende vlag aan een stok, met banen van boven naar onder.
const vlag = (banen) => {
  const h = 30 / banen.length;
  const baan = (y, hh) => `M15 ${y}c8-4 15 4 23 0s12-3 16 0v${hh}c-4-3-8-4-16 0s-15-4-23 0z`;
  return schaduw(28, 16) +
    `<g transform="translate(0 3)" fill="#000" opacity=".15"><path d="${baan(9, 30)}"/></g>` +
    banen.map((k, i) => `<path d="${baan(9 + i * h, h + 0.4)}" fill="${k}"/>`).join("") +
    glans("M19 13c4-1.5 7-1 10 .3") +
    '<rect x="10" y="7" width="5" height="51" rx="2.5" fill="#8a94a6"/><rect x="10" y="7" width="2.2" height="51" rx="1.1" fill="#b2bac8"/>' +
    '<circle cx="12.5" cy="6" r="4" fill="#ffc233"/>';
};
// Open boek met gekleurde regels (Lees het woord, Leer la palabra).
const boek = (kaft, kaftDonker, regels) => schaduw() +
  `<path d="M4 21c10-3 19-2 28 3 9-5 18-6 28-3v33c-10-3-19-2-28 3-9-5-18-6-28-3z" fill="${kaftDonker}" transform="translate(0 3)"/>` +
  `<path d="M4 21c10-3 19-2 28 3 9-5 18-6 28-3v33c-10-3-19-2-28 3-9-5-18-6-28-3z" fill="${kaft}"/>` +
  '<path d="M8 18c8-2 16-1 24 4v31c-8-5-16-6-24-4z" fill="#fff"/><path d="M56 18c-8-2-16-1-24 4v31c8-5 16-6 24-4z" fill="#eef2fb"/>' +
  '<path d="M13 27c5-1 9-.5 14 2M13 33c5-1 9-.5 14 2M13 39c5-1 9-.5 14 2" fill="none" stroke="#c9d3e6" stroke-width="2.2" stroke-linecap="round"/>' +
  regels.map((k, i) => `<path d="M37 ${29 + i * 6}c4.5-2.5 9-3 14-2" fill="none" stroke="${k}" stroke-width="2.6" stroke-linecap="round"/>`).join("") +
  `<path d="${ster(50, 13, 10, 4.4)}" fill="#e8a400" transform="translate(0 2)"/><path d="${ster(50, 13, 10, 4.4)}" fill="#ffd23f" stroke="#ffd23f" stroke-width="1.5" stroke-linejoin="round"/>`;
// Letter A met stippellijn en een potlood (Letters overtrekken, Letras).
const overtrek = (t) => schaduw() +
  '<rect x="6" y="6" width="44" height="50" rx="7" fill="#b9c6d8" transform="translate(0 3)"/><rect x="6" y="6" width="44" height="50" rx="7" fill="#f4f7fc"/>' +
  letter(28, 47, t, "#dfe6f2", 42) +
  '<path d="M16 47 28 15l12 32M21 36h14" fill="none" stroke="#6c5ce7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 5.5"/>' +
  '<circle cx="16" cy="47" r="3.6" fill="#00b894"/>' +
  '<g transform="rotate(35 50 36)"><rect x="46" y="18" width="9" height="28" fill="#ffc233"/><rect x="51" y="18" width="4" height="28" fill="#f0a91a"/>' +
  '<rect x="46" y="13" width="9" height="6" rx="2" fill="#ff8fb0"/><rect x="46" y="18" width="9" height="4" fill="#c8cfdb"/>' +
  '<path d="M46 46h9l-4.5 9z" fill="#f6d7a7"/><path d="M49.2 52.4h2.6l-1.3 2.6z" fill="#3a3a4a"/></g>';

const PADEN = {
  nl: vlag(["#e8424f", "#ffffff", "#2f6fd6"]),
  es: vlag(["#e8424f", "#ffc233", "#ffc233", "#e8424f"]),
  reken: schaduw() +
    blok(6, 6, 24, "#ff6b57", "#c93f3a", "+", 22) + blok(34, 6, 24, "#4a8fe7", "#2f6fd6", "−", 22) +
    blok(6, 32, 24, "#ffc233", "#e09a00", "×", 22) + blok(34, 32, 24, "#2bb673", "#1d8a55", "=", 22),
  album: schaduw() +
    '<path d="M20 4h10l6 20h-10zM44 4H34l-6 20h10z" fill="#4a8fe7"/><path d="M27 4h3l6 20h-3zM37 4h-3l-6 20h3z" fill="#fff" opacity=".6"/>' +
    '<circle cx="32" cy="40" r="17" fill="#d99600" transform="translate(0 3)"/><circle cx="32" cy="40" r="17" fill="#ffc233"/>' +
    '<circle cx="32" cy="40" r="12.5" fill="#ffd966"/>' +
    `<path d="${ster(32, 40.5, 9, 4)}" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="1.4" stroke-linejoin="round"/>` +
    glans("M20 33c1.4-3.4 4-5.8 7.4-7"),
  lees: boek("#2bb673", "#1d8a55", ["#ff6b57", "#4a8fe7", "#ffc233"]),
  leer: boek("#ff6b57", "#c93f3a", ["#e8424f", "#ffc233", "#e8424f"]),
  "es-lectura": schaduw() +
    '<rect x="8" y="42" width="48" height="12" rx="3" fill="#c93f3a" transform="translate(0 3)"/><rect x="8" y="42" width="48" height="12" rx="3" fill="#ff6b57"/><rect x="50" y="44" width="4" height="8" fill="#fff"/>' +
    '<rect x="12" y="29" width="42" height="13" rx="3" fill="#4a8fe7"/><rect x="12" y="29" width="4" height="13" fill="#2f6fd6"/><rect x="48" y="31" width="4" height="9" fill="#fff"/>' +
    '<rect x="8" y="16" width="44" height="13" rx="3" fill="#ffc233"/><rect x="8" y="16" width="4" height="13" fill="#e09a00"/><rect x="46" y="18" width="4" height="9" fill="#fff"/>' +
    '<path d="M20 22.5h18M24 35.5h16M18 48.5h22" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>' +
    '<path d="M44 16V4l5 3 5-3v12" fill="#e8424f"/>',
  klank: schaduw() + blok(4, 28, 20, "#ff6b57", "#c93f3a", "a", 17) + blok(22, 10, 20, "#4a8fe7", "#2f6fd6", "b", 17) + blok(40, 28, 20, "#2bb673", "#1d8a55", "c", 17),
  silabas: schaduw() + blok(4, 30, 26, "#ff6b57", "#c93f3a", "ma", 15) + blok(34, 30, 26, "#4a8fe7", "#2f6fd6", "pa", 15) +
    '<path d="M14 22c2-10 16-14 22-6" fill="none" stroke="#ffc233" stroke-width="3.4" stroke-linecap="round"/><path d="M33 9l4 7.6-8.2.8" fill="none" stroke="#ffc233" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  silabario: schaduw() + blok(3, 6, 18, "#ff6b57", "#c93f3a", "MA", 9) + blok(23, 6, 18, "#ff9f1c", "#d97a00", "ME", 9) + blok(43, 6, 18, "#ffc233", "#e09a00", "MI", 9) +
    blok(13, 31, 18, "#2bb673", "#1d8a55", "MO", 9) + blok(33, 31, 18, "#4a8fe7", "#2f6fd6", "MU", 9),
  "nl-overtrekken": overtrek("A"),
  "es-overtrekken": overtrek("A"),
  "es-infantil": schaduw() +
    '<path d="M14 38c0-13 8-27 18-27s18 14 18 27-8 19-18 19-18-6-18-19z" fill="#d9c9a8" transform="translate(0 2)"/>' +
    '<circle cx="32" cy="26" r="13" fill="#ffd43b"/><circle cx="32" cy="26" r="13" fill="none" stroke="#f0b400" stroke-width="1.6"/>' +
    '<circle cx="27.5" cy="24" r="2" fill="#3a2a4a"/><circle cx="36.5" cy="24" r="2" fill="#3a2a4a"/><circle cx="28" cy="23.4" r=".6" fill="#fff"/><circle cx="37" cy="23.4" r=".6" fill="#fff"/>' +
    '<path d="M29 29h6l-3 3.5z" fill="#ff8a3d"/><circle cx="24.5" cy="29" r="2" fill="#ff8fb0" opacity=".7"/><circle cx="39.5" cy="29" r="2" fill="#ff8fb0" opacity=".7"/>' +
    '<path d="M28 13.5c1-4 3-5 4-5s1 2.5-.5 5" fill="#ffd43b"/>' +
    '<path d="M14 38c0 13 8 19 18 19s18-6 18-19l-5 4-4-5-5 5-4-5-4 5-5-5-4 5z" fill="#fff6e8"/>' +
    '<path d="M42 41c0 7-3 11-6 12" fill="none" stroke="#e8d9bc" stroke-width="2.4" stroke-linecap="round"/>',
  palmadas: schaduw() +
    '<g stroke="#ffc233" stroke-width="3.4" stroke-linecap="round"><path d="M10 12l5 5M32 4v6M54 12l-5 5M6 28h6M52 28h6"/></g>' +
    '<g transform="rotate(-14 26 38)"><rect x="17" y="30" width="20" height="24" rx="8" fill="#e6a06a"/>' +
    '<rect x="17" y="13" width="5.5" height="22" rx="2.75" fill="#f6c08e"/><rect x="22.5" y="10" width="5.5" height="24" rx="2.75" fill="#f6c08e"/><rect x="28" y="11" width="5.5" height="23" rx="2.75" fill="#f6c08e"/><rect x="33" y="15" width="5" height="20" rx="2.5" fill="#f6c08e"/>' +
    '<rect x="17" y="27" width="21" height="22" rx="8" fill="#f6c08e"/></g>' +
    '<g transform="rotate(14 40 38)"><rect x="29" y="30" width="20" height="24" rx="8" fill="#d98f58"/>' +
    '<rect x="44" y="13" width="5.5" height="22" rx="2.75" fill="#ffd2a6"/><rect x="38.5" y="10" width="5.5" height="24" rx="2.75" fill="#ffd2a6"/><rect x="33" y="11" width="5.5" height="23" rx="2.75" fill="#ffd2a6"/><rect x="28" y="15" width="5" height="20" rx="2.5" fill="#ffd2a6"/>' +
    '<rect x="28" y="27" width="21" height="22" rx="8" fill="#ffd2a6"/></g>',
  "es-woordjes": schaduw() +
    '<path d="M6 10h30a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H18l-7 6v-6H6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" fill="#2f6fd6" transform="translate(0 2.5)"/>' +
    '<path d="M6 10h30a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H18l-7 6v-6H6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" fill="#4a8fe7"/>' +
    letter(21, 28, "hoi", "#fff", 13) +
    '<path d="M58 26H28a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h18l7 6v-6h5a5 5 0 0 0 5-5V31a5 5 0 0 0-5-5z" fill="#c93f3a" transform="translate(0 2.5)"/>' +
    '<path d="M58 26H28a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h18l7 6v-6h5a5 5 0 0 0 5-5V31a5 5 0 0 0-5-5z" fill="#ff6b57"/>' +
    letter(43, 44, "hola", "#fff", 12),
  tellen: schaduw() +
    [[18, 42, "#ff4d5e", "#c62c43"], [46, 42, "#ff4d5e", "#c62c43"], [32, 22, "#7ed957", "#4ca83a"]].map(([x, y, k, d]) =>
      `<g transform="translate(${x - 32} ${y - 32})"><circle cx="26" cy="35" r="11" fill="${d}"/><circle cx="38" cy="35" r="11" fill="${d}"/>` +
      `<circle cx="26" cy="33" r="11" fill="${k}"/><circle cx="38" cy="33" r="11" fill="${k}"/><path d="M32 23c0-4 1-6 3-8" stroke="#8a5a3c" stroke-width="2.6" stroke-linecap="round" fill="none"/>` +
      '<path d="M34 19c2.5-4 8-4 10-2-2.5 3.5-7 4.5-10 2z" fill="#4cb84f"/><circle cx="25" cy="30" r="2.4" fill="#fff" opacity=".55"/></g>').join(""),
  sommen: schaduw() +
    '<rect x="4" y="12" width="56" height="38" rx="9" fill="#1f9a58" transform="translate(0 3)"/><rect x="4" y="12" width="56" height="38" rx="9" fill="#36cc7c"/>' +
    '<rect x="8" y="16" width="48" height="30" rx="6" fill="#2a7a52"/>' + letter(32, 38, "2+3", "#fff", 20) +
    '<rect x="44" y="46" width="10" height="4" rx="2" fill="#fff"/>' + glans("M10 20c0-1.8.8-2.8 2.4-3.4"),
  tafels: schaduw() +
    '<rect x="6" y="8" width="44" height="44" rx="8" fill="#5a3fd6" transform="translate(0 3)"/><rect x="6" y="8" width="44" height="44" rx="8" fill="#8466ff"/>' +
    [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${15 + c * 9}" cy="${18 + r * 11}" r="3.4" fill="${["#ffd43b", "#5ce07a", "#3ccfff"][r]}"/>`).join("")).join("") +
    '<circle cx="48" cy="46" r="11" fill="#d93356" transform="translate(0 2)"/><circle cx="48" cy="46" r="11" fill="#ff4d6d"/>' +
    '<path d="M43.5 41.5l9 9M52.5 41.5l-9 9" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>',
  telraam: schaduw() +
    '<rect x="5" y="8" width="54" height="46" rx="6" fill="#8a5a3c" transform="translate(0 3)"/><rect x="5" y="8" width="54" height="46" rx="6" fill="#c08a5c"/>' +
    '<rect x="10" y="13" width="44" height="36" rx="3" fill="#fff6e8"/>' +
    [20, 31, 42].map((y, r) => `<path d="M10 ${y}h44" stroke="#9aa3b5" stroke-width="1.6"/>` +
      Array.from({ length: [6, 4, 7][r] }, (_, i) => `<circle cx="${15 + i * 6.2}" cy="${y}" r="3.3" fill="${i < 5 ? "#ff4d5e" : "#fff"}" stroke="${i < 5 ? "#c62c43" : "#c9d3e6"}" stroke-width="1"/>`).join("")).join(""),
  cijferen: schaduw(30, 20) +
    '<rect x="10" y="6" width="40" height="51" rx="5" fill="#b9c6d8" transform="translate(0 3)"/><rect x="10" y="6" width="40" height="51" rx="5" fill="#f4f7fc"/>' +
    letter(42, 23, "52", "#3a4152", 14).replace('text-anchor="middle"', 'text-anchor="end"') +
    letter(42, 37, "−17", "#3a4152", 14).replace('text-anchor="middle"', 'text-anchor="end"') +
    '<path d="M16 42h28" stroke="#3a4152" stroke-width="2.4" stroke-linecap="round"/>' +
    letter(42, 54, "35", "#2bb673", 14).replace('text-anchor="middle"', 'text-anchor="end"') +
    letter(20, 15, "4", "#ff4d5e", 9) + '<path d="M22 13.5l6-8" stroke="#ff4d5e" stroke-width="1.6"/>',
  rekenrace: schaduw() +
    '<rect x="29" y="2" width="6" height="7" rx="2" fill="#6f7a8e"/><rect x="26" y="1" width="12" height="4" rx="2" fill="#8a94a6"/>' +
    '<circle cx="32" cy="35" r="22" fill="#c93f3a" transform="translate(0 3)"/><circle cx="32" cy="35" r="22" fill="#ff6b57"/>' +
    '<circle cx="32" cy="35" r="16.5" fill="#fff"/>' +
    '<path d="M32 35V22" stroke="#3a4152" stroke-width="3" stroke-linecap="round"/><path d="M32 35l8 5" stroke="#ff6b57" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="35" r="2.6" fill="#3a4152"/>' +
    '<path d="M50 6l-6 11h5l-3 9 9-12h-5l3-8z" fill="#ffc233" stroke="#e09a00" stroke-width="1" stroke-linejoin="round"/>' +
    glans("M15 28c1.6-4.6 4.8-8 9-10"),
  rekenmachine: schaduw() +
    '<rect x="12" y="4" width="40" height="53" rx="8" fill="#3a4152" transform="translate(0 3)"/><rect x="12" y="4" width="40" height="53" rx="8" fill="#5a6378"/>' +
    '<rect x="17" y="9" width="30" height="12" rx="3" fill="#bdf5d3"/>' + letter(44, 19, "42", "#2a6b47", 10).replace('text-anchor="middle"', 'text-anchor="end"') +
    [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${17 + c * 11}" y="${26 + r * 9.5}" width="8" height="7" rx="2" fill="${c === 2 ? "#ff9f1c" : "#e8ecf3"}"/>`).join("")).join("") +
    glans("M16 12c0-2 .8-3.2 2.4-3.8"),
  // Knoppen onder de tegels
  volgorde: '<g transform="rotate(35 32 32)"><rect x="26" y="10" width="13" height="36" fill="#ffc233"/><rect x="33" y="10" width="6" height="36" fill="#f0a91a"/>' +
    '<rect x="26" y="3" width="13" height="8" rx="3" fill="#ff8fb0"/><rect x="26" y="10" width="13" height="5" fill="#c8cfdb"/>' +
    '<path d="M26 46h13l-6.5 13z" fill="#f6d7a7"/><path d="M30.6 55.4h3.8l-1.9 3.6z" fill="#3a3a4a"/></g>',
  niveau: '<rect x="6" y="38" width="16" height="20" rx="3" fill="#4a8fe7"/><rect x="24" y="26" width="16" height="32" rx="3" fill="#2bb673"/><rect x="42" y="14" width="16" height="44" rx="3" fill="#ff6b57"/>' +
    letter(14, 52, "1", "#fff", 12) + letter(32, 46, "2", "#fff", 12) + letter(50, 40, "3", "#fff", 12) +
    `<path d="${ster(50, 6.5, 6, 2.6)}" fill="#ffd23f" stroke="#ffd23f" stroke-width="1.2" stroke-linejoin="round"/>`,
  voortgang: '<rect x="6" y="54" width="52" height="4" rx="2" fill="#9aa3b5"/>' +
    '<rect x="10" y="34" width="10" height="20" rx="3" fill="#ffc233"/><rect x="24" y="22" width="10" height="32" rx="3" fill="#4a8fe7"/><rect x="38" y="12" width="10" height="42" rx="3" fill="#2bb673"/>' +
    '<path d="M12 26 28 14l12 4 14-12" fill="none" stroke="#ff6b57" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  leerstof: '<circle cx="22" cy="18" r="9" fill="#f6c08e"/><path d="M8 52c0-11 6-20 14-20s14 9 14 20z" fill="#4a8fe7"/>' +
    '<circle cx="44" cy="26" r="7.5" fill="#e6a06a"/><path d="M32 54c0-9 5-16 12-16s12 7 12 16z" fill="#ff6b57"/>' +
    '<path d="M16 13c2-4 9-5 13 0" fill="none" stroke="#8a5a3c" stroke-width="3.4" stroke-linecap="round"/>',
  toets: '<rect x="10" y="8" width="40" height="50" rx="5" fill="#c08a5c"/><rect x="14" y="14" width="32" height="40" rx="3" fill="#fff"/>' +
    '<rect x="22" y="4" width="16" height="10" rx="3" fill="#8a94a6"/>' +
    '<g fill="#3fcf6e"><rect x="18" y="20" width="7" height="7" rx="2"/><rect x="18" y="31" width="7" height="7" rx="2"/></g><rect x="18" y="42" width="7" height="7" rx="2" fill="#dde3ee"/>' +
    '<path d="M29 23.5h12M29 34.5h12M29 45.5h8" stroke="#c9d3e6" stroke-width="2.6" stroke-linecap="round"/>',
};

// Kleurparen (licht, donker) voor de tegels; een onbekende id krijgt een kleur uit RESERVE op volgorde.
const KLEUREN = {
  nl: ["#ff9a7a", "#f2644c"], es: ["#ffc25c", "#ff9636"], reken: ["#6fb6ff", "#3b82f0"], album: ["#d98cff", "#a64fe0"],
  lees: ["#5fd39a", "#22a865"], klank: ["#9d86ff", "#6a4ff0"], "nl-overtrekken": ["#ff8fb0", "#f0577f"],
  "es-infantil": ["#ffcf57", "#f39c12"], "es-lectura": ["#ff9a7a", "#f2644c"], leer: ["#5fd39a", "#22a865"], silabas: ["#9d86ff", "#6a4ff0"],
  silabario: ["#4fd6c6", "#17a99a"], palmadas: ["#ff8fb0", "#f0577f"], "es-overtrekken": ["#6fd3ff", "#2aa6e8"], "es-woordjes": ["#6fb6ff", "#3b82f0"],
  tellen: ["#ff9a9a", "#e8485a"], sommen: ["#5fd39a", "#22a865"], tafels: ["#9d86ff", "#6a4ff0"], telraam: ["#ffc25c", "#ff9636"],
  cijferen: ["#6fb6ff", "#3b82f0"], rekenrace: ["#ff9a7a", "#f2644c"], rekenmachine: ["#b0bccf", "#7f8ea8"],
};
const RESERVE = [["#9d86ff", "#6a4ff0"], ["#5fd39a", "#22a865"], ["#ff9a7a", "#f2644c"], ["#6fb6ff", "#3b82f0"], ["#ffc25c", "#ff9636"], ["#ff8fb0", "#f0577f"]];

export const tekenIcoon = (id, reserve = "") => (PADEN[id] ? `<svg viewBox="0 0 64 64" aria-hidden="true">${PADEN[id]}</svg>` : reserve);
// Stijl voor een tegel: style="--a:…;--b:…" met de kleur van deze id, of de i-de reservekleur.
export const tegelKleur = (id, i = 0) => {
  const [a, b] = KLEUREN[id] || RESERVE[i % RESERVE.length];
  return `style="--a:${a};--b:${b}"`;
};
// Mooie knop met een klein getekend icoon (Volgorde aanpassen, Niveau kiezen enz.).
export const knopIcoon = (id) => (PADEN[id] ? `<span class="knopicoon">${tekenIcoon(id)}</span>` : "");
