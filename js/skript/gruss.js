// Begrüßen und Verabschieden: Jede Figur hat ihren eigenen Gruß aus einer anderen Gegend (Moin, Servus,
// Grüezi …). Die Sätze stehen in js/skript/saetze.js unter gruss.<tier> und tschuess.<tier>. Wer sich
// trifft oder trennt, grüßt von selbst, auch die Figur des Spielers. Diese Datei fasst kein DOM an.
//
// Die Tiere wechseln ihre Grüße (js/grussmuster.js, docs/spielwelt.md): Sie leihen sich die Wörter
// anderer Tiere nach ihrem eigenen Muster. Dafür braucht grussVon den Lernstand, den merkeGruesse setzt.
// Ohne Lernstand grüßt jede Figur mit ihrem eigenen Wort. Die Eule grüßt immer gleich.
import { tier } from '../besetzung.js';
import { verteileGruesse, sprich } from '../grussmuster.js';

let stand = null;

// Gilt für alle Grüße, bis es neu gesetzt wird. Verteilt die Muster, wenn es noch keine gibt.
export function merkeGruesse(s, zufall) {
  stand = s ?? null;
  if (stand) verteileGruesse(stand, zufall);
}

// Der Schlüssel für den Gruß einer Figur. art: 'gruss' oder 'tschuess'. Jeder Aufruf ist ein Gruß: Danach
// kommt das nächste Wort des Musters.
export const grussVon = (figur, art = 'gruss') => `${art}.${stand?.gruesse ? sprich(stand.gruesse, tier(figur), art) : tier(figur)}`;

// Wer winkt und dabei grüßt, fängt mit beidem zugleich an: Erst zu winken und dann zu sprechen hielt jeden
// Gruß gut eine Sekunde auf. Der Wink wird zuerst aufgerufen, damit man ihn sieht, bevor jemand spricht.
// sag: () => Promise, der Satz (oder mehrere nacheinander).
export const winktUnd = (b, wer, sag) => Promise.all([b.geste(wer, 'winken'), sag()]);

// Mehrere grüßen nacheinander, jeder mit seinem Wort. sag: (Figur, Schlüssel) => Promise.
export async function gruessen(sag, wer, art = 'gruss') {
  for (const w of wer.filter(Boolean)) await sag(w, grussVon(w, art));
}
