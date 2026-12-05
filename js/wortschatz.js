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
    zum: { zuhause: 'home', teich: 'to the pond', spielplatz: 'to the playground' },
    Zum: { zuhause: 'Home', teich: 'The pond', spielplatz: 'The playground' },
  },
  ne: {
    farbe: { rot: 'रातो', blau: 'निलो', gelb: 'पहेँलो', 'grün': 'हरियो', gruen: 'हरियो', orange: 'सुन्तले', lila: 'बैजनी', rosa: 'गुलाबी', weiss: 'सेतो', 'weiß': 'सेतो', schwarz: 'कालो', braun: 'खैरो' },
    kopf: { rund: 'गोलो', spitz: 'चुच्चो', eckig: 'कुने' },
    seite: { links: 'देब्रे', rechts: 'दाहिने' },
    form: { kugel: { form: 'बल', Der: 'बल' }, wuerfel: { form: 'पासा', Der: 'पासा' }, zylinder: { form: 'बेलना', Der: 'बेलना' }, quader: { form: 'इँटा', Der: 'इँटा' } },
    weit: { 1: ['एक घर', 'एक घर'], 2: ['दुई घर', 'दुई घर'] },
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

// Ordnungszahl („third“, „तेस्रो“); null auf Deutsch, dort bilden die Stationen sie selbst.
export const ordnungswort = (n) => ORDNUNG[sprache()]?.[n] ?? null;

export const istDeutsch = () => sprache() === 'de';
