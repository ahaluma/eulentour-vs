// Die geschriebenen Texte, die Kinder sehen (Startseite, „Bis morgen“, Knöpfe im Spiel), in den Sprachen des
// Spiels (js/sprachen.js). Es gilt die Sprache, die gerade gesetzt ist: im Spiel die des Kindes, auf der
// Startseite die des Geräts (daten.einstellungen.sprache). Der Elternbereich ist noch deutsch (docs/sprache.md,
// Abschnitt „Mehrere Sprachen“). Rein: kein DOM, kein Speicher.
import { sprache } from './sprachen.js';

const TEXTE = {
  de: {
    werSpielt: 'Wer spielt?',
    keinKind: 'Noch kein Kind angelegt. Eltern legen es unter „Eltern“ an.',
    eltern: 'Eltern',
    ton: 'Ton an oder aus',
    vollbild: 'Vollbild',
    zurStartseite: 'Zur Startseite',
    elternBlick: 'Eltern-Blick',
    vollbildGesperrt: 'Vollbild ist hier gesperrt. Öffne das Spiel in einem eigenen Browser-Tab, dann geht es.',
    bisMorgen: 'Bis morgen',
    euleSchlaeft: 'Die Eule schläft jetzt. Morgen geht der Ausflug weiter.',
    nochmalEltern: 'Für Eltern: heute noch einmal spielen',
    rundeZuEnde: 'Runde zu Ende',
    weiterspielen: 'Du kannst gleich weiterspielen, so lange du willst.',
    nochEineRunde: 'Noch eine Runde',
    zurueckZumStart: 'Zurück zum Start',
    ja: 'Ja',
    nein: 'Nein',
    weiter: 'Weiter',
    szene: 'Die Szene',
  },
  en: {
    werSpielt: 'Who is playing?',
    keinKind: 'No child added yet. Parents add one under “Parents”.',
    eltern: 'Parents',
    ton: 'Sound on or off',
    vollbild: 'Full screen',
    zurStartseite: 'To the start page',
    elternBlick: 'Parents’ view',
    vollbildGesperrt: 'Full screen is blocked here. Open the game in its own browser tab, then it works.',
    bisMorgen: 'See you tomorrow',
    euleSchlaeft: 'The owl is asleep now. The trip goes on tomorrow.',
    nochmalEltern: 'For parents: play again today',
    rundeZuEnde: 'Round over',
    weiterspielen: 'You can keep playing as long as you like.',
    nochEineRunde: 'One more round',
    zurueckZumStart: 'Back to the start',
    ja: 'Yes',
    nein: 'No',
    weiter: 'Next',
    szene: 'The scene',
  },
  ne: {
    werSpielt: 'को खेल्दैछ?',
    keinKind: 'अहिलेसम्म कुनै बच्चा थपिएको छैन। अभिभावकले “अभिभावक” मा गएर थप्नुहुन्छ।',
    eltern: 'अभिभावक',
    ton: 'आवाज खोल्ने वा बन्द गर्ने',
    vollbild: 'पूरा पर्दा',
    zurStartseite: 'सुरुको पानामा',
    elternBlick: 'अभिभावकको दृश्य',
    vollbildGesperrt: 'यहाँ पूरा पर्दा बन्द छ। खेललाई छुट्टै ब्राउजर ट्याबमा खोल्नुहोस्।',
    bisMorgen: 'भोलि भेटौँला',
    euleSchlaeft: 'उल्लु अब सुतिन्। भोलि यात्रा फेरि सुरु हुन्छ।',
    nochmalEltern: 'अभिभावकका लागि: आज फेरि खेल्ने',
    rundeZuEnde: 'पालो सकियो',
    weiterspielen: 'तिमी जति मन लाग्छ उति खेल्न सक्छौ।',
    nochEineRunde: 'अर्को पालो',
    zurueckZumStart: 'सुरुमा फर्कने',
    ja: 'हो',
    nein: 'होइन',
    weiter: 'अगाडि',
    szene: 'दृश्य',
  },
};

// Der Text zu einem Schlüssel in der Sprache, die gerade gilt.
export function text(schluessel) {
  const t = TEXTE[sprache()]?.[schluessel] ?? TEXTE.de[schluessel];
  if (t == null) throw new Error(`Kein Text für ${schluessel}`);
  return t;
}

export const OBERFLAECHE = TEXTE;
