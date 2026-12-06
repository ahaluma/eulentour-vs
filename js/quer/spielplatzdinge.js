// Die Dinge auf dem Spielplatz (docs/stationen.md) als SVG-Text. Der Nullpunkt jedes Bildes ist seine
// Mitte. Ein Feld der Szene ist 60 breit. Diese Datei fasst das DOM nicht an.

// Die drei Sorten: Erdbeere, Vanille, Schokolade.
export const SORTEN = ['Erdbeere', 'Vanille', 'Schokolade'];
const EIS = ['#f7a1b5', '#fff3c4', '#8a5a3c'], EIS_RAND = ['#d9708a', '#d9c98a', '#5f3a22'];
// Die drei Farben der Kette am Eiswagen, mit ihrem Wort (js/wortschatz.js): rot, gelb, blau.
export const KETTE_FARBEN = ['rot', 'gelb', 'blau'];
const KETTE = ['#e5484d', '#f5c518', '#3d7fd9'], KETTE_RAND = ['#9e2a2e', '#a8820a', '#24508f'];
const kugel = (f, y = 0, r = 13) => `<circle cx="0" cy="${y}" r="${r}" fill="${EIS[f]}" stroke="${EIS_RAND[f]}" stroke-width="2.5"/><path d="M${-r * 0.5} ${y - r * 0.35} q${r * 0.4} ${-r * 0.5} ${r * 0.9} ${-r * 0.1}" fill="none" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`;
const waffel = '<path d="M-12 -8 H12 L0 26Z" fill="#e2b06a" stroke="#a9743c" stroke-width="2.5" stroke-linejoin="round"/><path d="M-7 -2 L5 12 M7 -2 L-5 12" stroke="#a9743c" stroke-width="1.5" opacity=".7"/>';
// Ein Eis: i = Sorte + 3 · Kugeln (0 bis 3 Kugeln). Der Nullpunkt liegt am Rand der Waffel.
export const eis = (sorte, kugeln) => sorte + 3 * kugeln;
const eisBild = (i) => {
  const f = i % 3, n = Math.floor(i / 3);
  let k = '';
  for (let j = 0; j < n; j += 1) k += kugel(f, -16 - j * 17);
  return waffel + k;
};

// Der Eiswagen: ein Fahrrad mit Kühlkasten, die Theke oben bei y = −96. offen: Der Schirm ist aufgespannt.
// Das gemalte Eis hängt als Schild am Schirmstock, damit die ganze Vorderseite des Kastens frei ist für die
// Kette des Verkäufers (S2.stapel, S2.muster).
const wagen = (offen) => {
  const schirm = offen
    ? '<path d="M0 -100 V-236" stroke="#8a6248" stroke-width="7"/><path d="M-150 -214 Q0 -300 150 -214Z" fill="#fff" stroke="#c94a48" stroke-width="4" stroke-linejoin="round"/><path d="M-150 -214 Q-100 -268 -50 -214 M-50 -214 Q0 -276 50 -214 M50 -214 Q100 -268 150 -214" fill="#f25f5c" opacity=".85"/>'
    : '<path d="M0 -100 V-236" stroke="#8a6248" stroke-width="7"/><path d="M-12 -120 L0 -246 L12 -120Z" fill="#f25f5c" stroke="#c94a48" stroke-width="3" stroke-linejoin="round"/>';
  return `<ellipse cx="10" cy="4" rx="170" ry="12" fill="#0002"/>${schirm}
    <g fill="none" stroke="#4c5a66" stroke-width="7"><circle cx="-92" cy="-26" r="26"/><circle cx="60" cy="-26" r="26"/><circle cx="172" cy="-26" r="26"/><path d="M118 -52 L172 -26 M118 -52 L150 -112 h26" stroke-linecap="round"/></g>
    <rect x="-128" y="-96" width="246" height="66" rx="10" fill="#bfe6f5" stroke="#3d8bd3" stroke-width="4"/><rect x="-136" y="-104" width="262" height="14" rx="6" fill="#fff" stroke="#3d8bd3" stroke-width="3"/>
    <g transform="translate(0 -150)"><circle cx="0" cy="-4" r="26" fill="#fff" stroke="#3d8bd3" stroke-width="4"/><g transform="scale(.75) translate(0 -4)">${waffel}${kugel(0, -16, 11)}</g></g>`;
};

