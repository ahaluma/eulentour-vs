// Wörter, die Stationen in Sätze einsetzen (Farben, Ordnungszahlen, Ziele, Formen …), in den Sprachen des
// Spiels (js/sprachen.js). Die Stationen rechnen weiter mit ihren deutschen Kennungen; nur das gesprochene
// Wort kommt von hier. Deutsch steht weiter bei den Stationen selbst. Rein: kein DOM, kein Speicher.
import { sprache } from './sprachen.js';

const ORDNUNG = {
  en: ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth',
    'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'],
  ne: ['', 'पहिलो', 'दोस्रो', 'तेस्रो', 'चौथो', 'पाँचौँ', 'छैटौँ', 'सातौँ', 'आठौँ', 'नवौँ', 'दसौँ',
    'एघारौँ', 'बाह्रौँ', 'तेह्रौँ', 'चौधौँ', 'पन्ध्रौँ', 'सोह्रौँ', 'सत्रौँ', 'अठारौँ', 'उन्नाइसौँ', 'बीसौँ'],
};

export const WOERTER = {
  en: {
    farbe: { rot: 'red', blau: 'blue', gelb: 'yellow', 'grün': 'green', gruen: 'green', orange: 'orange', lila: 'purple', rosa: 'pink', weiss: 'white', 'weiß': 'white', schwarz: 'black', braun: 'brown' },
    kopf: { rund: 'round', spitz: 'pointed', eckig: 'square' },
    seite: { links: 'left', rechts: 'right' },
    form: { kugel: { form: 'a ball', Der: 'The ball' }, wuerfel: { form: 'a cube', Der: 'The cube' }, zylinder: { form: 'a cylinder', Der: 'The cylinder' }, quader: { form: 'a block', Der: 'The block' } },
    weit: { 1: ['One square', 'one square'], 2: ['Two squares', 'two squares'] },
    glas: { rote: 'red', blaue: 'blue', gelbe: 'yellow', 'grüne': 'green' },
    stunden: { 'eine Stunde': 'one hour', 'zwei Stunden': 'two hours' },
    frosch: { Pip: 'Pip', Lilo: 'Lilo', Fips: 'Fips', Quaki: 'Quaki', Mo: 'Mo', Kiki: 'Kiki', Bobo: 'Bobo' },
    sorte: { Erdbeere: 'strawberry', Vanille: 'vanilla', Schokolade: 'chocolate' },
    essen: { Kekse: 'cookies', Weintrauben: 'grapes', Erdbeeren: 'strawberries', Kirschen: 'cherries', Heidelbeeren: 'blueberries', Apfelstücke: 'apple slices', Mandarinenstücke: 'mandarin pieces', Suppe: 'soup', Nudeln: 'noodles', Kuchen: 'cake' },
    ein: { einen: 'one', eine: 'one', einer: 'one', eins: 'one' },
    versteck: { 'hinter dem Vorhang': 'behind the curtain', 'in der Kiste': 'in the box', 'hinter dem Zelt': 'behind the tent', 'unter dem Hochbett': 'under the bunk bed' },
    ding: { 'Der Ball': 'The ball', 'Der Teddy': 'The teddy', 'Das Auto': 'The car', 'Der Stern': 'The star', 'Die Krone': 'The crown', 'Das Herz': 'The heart',
      'Die Sonne': 'The sun', 'Der Apfel': 'The apple', 'Der Fisch': 'The fish', 'Die Blume': 'The flower', 'Der Mond': 'The moon', 'Die Ente': 'The duck', 'Das Eis': 'The ice cream' },
    zum: { zuhause: 'home', teich: 'to the pond', spielplatz: 'to the playground' },
    Zum: { zuhause: 'Home', teich: 'The pond', spielplatz: 'The playground' },
  },
  ne: {
    farbe: { rot: 'रातो', blau: 'निलो', gelb: 'पहेँलो', 'grün': 'हरियो', gruen: 'हरियो', orange: 'सुन्तले', lila: 'बैजनी', rosa: 'गुलाबी', weiss: 'सेतो', 'weiß': 'सेतो', schwarz: 'कालो', braun: 'खैरो' },
    kopf: { rund: 'गोलो', spitz: 'चुच्चो', eckig: 'कुने' },
    seite: { links: 'देब्रे', rechts: 'दाहिने' },
    form: { kugel: { form: 'बल', Der: 'बल' }, wuerfel: { form: 'पासा', Der: 'पासा' }, zylinder: { form: 'बेलना', Der: 'बेलना' }, quader: { form: 'इँटा', Der: 'इँटा' } },
    weit: { 1: ['एक घर', 'एक घर'], 2: ['दुई घर', 'दुई घर'] },
    glas: { rote: 'रातो', blaue: 'निलो', gelbe: 'पहेँलो', 'grüne': 'हरियो' },
    stunden: { 'eine Stunde': 'एक घण्टा', 'zwei Stunden': 'दुई घण्टा' },
    frosch: { Pip: 'पिप', Lilo: 'लिलो', Fips: 'फिप्स', Quaki: 'क्वाकी', Mo: 'मो', Kiki: 'किकी', Bobo: 'बोबो' },
    sorte: { Erdbeere: 'स्ट्रबेरी', Vanille: 'भ्यानिला', Schokolade: 'चकलेट' },
    essen: { Kekse: 'बिस्कुट', Weintrauben: 'अङ्गुर', Erdbeeren: 'स्ट्रबेरी', Kirschen: 'चेरी', Heidelbeeren: 'ब्लुबेरी', Apfelstücke: 'स्याउका टुक्रा', Mandarinenstücke: 'सुन्तलाका केस्रा', Suppe: 'सुप', Nudeln: 'चाउचाउ', Kuchen: 'केक' },
    ein: { einen: 'एउटा', eine: 'एउटा', einer: 'एउटा', eins: 'एउटा' },
    versteck: { 'hinter dem Vorhang': 'पर्दापछाडि', 'in der Kiste': 'बाकसभित्र', 'hinter dem Zelt': 'पालपछाडि', 'unter dem Hochbett': 'माथिल्लो खाटमुनि' },
    ding: { 'Der Ball': 'बल', 'Der Teddy': 'टेडी', 'Das Auto': 'गाडी', 'Der Stern': 'तारा', 'Die Krone': 'मुकुट', 'Das Herz': 'मुटु',
      'Die Sonne': 'घाम', 'Der Apfel': 'स्याउ', 'Der Fisch': 'माछा', 'Die Blume': 'फूल', 'Der Mond': 'जून', 'Die Ente': 'हाँस', 'Das Eis': 'आइसक्रिम' },
    zum: { zuhause: 'घरतिर', teich: 'पोखरीतिर', spielplatz: 'खेल मैदानतिर' },
    Zum: { zuhause: 'घर जाने बाटो', teich: 'पोखरी जाने बाटो', spielplatz: 'खेल मैदान जाने बाटो' },
  },
};

