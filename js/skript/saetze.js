// Welche Formulierung kommt, wie der Name hineinkommt und wie lang ein Satz ist (docs/architektur.md,
// Abschnitt 9). Rein: fasst kein DOM an. Die Sätze selbst stehen je Station in js/stationen/<platz>/saetze.js;
// hier stehen nur die wenigen, die der Ablauf an jeder Station braucht.
import { merkeSatz } from '../lernstand.js';
import { figurName, anrede, anreden, gross, zahl, mehrere, menge, kekse, keins, findeLaute } from '../sprache.js';
import { gruppeVon } from '../sprachgruppe.js';
import { sprache, UEBERSETZT } from '../sprachen.js';
import EN from './saetze.en.js';
import NE from './saetze.ne.js';

export const ALLGEMEIN = {
  'allgemein.jetztDu': ['Jetzt du.', 'Jetzt bist du dran.'],
  // Die Figur des Spielers sagt, was das Kind angetippt hat (js/stationen/picknick/teile/fragen.js).
  'antwort.zahl': ['{Z}.'], 'antwort.ja': ['Ja.'], 'antwort.nein': ['Nein.'],
  // Die Eule glaubt nicht einfach, sie prüft: nach jeder Behauptung, auch wenn sie stimmt (docs/sprache.md,
  // Abschnitt „Prüfen statt glauben“). Immer dieselben Worte, damit das Kind das Prüfen wiedererkennt.
  'pruef.an': ['Das prüfen wir.'], 'pruef.stimmt': ['Das stimmt.'],
  // Jede Figur grüßt mit ihrem eigenen Wort (js/skript/gruss.js).
  'gruss.eule': ['Hallo.'], 'gruss.baer': ['Servus.'], 'gruss.dino': ['Hallo zusammen.'], 'gruss.fuchs': ['Moin.'], 'gruss.hase': ['Guten Tag.'],
  'gruss.katze': ['Grüezi.'], 'gruss.eichhoernchen': ['Grüß euch.'], 'gruss.igel': ['Grüß Gott.'], 'gruss.frosch': ['Moin moin.'], 'gruss.maus': ['Hallöchen.'], 'gruss.smiley': ['Huhu.'],
  'gruss.koenigin': ['Seid gegrüßt.'], 'gruss.koch': ['Mahlzeit.'], 'gruss.zauberer': ['Simsalabim.'], 'gruss.clown': ['Hallihallo.'], 'gruss.schlafmuetze': ['Guten Morgen.'],
  'gruss.sportlerin': ['Hallo Team.'], 'gruss.pirat': ['Ahoi.'], 'gruss.taucherin': ['Grüß dich.'], 'gruss.astronautin': ['Hallo, Erde.'],
  'tschuess.eule': ['Tschüss.'], 'tschuess.baer': ['Servus.'], 'tschuess.dino': ['Tschüss zusammen.'], 'tschuess.fuchs': ['Tschüss, bis bald.'], 'tschuess.hase': ['Auf Wiedersehen.'],
  'tschuess.katze': ['Ade.'], 'tschuess.eichhoernchen': ['Macht es gut.'], 'tschuess.igel': ['Auf Wiederschauen.'], 'tschuess.frosch': ['Tschau.'], 'tschuess.maus': ['Bis bald.'], 'tschuess.smiley': ['Tschüssi.'],
  'tschuess.koenigin': ['Lebt wohl.'], 'tschuess.koch': ['Guten Appetit.'], 'tschuess.zauberer': ['Hokuspokus.'], 'tschuess.clown': ['Tschüsseldorf.'], 'tschuess.schlafmuetze': ['Gute Nacht.'],
  'tschuess.sportlerin': ['Bis gleich.'], 'tschuess.pirat': ['Leinen los.'], 'tschuess.taucherin': ['Bis später.'], 'tschuess.astronautin': ['Drei, zwei, eins, tschüss.'],
};

export const WOERTER_MAX = 10;
export const SAETZE_MAX = 2;