// Ein Eimer zum Durchschauen: Man sieht, wie hoch der Sand darin steht. b, h: Breite und Höhe, f: die Farbe,
// voll: wie viel davon voll ist (0 bis 1).
const eimer = (b, h, f, voll = 0) => {
  const unten = h / 2, oben = -h / 2, rand = (y) => b * (0.36 + 0.14 * (unten - y) / h), y = unten - h * voll;
  const sand = voll > 0 ? `<path d="M${-rand(y)} ${y} H${rand(y)} L${b * 0.36} ${unten} H${-b * 0.36}Z" fill="${INHALT}"/><path d="M${-rand(y)} ${y} H${rand(y)}" stroke="${SAND_RAND}" stroke-width="3"/>` : '';
  return `<ellipse cx="0" cy="${unten}" rx="${b * 0.42}" ry="5" fill="#0002"/>${sand}<path d="M${-b / 2} ${oben} H${b / 2} L${b * 0.36} ${unten} H${-b * 0.36}Z" fill="${f}" fill-opacity=".18" stroke="${f}" stroke-width="4" stroke-linejoin="round"/><path d="M${-b / 2} ${oben} Q0 ${-h * 1.1} ${b / 2} ${oben}" fill="none" stroke="#5f6770" stroke-width="3"/>`;
};
// INHALT: Sand in Eimer und Form, dunkler als der Boden des Sandkastens, damit man den Füllstand sieht.
const SAND = '#e3c88f', SAND_RAND = '#b9975a', INHALT = '#c9a05a';
const sand = SAND, sandRand = SAND_RAND;

// Ein kleiner Frosch von vorn, k: so groß. zunge: Er schnappt nach einer Fliege.
const frosch = (k, zunge) => `<g transform="scale(${k})"><ellipse cx="0" cy="-1" rx="17" ry="4" fill="#0002"/>
    <ellipse cx="-12" cy="-6" rx="7" ry="6" fill="#5fae3a"/><ellipse cx="12" cy="-6" rx="7" ry="6" fill="#5fae3a"/>
    <ellipse cx="0" cy="-14" rx="15" ry="12" fill="#8fd14f" stroke="#4f9a35" stroke-width="2"/><ellipse cx="0" cy="-11" rx="9" ry="7" fill="#e6f5b8"/>
    <circle cx="-8" cy="-26" r="6" fill="#8fd14f" stroke="#4f9a35" stroke-width="2"/><circle cx="8" cy="-26" r="6" fill="#8fd14f" stroke="#4f9a35" stroke-width="2"/>
    <circle cx="-8" cy="-27" r="3.5" fill="#fff"/><circle cx="8" cy="-27" r="3.5" fill="#fff"/><circle cx="-7.5" cy="-27" r="2" fill="#2b1a10"/><circle cx="8.5" cy="-27" r="2" fill="#2b1a10"/>
    ${zunge ? '<path d="M0 -17 Q6 -34 10 -44" stroke="#e3647a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="10" cy="-45" r="3.5" fill="#e3647a"/><ellipse cx="0" cy="-17" rx="5" ry="3" fill="#7a2e3a"/>' : '<path d="M-6 -18 Q0 -14 6 -18" stroke="#3f7f25" stroke-width="2" fill="none" stroke-linecap="round"/>'}</g>`;

