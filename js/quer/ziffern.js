// Auf Nepali zeigt die Bühne Ziffern in Devanagari (१ २ ३): auf den Karten, an der Tafel, auf Schildern und in
// den Sätzen zum Lesen. Statt jede Zeichnung einzeln zu ändern, wandelt ein Beobachter jeden Text, der auf die
// Bühne kommt. Er fasst nur Textknoten an, nie Attribute: Maße und Lagen in SVG bleiben Ziffern.
import { sprache, devanagari } from '../sprachen.js';

const ASCII = /[0-9]/;

function wandle(knoten) {
  if (knoten.nodeType === 3) {
    if (ASCII.test(knoten.data)) knoten.data = devanagari(knoten.data);
    return;
  }
  if (knoten.nodeName === 'STYLE' || knoten.nodeName === 'style' || knoten.nodeName === 'SCRIPT') return;
  for (const k of knoten.childNodes ?? []) wandle(k);
}

export function beobachteZiffern(wurzel) {
  const W = wurzel?.ownerDocument?.defaultView;
  if (!W?.MutationObserver) return null;
  const b = new W.MutationObserver((liste) => {
    if (sprache() !== 'ne') return;
    for (const m of liste) {
      if (m.type === 'characterData') wandle(m.target);
      else for (const k of m.addedNodes) wandle(k);
    }
  });
  b.observe(wurzel, { subtree: true, childList: true, characterData: true });
  return b;
}