// ---------- Sprachgruppen (js/sprachgruppe.js, docs/sprache.md)
// Die Sätze in saetze.js sind die der mittleren Gruppe. Eine Station gibt mit gruppiere() Fassungen für die
// kleine und die große Gruppe dazu, je Schlüssel eine eigene Liste. Gemerkt wird die Liste der mittleren
// Gruppe selbst (nicht ihr Schlüssel): So findet die Fassung auch dann zu ihr, wenn eine Station die Sätze
// mit anderen zusammenlegt ({ ...ALLGEMEIN, ...saetze }).
const FASSUNG = { klein: new WeakMap(), gross: new WeakMap(), schule: new WeakMap() };

// Wörter in geschweiften Klammern, die ein Satz braucht.
export const platzhalter = (text) => new Set([...String(text).matchAll(/\{(\p{L}+)\}/gu)].map((m) => m[1]));
// Eine Bitte oder Frage an jemanden: Sie bleibt in allen Gruppen wörtlich gleich.
export const istBitte = (text) => /\?|\{name\}|\{du\}/u.test(text);
// {du} markiert eine Bitte an das Kind (N163). Dort darf die Anrede stehen: Meist fällt sie weg, und die Eule
// sagt „du“. Den Namen setzt der Besuch nur ein, wenn er Aufmerksamkeit braucht (js/skript/ablauf.js).
export const anDich = (l) => (Array.isArray(l) ? l : [l]).some((s) => String(s).includes('{du}'));

export function gruppiere(basis, fassungen = {}) {
  for (const [gruppe, tabelle] of Object.entries(fassungen)) {
    if (!FASSUNG[gruppe]) throw new Error(`Unbekannte Sprachgruppe: ${gruppe}`);
    for (const [schluessel, l] of Object.entries(tabelle)) {
      const mitte = basis[schluessel];
      if (!Array.isArray(mitte)) throw new Error(`Fassung ${gruppe} für einen Schlüssel ohne Satz: ${schluessel}`);
      if (mitte.some(istBitte)) throw new Error(`Eine Bitte bleibt in allen Gruppen gleich: ${schluessel}`);
      if (!Array.isArray(l) || !l.length) throw new Error(`Fassung ${gruppe} ohne Satz: ${schluessel}`);
      // Die Fassung braucht keine Werte, die der Ablauf für diesen Satz nicht mitgibt. Weglassen darf sie
      // welche: „Du hast zwei mehr.“ statt „Du hast fünf, ich habe drei. Du hast zwei mehr.“
      const da = platzhalter(mitte.join(' ')), fremd = [...platzhalter(l.join(' '))].filter((p) => !da.has(p));
      if (fremd.length) throw new Error(`Fassung ${gruppe} für ${schluessel} braucht andere Platzhalter: ${fremd.join(', ')}`);
      FASSUNG[gruppe].set(mitte, l);
    }
  }
  return basis;
}

// ---------- Übersetzungen (js/sprachen.js, docs/sprache.md, Abschnitt „Mehrere Sprachen“)
// Jede Station gibt mit uebersetze() zu ihren deutschen Sätzen die englischen und die nepalesischen dazu, unter
// denselben Schlüsseln. Gemerkt wird wie bei den Gruppen die deutsche Liste der mittleren Gruppe selbst.
// Eine Übersetzung ist entweder eine Liste (für alle Altersgruppen) oder { mittel, klein, gross, schule }.
// Eine Bitte bleibt in allen Gruppen gleich, auch in einer Übersetzung.
const UEBERSETZUNG = Object.fromEntries(UEBERSETZT.map((c) => [c, new WeakMap()]));
// Deutsche Listen, zu denen in einer Sprache die Übersetzung fehlte (Werkzeug werkzeuge/sprachprobe.mjs).
export const FEHLT = Object.fromEntries(UEBERSETZT.map((c) => [c, new Map()]));

