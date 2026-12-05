// Wörter und Satzbausteine. Immer dieselben Wörter für dasselbe (E5).
// Jede Sprache hat ihre eigenen Wörter und Formen; welche gilt, sagt js/sprachen.js. Deutsch kennt Fälle
// („einen Keks“, „ein Keks“), Englisch Artikel und Mehrzahl („a cookie“, „three cookies“), Nepali das
// Zählwort „वटा“ („तीन वटा बिस्कुट“) und Ziffern in Devanagari.
import { TIERE, mitSpieler } from './besetzung.js';
import { sprache, devanagari } from './sprachen.js';

const ZAHLEN = {
  de: ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf',
    'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn', 'zwanzig'],
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'],
  ne: ['शून्य', 'एक', 'दुई', 'तीन', 'चार', 'पाँच', 'छ', 'सात', 'आठ', 'नौ', 'दस', 'एघार', 'बाह्र',
    'तेह्र', 'चौध', 'पन्ध्र', 'सोह्र', 'सत्र', 'अठार', 'उन्नाइस', 'बीस'],
};

// Das Zahlwort in der Sprache des Spiels. Über zwanzig die Ziffern (auf Nepali in Devanagari).
export function zahl(n) {
  const w = ZAHLEN[sprache()][n];
  return w ?? (sprache() === 'ne' ? devanagari(n) : String(n));
}

// Die Zahlwörter einer Sprache, etwa zum Mitzählen.
export const zahlwoerter = (code = sprache()) => ZAHLEN[code];