export const BILD = {
  eis: (i = 0) => eisBild(i),
  // Eine einzelne Kugel, in der Theke oder auf dem Weg zur Waffel.
  kugel: (i = 0) => kugel(i % 3),
  // Eine Sorte in der Theke: ein Becher voll Eis.
  sorte: (i = 0) => `<rect x="-20" y="-6" width="40" height="22" rx="5" fill="#dfe7ee" stroke="#8e9ba8" stroke-width="3"/><path d="M-17 -6 Q-10 -26 0 -18 Q10 -28 17 -6Z" fill="${EIS[i % 3]}" stroke="${EIS_RAND[i % 3]}" stroke-width="2.5" stroke-linejoin="round"/>`,
  eiswagen: () => wagen(true), eiswagenzu: () => wagen(false),
  // Ein Ring der Kette am Eiswagen, groß und kräftig: i = 0 rot, 1 gelb, 2 blau (KETTE). Die Ringe greifen
  // ineinander, wenn sie 33 auseinander hängen ('kette:…').
  glied: (i = 0) => `<rect x="-21" y="-14" width="42" height="28" rx="14" fill="none" stroke="${KETTE_RAND[i % 3]}" stroke-width="11"/><rect x="-21" y="-14" width="42" height="28" rx="14" fill="none" stroke="${KETTE[i % 3]}" stroke-width="6.5"/><path d="M-12 -12 q6 -3 14 -2" fill="none" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/>`,
  // Wo ein Ring fehlt: ein gestrichelter Umriss, damit man die Lücke sieht.
  gliedLeer: () => '<rect x="-21" y="-14" width="42" height="28" rx="14" fill="none" stroke="#8e9ba8" stroke-width="4" stroke-dasharray="7 6"/>',
  // Ein Haken am Kasten, an dem die Kette hängt.
  haken: () => '<circle cx="0" cy="-8" r="6" fill="#8e9ba8" stroke="#5f6770" stroke-width="2.5"/><path d="M0 -3 v8 q0 9 -8 7" fill="none" stroke="#5f6770" stroke-width="4" stroke-linecap="round"/>',
  // Die Tafel am Wagen zeigt, welche Nummer dran ist.
  tafel: (i = 0) => `<rect x="-26" y="-24" width="52" height="48" rx="6" fill="#33423a" stroke="#8a6248" stroke-width="5"/><text x="0" y="13" text-anchor="middle" font-size="36" font-weight="800" fill="#fff" style="font-family:inherit">${i}</text>`,
  zettel: (i = 0) => `<rect x="-17" y="-20" width="34" height="40" rx="4" fill="#fffaf0" stroke="#c9b48a" stroke-width="3"/><text x="0" y="11" text-anchor="middle" font-size="30" font-weight="800" fill="#2b1a10" style="font-family:inherit">${i}</text>`,
  serviette: () => '<path d="M-12 -10 L10 -12 L13 9 L-10 12Z" fill="#fff" stroke="#c9c2b4" stroke-width="2.5" stroke-linejoin="round"/>',
  // Die Wippe: i = 0 waagrecht, 1 links unten, 2 rechts unten. Der Nullpunkt ist der Fuß des Bocks.
  wippe: (i = 0) => `<path d="M-26 0 L0 -42 L26 0Z" fill="#8e9ba8" stroke="#5f6770" stroke-width="4" stroke-linejoin="round"/>
    <g transform="translate(0 -42) rotate(${[0, -9, 9][i % 3]})"><rect x="-160" y="-8" width="320" height="14" rx="6" fill="#f2c230" stroke="#c79a1e" stroke-width="3"/>
    <g fill="#c94a48"><rect x="-162" y="-14" width="44" height="8" rx="4"/><rect x="118" y="-14" width="44" height="8" rx="4"/></g><path d="M-112 -8 v-22 h-14 M112 -8 v-22 h14" fill="none" stroke="#5f6770" stroke-width="5" stroke-linecap="round"/></g>`,
  // Die Eimer: i = Inhalt mal zehn plus Füllung, beides in kleinen Eimern. Der kleine Eimer hat Inhalt 1, der
  // große 2, 3 oder 4; je mehr hineinpasst, desto größer ist er gemalt. i = 20 ist der leere große Eimer, 21 ist
  // derselbe halb voll. Ohne Inhalt (i unter 10) gilt der alte Schlüssel: gerade der kleine, ungerade der große.
  eimer: (i = 0) => {
    const inhalt = i >= 10 ? Math.floor(i / 10) : (i % 2 ? 2 : 1), drin = i >= 10 ? i % 10 : 0, k = Math.sqrt(inhalt);
    return eimer(38 * k, 34 * k, inhalt > 1 ? '#3d8bd3' : '#f25f5c', Math.min(1, drin / inhalt));
  },
  schaufel: () => '<g transform="rotate(35)"><rect x="-3" y="-30" width="6" height="34" rx="3" fill="#8a6248"/><path d="M-11 4 H11 V18 Q0 30 -11 18Z" fill="#f2c230" stroke="#c79a1e" stroke-width="2.5"/></g>',
  // Die Kuchenform zum Durchschauen, mit einem Strich für jedes Teil: i = Teile mal zehn plus volle Teile.
  // Unter 10: vier Teile, i davon voll.
  form: (i = 0) => {
    const teile = i >= 10 ? Math.floor(i / 10) : 4, drin = i >= 10 ? i % 10 : i, h = 40, y = (n) => 20 - (h * n) / teile, x = (yy) => 30 - (6 * (yy + 20)) / h;
    let striche = '';
    for (let n = 1; n < teile; n += 1) striche += `M${-x(y(n))} ${y(n)} h${x(y(n)) * 0.35} M${x(y(n))} ${y(n)} h${-x(y(n)) * 0.35} `;
    const sandteil = drin > 0 ? `<path d="M${-x(y(drin))} ${y(drin)} H${x(y(drin))} L24 20 H-24Z" fill="${INHALT}"/><path d="M${-x(y(drin))} ${y(drin)} H${x(y(drin))}" stroke="${SAND_RAND}" stroke-width="3"/>` : '';
    return `<ellipse cx="0" cy="22" rx="28" ry="5" fill="#0002"/>${sandteil}<path d="M-30 -20 H30 L24 20 H-24Z" fill="#4caf50" fill-opacity=".15" stroke="#35803a" stroke-width="4" stroke-linejoin="round"/><path d="${striche}" stroke="#35803a" stroke-width="3" stroke-linecap="round"/>`;
  },
  sandkuchen: () => `<ellipse cx="0" cy="12" rx="24" ry="5" fill="#0002"/><path d="M-22 12 L-17 -10 H17 L22 12Z" fill="${sand}" stroke="${sandRand}" stroke-width="3" stroke-linejoin="round"/><path d="M-9 -10 V12 M9 -10 V12" stroke="${sandRand}" stroke-width="2" opacity=".6"/>`,
  // Pip, der kleine Frosch am Teich (S3). i = 0 sitzt, 1 schnappt mit der Zunge. Der Nullpunkt liegt unter den Füßen.
  pip: (i = 0) => frosch(2, i % 2 === 1),
  // Pips Mama: größer, mit einer Blüte am Kopf.
  froschmama: () => `${frosch(2.7, false)}<g transform="translate(24 -90) scale(1.8)"><path d="M0 0 L-7 -12 L-2 -6 L0 -15 L2 -6 L7 -12Z" fill="#ff9ec4" stroke="#d96b98" stroke-width="1.5" stroke-linejoin="round"/></g>`,
  // Eine Fliege mit zwei Flügeln.
  fliege: () => '<g><ellipse cx="-6" cy="-7" rx="8" ry="5" fill="#dff3ff" stroke="#8fb6cc" stroke-width="1.5" transform="rotate(-25 -6 -7)"/><ellipse cx="6" cy="-7" rx="8" ry="5" fill="#dff3ff" stroke="#8fb6cc" stroke-width="1.5" transform="rotate(25 6 -7)"/><ellipse cx="0" cy="0" rx="7" ry="9" fill="#3a3f45"/><circle cx="-3" cy="-6" r="2.5" fill="#c94a48"/><circle cx="3" cy="-6" r="2.5" fill="#c94a48"/></g>',
  // Ein Blatt, das der Wind bringt. i: die Farbe.
  blatt: (i = 0) => {
    const f = ['#e08a2c', '#c9502e', '#d9b02f'][i % 3];
    return `<g transform="rotate(${[-20, 25, 60][i % 3]})"><path d="M-30 0 Q-12 -26 26 -6 Q34 0 26 6 Q-12 26 -30 0Z" fill="${f}" stroke="#8a4a1c" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-30 0 H22 M-8 0 l10 -10 M-8 0 l10 10 M6 0 l8 -7 M6 0 l8 7" fill="none" stroke="#8a4a1c" stroke-width="2" stroke-linecap="round"/></g>`;
  },
};

// Halbe Breite und Höhe, für Ringe und Tippflächen.
export const MASS = {
  pip: [36, 60], froschmama: [48, 82], fliege: [12, 12], blatt: [32, 22], eis: [18, 34], kugel: [16, 16], sorte: [24, 24], eiswagen: [190, 130], eiswagenzu: [190, 130], tafel: [30, 28], zettel: [20, 24], serviette: [16, 14],
  wippe: [165, 40], eimer: [30, 30], schaufel: [18, 26], form: [32, 24], sandkuchen: [26, 18],
};