// Platzhalter, die aus demselben Wert entstehen wie andere (ersatz unten). Eine Übersetzung darf jeden davon
// nehmen, wenn das Deutsche einen aus derselben Familie hat: „{dem}“ wird auf Englisch „{gast}“.
const FAMILIE = [['gast', 'Gast', 'dem', 'den', 'ruf'], ['D', 'einD', 'EinD', 'einenD', 'keinD'], ['nD', 'ND'], ['n', 'N'], ['f', 'F', 'fe', 'fen'], ['te', 'ten']];
const verwandt = (p) => new Set(FAMILIE.filter((f) => f.includes(p)).flat().concat(p));

export function uebersetze(basis, sprachen = {}) {
  for (const [code, tabelle] of Object.entries(sprachen)) {
    if (!UEBERSETZUNG[code]) throw new Error(`Unbekannte Sprache: ${code}`);
    for (const [schluessel, u] of Object.entries(tabelle)) {
      const mitte = basis[schluessel];
      if (!Array.isArray(mitte)) throw new Error(`Übersetzung ${code} für einen Schlüssel ohne Satz: ${schluessel}`);
      const gruppen = Array.isArray(u) ? { mittel: u } : u;
      if (!Array.isArray(gruppen.mittel) || !gruppen.mittel.length) throw new Error(`Übersetzung ${code} ohne Satz: ${schluessel}`);
      if (mitte.some(istBitte) && Object.keys(gruppen).some((g) => g !== 'mittel')) throw new Error(`Eine Bitte bleibt in allen Gruppen gleich: ${code} ${schluessel}`);
      const erlaubt = new Set([...platzhalter(mitte.join(' '))].flatMap((p) => [...verwandt(p)]));
      for (const [g, l] of Object.entries(gruppen)) {
        if (!['mittel', ...Object.keys(FASSUNG)].includes(g)) throw new Error(`Unbekannte Sprachgruppe: ${g}`);
        const fremd = [...platzhalter(l.join(' '))].filter((p) => !erlaubt.has(p));
        if (fremd.length) throw new Error(`Übersetzung ${code} ${g} für ${schluessel} braucht andere Platzhalter: ${fremd.join(', ')}`);
        if (anDich(mitte) !== anDich(l) && g === 'mittel') throw new Error(`Übersetzung ${code} für ${schluessel}: {du} muss wie im Deutschen stehen`);
      }
      UEBERSETZUNG[code].set(mitte, gruppen);
    }
  }
  return basis;
}

// Die übersetzten Gruppen zu einer deutschen Liste, sonst null.
export const uebersetzung = (l, code = sprache()) => UEBERSETZUNG[code]?.get(l) ?? null;

// Die Fassung einer Liste für eine Gruppe, sonst die Liste selbst.
// Ab 6 gilt die Fassung „schule“, wo es keine gibt, die von „gross“. In einer anderen Sprache gilt ihre
// Übersetzung in derselben Reihenfolge, sonst ihre mittlere Gruppe. Fehlt die Übersetzung ganz, bleibt der
// deutsche Satz: Das soll nie passieren (die Sprache stünde dann nicht in der Wahl) und wird gemerkt.
export function fassung(l, gruppe) {
  const code = sprache();
  if (code !== 'de') {
    const u = UEBERSETZUNG[code].get(l);
    if (u) return u[gruppe] ?? (gruppe === 'schule' ? u.gross : null) ?? u.mittel;
    FEHLT[code].set(l, (FEHLT[code].get(l) ?? 0) + 1);
  }
  return FASSUNG[gruppe]?.get(l) ?? (gruppe === 'schule' ? FASSUNG.gross.get(l) : null) ?? l;
}

// Die Liste zu einem Schlüssel in der Fassung der Gruppe. Fehlt er, ist das ein Fehler im Skript.
export function liste(saetze, schluessel, gruppe = 'mittel') {
  const l = saetze[schluessel];
  if (!Array.isArray(l) || !l.length) throw new Error(`Kein Satz für den Schlüssel: ${schluessel}`);
  return fassung(l, gruppe);
}