export function gross(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Die Dinge am Tisch. Deutsch: Wen-Fall, Wer-Fall, Mehrzahl, „jeden“. Englisch: Einzahl mit Artikel, Mehrzahl,
// „every“. Nepali: das Wort (es hat keine eigene Mehrzahl nach einer Zahl), „हरेक“.
const DING = {
  de: {
    keks: ['einen Keks', 'ein Keks', 'Kekse', 'jeden Keks'],
    stein: ['einen Stein', 'ein Stein', 'Steine', 'jeden Stein'],
    teller: ['einen Teller', 'ein Teller', 'Teller', 'jeden Teller'],
    becher: ['einen Becher', 'ein Becher', 'Becher', 'jeden Becher'],
    loeffel: ['einen Löffel', 'ein Löffel', 'Löffel', 'jeden Löffel'],
    kuchen: ['ein Stück Kuchen', 'ein Stück Kuchen', 'Stücke Kuchen', 'jedes Stück'],
  },
  en: {
    keks: ['a cookie', 'a cookie', 'cookies', 'every cookie'],
    stein: ['a stone', 'a stone', 'stones', 'every stone'],
    teller: ['a plate', 'a plate', 'plates', 'every plate'],
    becher: ['a cup', 'a cup', 'cups', 'every cup'],
    loeffel: ['a spoon', 'a spoon', 'spoons', 'every spoon'],
    kuchen: ['a piece of cake', 'a piece of cake', 'pieces of cake', 'every piece'],
  },
  ne: {
    keks: ['एउटा बिस्कुट', 'एउटा बिस्कुट', 'बिस्कुट', 'हरेक बिस्कुट'],
    stein: ['एउटा ढुङ्गा', 'एउटा ढुङ्गा', 'ढुङ्गा', 'हरेक ढुङ्गा'],
    teller: ['एउटा थाल', 'एउटा थाल', 'थाल', 'हरेक थाल'],
    becher: ['एउटा कप', 'एउटा कप', 'कप', 'हरेक कप'],
    loeffel: ['एउटा चम्चा', 'एउटा चम्चा', 'चम्चा', 'हरेक चम्चा'],
    kuchen: ['एक टुक्रा केक', 'एक टुक्रा केक', 'टुक्रा केक', 'हरेक टुक्रा'],
  },
};

// „drei Kekse“, aber „einen Keks“ (Wen-Fall) und „ein Keks“ (Wer-Fall); „three cookies“; „तीन वटा बिस्कुट“.
export function menge(n, art, fall = 'wen') {
  const d = DING[sprache()][art];
  if (n === 1) return d[fall === 'wen' ? 0 : 1];
  if (sprache() === 'ne') return art === 'kuchen' ? `${zahl(n)} ${d[2]}` : `${zahl(n)} वटा ${d[2]}`;
  return `${zahl(n)} ${d[2]}`;
}

export const kekse = (n, fall = 'wen') => menge(n, 'keks', fall);
export const mehrere = (art) => DING[sprache()][art][2];
export const jedes = (art) => DING[sprache()][art][3];
// „keinen Teller“, „no plate“, „कुनै थाल“ (mit verneintem Verb im Satz).
export const keins = (art) => ({ de: `k${DING.de[art][0]}`, en: `no ${DING.en[art][1].replace(/^an? /, '')}`, ne: `कुनै ${DING.ne[art][2]}` })[sprache()];

// ---------- Neubau (docs/architektur.md)

// Laute und Ausrufe, die die Sprachausgabe buchstabiert oder die nur Füllwörter sind. Sie kommen in keinem
// Satz vor, in keiner Sprache.
export const LAUTE = {
  de: ['Mmh', 'Mhm', 'Hm', 'Hmm', 'Psst', 'Pst', 'Aha', 'Oh', 'Oha', 'Ah', 'Tja', 'Puh', 'Uff', 'Ui', 'Hui',
    'Hoppla', 'Ups', 'Juhu', 'Hurra', 'Na', 'Ach', 'Och', 'Huch', 'Wow', 'Ähm'],
  en: ['Mmm', 'Mm', 'Hmm', 'Hm', 'Uh', 'Um', 'Erm', 'Oh', 'Ah', 'Aha', 'Ooh', 'Whoa', 'Wow', 'Oops', 'Whoops', 'Yay',
    'Hooray', 'Phew', 'Ugh', 'Shh', 'Psst', 'Huh', 'Uh-oh', 'Yippee', 'Gosh'],
  ne: ['ओहो', 'आहा', 'अहो', 'उफ्', 'उफ', 'छि', 'हम्म', 'ओ', 'ए', 'अरे', 'वाउ', 'वाह', 'हुर्रे', 'ऐया', 'आम्मै', 'बाबै', 'लौ'],
};
// Die deutsche Liste unter ihrem alten Namen.
export const VERBOTENE_LAUTE = LAUTE.de;

const LAUT = Object.fromEntries(Object.entries(LAUTE).map(([c, l]) => [c,
  new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])(${l.join('|')})(?![\\p{L}\\p{M}\\p{N}])`, 'giu')]));

// Die verbotenen Laute in einem gesprochenen Satz, in der Schreibweise der Liste.
export function findeLaute(text, code = sprache()) {
  return [...String(text).matchAll(LAUT[code])].map((m) => LAUTE[code].find((l) => l.toLowerCase() === m[1].toLowerCase()));
}

// Die Figuren im Wer-, Wen- und Wem-Fall, dazu das Fürwort. Englisch und Nepali kennen diese Fälle nicht;
// dort stehen dreimal dieselben Wörter, und die Sätze setzen selbst „to“ oder „लाई“ davor oder dahinter.
const NAMEN = {
  de: {
    eule: ['die Eule', 'die Eule', 'der Eule', 'sie'],
    ...Object.fromEntries(Object.entries(TIERE).map(([t, p]) => [t, p.name])),
  },
  en: {
    eule: ['Owl', 'she'], baer: ['Bear', 'he'], dino: ['Dino', 'he'], fuchs: ['Fox', 'he'], hase: ['Rabbit', 'he'],
    katze: ['Cat', 'she'], eichhoernchen: ['Squirrel', 'she'], igel: ['Hedgehog', 'he'], frosch: ['Frog', 'he'],
    maus: ['Mouse', 'she'], smiley: ['Smiley', 'he'], koenigin: ['the Queen', 'she'], koch: ['the Cook', 'he'],
    zauberer: ['the Wizard', 'he'], clown: ['the Clown', 'he'], schlafmuetze: ['Sleepyhead', 'she'],
    sportlerin: ['the Runner', 'she'], pirat: ['the Pirate', 'he'], taucherin: ['the Diver', 'she'],
    astronautin: ['the Astronaut', 'she'],
  },
  ne: {
    eule: ['उल्लु', 'ऊ'], baer: ['भालु', 'ऊ'], dino: ['डाइनो', 'ऊ'], fuchs: ['फ्याउरो', 'ऊ'], hase: ['खरायो', 'ऊ'],
    katze: ['बिरालो', 'ऊ'], eichhoernchen: ['लोखर्के', 'ऊ'], igel: ['दुम्सी', 'ऊ'], frosch: ['भ्यागुतो', 'ऊ'],
    maus: ['मुसो', 'ऊ'], smiley: ['स्माइली', 'ऊ'], koenigin: ['रानी', 'ऊ'], koch: ['भान्से', 'ऊ'],
    zauberer: ['जादुगर', 'ऊ'], clown: ['जोकर', 'ऊ'], schlafmuetze: ['निदाउरे', 'ऊ'],
    sportlerin: ['धाविका', 'ऊ'], pirat: ['समुद्री डाँकु', 'ऊ'], taucherin: ['गोताखोर', 'ऊ'],
    astronautin: ['अन्तरिक्ष यात्री', 'ऊ'],
  },
};
for (const t of Object.values(NAMEN)) mitSpieler(t);
const FALL = { wer: 0, wen: 1, wem: 2, er: 3 };

// In Englisch heißen die Tiere wie Figuren eines Bilderbuchs ohne Artikel („Rabbit“), die Smileys mit
// („the Queen“). Am Satzanfang wird „the“ groß (gross()).
export function figurName(figur, fall = 'wer') {
  const tabelle = NAMEN[sprache()];
  if (!tabelle[figur] || !(fall in FALL)) throw new Error(`Unbekannte Figur oder unbekannter Fall: ${figur}, ${fall}`);
  const n = tabelle[figur];
  if (n.length === 4) return n[FALL[fall]];
  return fall === 'er' ? n[1] : n[0];
}

// Der Name ohne Artikel für die Anrede: „Hase, räumst du die Becher weg?“, „Queen, …“
export const anrede = (figur) => {
  const n = figurName(figur);
  if (sprache() === 'de') return gross(n.split(' ')[1]);
  if (sprache() === 'en') return n.replace(/^the /, '');
  return n;
};

// Alle Namen der Figuren in der Sprache des Spiels, wie sie in einer Anrede stehen.
export const anreden = () => Object.keys(NAMEN[sprache()]).map(anrede);

// Wörter für die Aufzählung und den Anlass.
export const UND = { de: 'und', en: 'and', ne: 'र' };
