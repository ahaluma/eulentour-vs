// Die Sprachen des Spiels (docs/sprache.md, Abschnitt „Mehrere Sprachen“). Deutsch ist die Sprache, in der
// das Spiel geschrieben ist; Englisch und Nepali sind Übersetzungen mit denselben Schlüsseln.
//
// Welche Sprache gerade gilt, ist wie die Besetzung (js/besetzung.js) ein Wert, der gilt, bis er neu gesetzt
// wird: Der Rahmen setzt ihn, wenn ein Kind zu spielen beginnt, und für die Eltern-Seiten. So brauchen die
// vielen kleinen Helfer (zahl, figurName, …) keinen weiteren Wert, und der Rechenkern bleibt unberührt.
// Rein: kein DOM, kein Speicher.

// fertig: Die Sprache steht in der Sprachwahl. Eine Sprache kommt erst in die Wahl, wenn alles übersetzt ist,
// damit ein Kind nie mitten im Spiel eine andere Sprache hört.
// bcp: Sprachkennung für die Sprachausgabe und das lang-Attribut der Seite.
// ersatz: Stimmen, die die Sprache lesen können, wenn das Gerät keine eigene hat (Nepali: Hindi, gleiche Schrift).
export const SPRACHEN = {
  de: { name: 'Deutsch', bcp: 'de-DE', fertig: true, ersatz: [] },
  en: { name: 'English', bcp: 'en-GB', fertig: true, ersatz: [] },
  ne: { name: 'नेपाली', bcp: 'ne-NP', fertig: true, ersatz: ['hi'] },
};
export const CODES = Object.keys(SPRACHEN);
export const UEBERSETZT = CODES.filter((c) => c !== 'de');
export const WAEHLBAR = CODES.filter((c) => SPRACHEN[c].fertig);

const zustand = { sprache: 'de' };

export function setzeSprache(code = 'de') {
  if (!SPRACHEN[code]) throw new Error(`Diese Sprache gibt es nicht: ${code}`);
  zustand.sprache = code;
}

export const sprache = () => zustand.sprache;

// Führt fn in einer Sprache aus und stellt danach die vorige wieder her (Tests, Werkzeuge).
export function inSprache(code, fn) {
  const vorher = zustand.sprache;
  setzeSprache(code);
  let r;
  try {
    r = fn();
  } catch (e) {
    zustand.sprache = vorher;
    throw e;
  }
  if (r && typeof r.then === 'function') return r.finally(() => { zustand.sprache = vorher; });
  zustand.sprache = vorher;
  return r;
}

// Die Sprache eines Kindes steht im Profil (profil.spielsprache). Ohne Angabe Deutsch, wie bisher.
// profil.sprache ist etwas anderes: die Sprachgruppe nach dem Alter (js/sprachgruppe.js).
export const spracheVon = (stand) => (SPRACHEN[stand?.profil?.spielsprache] ? stand.profil.spielsprache : 'de');

// Die Sprache für ein neues Kind und die Eltern-Seiten aus der Sprache des Browsers, sonst Deutsch.
export function spracheAusBrowser(sprachen = []) {
  for (const s of sprachen) {
    const code = String(s ?? '').toLowerCase().split(/[-_]/)[0];
    if (WAEHLBAR.includes(code)) return code;
  }
  return 'de';
}

// Ziffern zum Lesen: auf Nepali in Devanagari (१ २ ३), sonst wie geschrieben.
const DEVANAGARI = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
export const devanagari = (text) => String(text).replace(/[0-9]/g, (d) => DEVANAGARI[d]);
export const ziffern = (text, code = zustand.sprache) => (code === 'ne' ? devanagari(text) : String(text));