// Beim ersten Mal der erste Satz der Liste (der einfachste). Danach ein anderer als beim letzten Mal,
// zufällig aus den übrigen. Das Ergebnis wird in stand.saetze gemerkt. Die Gruppe kommt aus dem Alter.
export function waehleSatz(schluessel, stand, zufall, saetze = ALLGEMEIN, gruppe = gruppeVon(stand)) {
  const l = liste(saetze, schluessel, gruppe);
  const e = stand.saetze?.[schluessel];
  let nummer = 0;
  if (e && l.length > 1) {
    const uebrig = l.map((_, i) => i).filter((i) => i !== e.zuletzt);
    nummer = uebrig[Math.min(uebrig.length - 1, Math.floor(zufall() * uebrig.length))];
  }
  merkeSatz(stand, schluessel, nummer);
  return l[nummer];
}

// Die Wörter, die für die Platzhalter eingesetzt werden. werte: { gast, ding, n, k, name, … }.
// {gast} „der Hase“, {Gast} „Der Hase“, {dem} „dem Hasen“, {den} „den Hasen“, {ruf} „Hase“ (Anrede),
// {D} „Teller“ (Mehrzahl), {einD} „ein Teller“, {EinD}, {einenD} „einen Teller“, {keinD} „keinen Teller“,
// {n} Zahl als Wort, {N} dasselbe groß, {nD} „einen Teller“ oder „drei Teller“, {ND} „Ein Teller“, {k} „drei Kekse“, {name} der Name des Spielers.
// Jeder weitere Wert gilt unter seinem Namen.
function ersatz(werte) {
  const e = { ...werte };
  if (werte.gast) Object.assign(e, { gast: figurName(werte.gast), Gast: gross(figurName(werte.gast)), dem: figurName(werte.gast, 'wem'), den: figurName(werte.gast, 'wen'), ruf: anrede(werte.gast) });
  if (werte.ding) {
    const ein = menge(1, werte.ding, 'wer'), einen = menge(1, werte.ding, 'wen');
    Object.assign(e, { D: mehrere(werte.ding), einD: ein, EinD: gross(ein), einenD: einen, keinD: keins(werte.ding) });
  }
  if (werte.n != null) Object.assign(e, { n: zahlwort(werte.n), N: gross(zahlwort(werte.n)) });
  if (werte.n != null && werte.ding && werte.n <= 20) Object.assign(e, { nD: menge(werte.n, werte.ding, 'wen'), ND: gross(menge(werte.n, werte.ding, 'wer')) });
  if (werte.k != null) e.k = kekse(werte.k);
  return e;
}

// Eine Form für einen Zuhörer und eine für mehrere: {Schau|Schaut}, {Komm|Kommt}, {Lass es dir|Lasst es euch}.
export const FORM = /\{([^{}|]*)\|([^{}|]*)\}/gu;

// Zahlen als Wort bis zwölf, darüber als Ziffern (auf Nepali in Devanagari).
export const zahlwort = (n) => (Number.isInteger(n) && n >= 0 && n <= 12 ? zahl(n) : sprache() === 'ne' ? zahl(n) : String(n));

export function fuelle(satz, werte = {}) {
  const e = ersatz(werte);
  // {Schau|Schaut}: Die erste Form spricht einen an, die zweite mehrere (werte.mehrere: Es hören mindestens zwei zu).
  // {du}: ohne Namen nichts, mit Namen „Mia, “ und das nächste Wort klein (N26).
  const text = satz.replace(FORM, (_, eins, viele) => (werte.mehrere ? viele : eins)).replace(/\{du\}\s*([\p{L}\p{M}]*)/gu, (_, w) => (werte.du ? `${werte.du}, ${klein(w)}` : w));
  const fertig = text.replace(/\{(\p{L}+)\}/gu, (_, k) => {
    if (e[k] == null) throw new Error(`Für {${k}} fehlt der Wert im Satz: ${satz}`);
    return String(e[k]);
  });
  // Die Stationen geben Zahlen oft groß mit ({Z}, {A}), weil sie im Deutschen am Satzanfang stehen. Im Englischen
  // stehen sie oft mitten im Satz: „It is five o’clock.“
  // Eingesetzte Wörter stehen im Englischen klein („the Queen“, „strawberry“); am Satzanfang werden sie groß.
  return sprache() === 'en' ? fertig.replace(ZAHL_MITTEN, (_, davor, w) => davor + w.toLowerCase()).replace(SATZANFANG, (_, davor, b) => davor + b.toUpperCase()) : fertig;
}
const SATZANFANG = /(^|[.!?…]\s+)(\p{Ll})/gu;
const ZAHL_MITTEN = /([^.!?…:\s]\s+)(Zero|One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|Fourteen|Fifteen|Sixteen|Seventeen|Eighteen|Nineteen|Twenty)(?![\p{L}])/gu;

