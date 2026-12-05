// Wird mit node --import vor jeder Testdatei geladen (werkzeuge/sprachprobe.mjs): Alle Tests laufen in der
// Sprache aus SPRACHPROBE. Am Ende schreibt jede Testdatei auf, welche deutschen Sätze ohne Übersetzung
// blieben und welche gesprochenen Sätze noch deutsch klingen.
import { appendFileSync } from 'node:fs';
import { setzeSprache } from '../../js/sprachen.js';
import { FEHLT } from '../../js/skript/saetze.js';

const code = process.env.SPRACHPROBE, datei = process.env.SPRACHPROBE_DATEI;
setzeSprache(code);
const gehoert = new Set();
globalThis.SPRACHPROBE = (satz) => gehoert.add(String(satz));
process.on('exit', () => {
  const fehlt = [...FEHLT[code].keys()].map((l) => l[0]);
  appendFileSync(datei, JSON.stringify({ test: process.argv[1], fehlt, gehoert: [...gehoert] }) + '\n');
});