// Das Wort einer Gruppe in der Sprache des Spiels. Auf Deutsch (oder wenn es fehlt) das deutsche Wort selbst.
export function wort(gruppe, deutsch) {
  const w = WOERTER[sprache()]?.[gruppe]?.[deutsch];
  if (sprache() !== 'de' && w == null) throw new Error(`Kein Wort für ${gruppe}.${deutsch} in ${sprache()}`);
  return w ?? deutsch;
}

// Gezählte Dinge, die eine Station als Wort einsetzt („zwei Paare“). z ist das Zahlwort der Sprache.
const ANZAHL = {
  en: {
    paar: (n, z) => (n === 0 ? 'no pairs yet' : n === 1 ? 'one pair' : `${z} pairs`),
    stern: (n, z) => (n === 0 ? 'no stars yet' : n === 1 ? 'one star' : `${z} stars`),
  },
  ne: {
    paar: (n, z) => `${z} जोडा`,
    stern: (n, z) => `${z} वटा तारा`,
  },
};

// „n Dinge“ in der Sprache des Spiels; auf Deutsch null, dort bildet die Station es selbst.
export function anzahl(gruppe, n, z) {
  const f = ANZAHL[sprache()]?.[gruppe];
  if (sprache() !== 'de' && !f) throw new Error(`Keine Anzahl für ${gruppe} in ${sprache()}`);
  return f ? f(n, z) : null;
}

// Ordnungszahl („third“, „तेस्रो“); null auf Deutsch, dort bilden die Stationen sie selbst.
export const ordnungswort = (n) => ORDNUNG[sprache()]?.[n] ?? null;

export const istDeutsch = () => sprache() === 'de';