// Wörter, die auch hinter dem Namen groß bleiben: im Deutschen Namen der Figuren und der Dinge, im
// Englischen Namen und „I“. Nepali kennt keine großen Buchstaben.
const NAMEN = {
  de: () => new Set([...anreden(), ...['teller', 'becher', 'loeffel', 'keks'].map(mehrere), 'Keks']),
  en: () => new Set([...anreden().filter((n) => !/^the /.test(n)), 'I']),
};
const namen = {};
function klein(wort) {
  const code = sprache();
  if (!NAMEN[code]) return wort;
  namen[code] ??= NAMEN[code]();
  return namen[code].has(wort) ? wort : wort.charAt(0).toLowerCase() + wort.slice(1);
}

// Setzt eine Anrede vorn an: „Mia, wie viele Teller brauchen wir?“ Das erste Wort wird klein, außer es
// ist der Name einer Figur oder eines Dings.
export function mitAnrede(satz, name) {
  if (!name) throw new Error('Die Anrede braucht einen Namen.');
  const erstes = satz.match(/^[\p{L}]+/u)?.[0] ?? '';
  const rest = satz.slice(0, erstes.length) === erstes && erstes ? klein(erstes) + satz.slice(erstes.length) : satz;
  return `${name}, ${rest}`;
}

// Der fertige Satz zu einem Schlüssel. werte.anrede: der Name, der vorn angesetzt wird (Spieler oder Gast).
// Mit Anrede ist der Satz eine Bitte an jemanden und bleibt in allen Gruppen gleich.
export function satz(schluessel, stand, zufall, saetze, werte = {}) {
  const { anrede: an, ...rest } = werte;
  const text = fuelle(waehleSatz(schluessel, stand, zufall, saetze, an ? 'mittel' : gruppeVon(stand)), rest);
  return an ? mitAnrede(text, an) : text;
}

// ---------- Prüfen eines Satzes (Regeln 2 bis 5)

export const woerter = (text) => (String(text).replace(FORM, '$1').replace(/\{du\}/gu, '').replace(/\{\p{L}+\}/gu, 'x').match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).length;
// Die Fragen eines Textes, jede mit ihrem Fragezeichen.
const fragen = (text) => (String(text).match(/[^.!?…।]+\?/g) ?? []).map((f) => f.trim());
// Nepali schließt einen Satz mit „।“.
export const teilsaetze = (text) => String(text).split(/[.!?…।]+/).map((t) => t.trim()).filter(Boolean);

