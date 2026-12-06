// Die Sätze der Szenen zum Schätzen (Z22) und zur Reihenfolge (G6), js/stationen/vorschule.js.
// Teich, Picknick und Zuhause nehmen sie in ihre Sätze auf. Platzhalter: {Z} eine Zahl als Wort, groß am
// Satzanfang; {a}, {b} klein.
import { gruppiere, uebersetze } from '../skript/saetze.js';
import EN from './vorschule-saetze.en.js';
import NE from './vorschule-saetze.ne.js';

// Unter 4 Jahren: kürzer. Bitten fehlen hier mit Absicht, sie sind überall gleich.
const KLEIN = {
  'vs.nochmal': ['Gleich kommen noch so viele.'],
  'vs.sind': ['Es sind {a}. Ungefähr {b}.'],
  'vs.teich.vor': ['{Schau|Schaut}, viele Enten kommen.', 'Da landen viele Enten.'],
  'vs.h3.vor': ['Backen geht der Reihe nach.'],
  'vs.h3.2': ['Dann rühren wir in der Schüssel.'],
  'vs.h3.3': ['Dann backt der Kuchen im Ofen.'],
  'vs.h3.richtig': ['Erst rühren, dann backen.'],
  'vs.h3.falsch': ['Erst backen, dann rühren.'],
  'vs.h1.vor': ['Essen geht der Reihe nach.'],
  'vs.h1.richtig': ['Erst Tisch decken, dann essen.'],
  'vs.h1.falsch': ['Erst essen, dann Tisch decken.'],
  'vs.pk.vor': ['Erst schätzen, dann zählen.'],
};

export default uebersetze(gruppiere({
  'vs.zahl': ['{Z}.'],
  'vs.stimmt': ['{du}Stimmt das?'],
  // Z22: ungefähr schätzen, dann nachzählen
  'vs.wieviel': ['{du}Wie viele sind das ungefähr: fünf, zehn oder zwanzig?', '{du}Ohne zu zählen: Sind das ungefähr fünf, zehn oder zwanzig?'],
  'vs.dann': ['{du}Wie viele sind es dann ungefähr?', '{du}Ungefähr wie viele sind es dann?'],
  'vs.ungefaehr': ['Ungefähr {a}.'],
  'vs.nochmal': ['Gleich kommen noch einmal so viele.'],
  'vs.meint': ['Das sind ungefähr {a}.'],
  'vs.zaehlen': ['Wir zählen nach.'],
  'vs.sind': ['Es sind {a}. Das sind ungefähr {b}.'],
  'vs.genau': ['Es sind genau {a}.'],
  'vs.teich.vor': ['{Schau|Schaut}, dort landen viele Enten.', 'Eine ganze Schar Enten kommt geflogen.'],
  'vs.teich.nach': ['Jetzt fliegen sie weiter.'],
  'vs.pk.vor': ['Bevor wir zählen, schätzen wir.'],
  // G6: was zuerst, was dann
  'vs.zuerst': ['{du}Was machen wir zuerst?', '{du}Was kommt zuerst?'],
  'vs.naechstes': ['{du}Was kommt als Nächstes?', '{du}Was machen wir als Nächstes?'],
  'vs.h3.vor': ['Beim Backen kommt alles der Reihe nach.'],
  'vs.h3.1': ['Zuerst holen wir die Eier.'],
  'vs.h3.2': ['Dann rühren wir den Teig in der Schüssel.'],
  'vs.h3.3': ['Zum Schluss backt der Kuchen im Ofen.'],
  'vs.h3.erster': ['Die Eier holen wir zuerst.'],
  'vs.h3.richtig': ['Zuerst rühren wir den Teig, dann backen wir den Kuchen.'],
  'vs.h3.falsch': ['Zuerst backen wir den Kuchen, dann rühren wir den Teig.'],
  'vs.h1.vor': ['Beim Essen kommt alles der Reihe nach.'],
  'vs.h1.1': ['Zuerst waschen wir die Hände.'],
  'vs.h1.2': ['Dann decken wir den Tisch.'],
  'vs.h1.3': ['Zum Schluss essen wir.'],
  'vs.h1.erster': ['Die Hände waschen wir zuerst.'],
  'vs.h1.richtig': ['Zuerst decken wir den Tisch, dann essen wir.'],
  'vs.h1.falsch': ['Zuerst essen wir, dann decken wir den Tisch.'],
}, { klein: KLEIN }), { en: EN, ne: NE });