// Je Sprache: Lob als Urteil, das Erkennen im Begrüßungs-Rätsel (eine verneinte Frage, die niemanden etwas
// fragt) und verneinte Fragen. Nepali verneint mit „न“ vor dem Verb und mit „छैन“, „होइन“, „नि“.
const REGEL = {
  de: {
    lob: /(?<![\p{L}])(richtig|falsch|super|toll|prima|gut gemacht|leider)(?![\p{L}])/iu,
    erkennen: /^Ist das( da[^?]*)? nicht \{\p{L}+\}\?$|^Ist das( da[^?]*)? nicht (der|die|das) \p{L}+\?$/u,
    verneint: /(?<![\p{L}])(nicht|kein|keine|keinen|keinem|keiner|nie)(?![\p{L}])[^.!?]*\?/iu,
    oder: /,\s*oder\s*\?/iu,
  },
  en: {
    lob: /(?<![\p{L}]|the |your |my )(right|wrong|correct|incorrect|great|super|awesome|brilliant|well done|good job|clever|unfortunately|sadly)(?![\p{L}])/iu,
    erkennen: /^Isn't that \{\p{L}+\}\?$|^Isn't that [\p{L} ]+\?$/u,
    verneint: /((?<![\p{L}])(not|no|never)(?![\p{L}])|n't)[^.!?]*\?/iu,
    oder: /,\s*(right|isn't it|aren't they|don't they|didn't they|okay)\s*\?/iu,
  },
  ne: {
    lob: /(सही|गलत|स्याबास|शाबास|धेरै राम्रो|राम्रो गर्‍यौ|राम्रो गर्यौ|अफसोस|दुर्भाग्य)/u,
    erkennen: /^के त्यो \S+ (होइन|हैन) र\?$|^के त्यो \{\p{L}+\} (होइन|हैन) र\?$/u,
    verneint: /(?<![\p{L}\p{M}])(छैन|छैनन्|होइन|हैन|नभ|नगर|नहु|नआ|नजा|नदे|नहे|नसक)[^।.!?]*\?/u,
    oder: /,\s*(हैन|होइन|है)\s*\?/u,
    // Eine Frage beginnt mit dem Fragewort (के, कति, कहाँ …), nach der Anrede ({du}, „{ruf}, “).
    fragewort: /^(\{du\}|\{\p{L}+\},\s*)*(के|कति|कतिऔँ|कहाँ|कता|कुन|कुनमा|कुनपट्टि|को|कसले|कसको|कसलाई|कसरी|किन|कस्तो|कहिले)(?![\p{L}\p{M}])/u,
  },
};

// Die Mängel eines Satzes als Liste von Wörtern. Leer heißt: Der Satz hält alle Regeln.
// Wörter je Satz: Nepali hängt Postpositionen an und zählt darum etwas weniger Wörter; die Grenze bleibt dieselbe.
export function pruefeSatz(text, code = sprache()) {
  const maengel = [];
  const teile = teilsaetze(text);
  const r = REGEL[code];
  if (teile.length > SAETZE_MAX) maengel.push(`mehr als ${SAETZE_MAX} Sätze`);
  if (teile.some((t) => woerter(t) > WOERTER_MAX)) maengel.push(`mehr als ${WOERTER_MAX} Wörter`);
  const laute = findeLaute(text, code);
  if (laute.length) maengel.push(`Laut: ${laute.join(', ')}`);
  if (r.lob.test(text)) maengel.push('Lob als Urteil');
  if (r.verneint.test(text) && !r.erkennen.test(text)) maengel.push('verneinte Frage');
  if (r.oder.test(text)) maengel.push('„oder?“ am Ende');
  if (r.fragewort && fragen(text).some((f) => !r.fragewort.test(f))) maengel.push('Frage ohne Fragewort am Anfang');
  return maengel;
}

// Alle Mängel einer Satztabelle: [{ schluessel, satz, maengel }].
export function pruefeSaetze(saetze, code = 'de') {
  const liste = [];
  for (const [schluessel, l] of Object.entries(saetze)) {
    if (!Array.isArray(l) || !l.length) { liste.push({ schluessel, satz: null, maengel: ['keine Liste von Sätzen'] }); continue; }
    for (const s of l) {
      const maengel = pruefeSatz(s, code);
      if (maengel.length) liste.push({ schluessel, satz: s, maengel });
    }
  }
  return liste;
}

// Die Übersetzungen einer deutschen Satztabelle in einer Sprache: was fehlt und was die Regeln bricht.
// [{ schluessel, satz, maengel }]; „fehlt“ heißt, der Schlüssel hat keine Übersetzung.
export function pruefeUebersetzung(saetze, code) {
  const liste = [];
  for (const [schluessel, l] of Object.entries(saetze)) {
    const u = uebersetzung(l, code);
    if (!u) { liste.push({ schluessel, satz: l[0], maengel: ['fehlt'] }); continue; }
    for (const s of Object.values(u).flat()) {
      const maengel = pruefeSatz(s, code);
      if (maengel.length) liste.push({ schluessel, satz: s, maengel });
    }
  }
  return liste;
}

uebersetze(ALLGEMEIN, { en: EN, ne: NE });
