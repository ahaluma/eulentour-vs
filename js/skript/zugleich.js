// Mehrere tun etwas zur selben Zeit: gehen, essen, wegräumen. Jeder beginnt einen Augenblick nach dem
// vorigen, damit es nicht wie ein Uhrwerk aussieht. Gesprochen wird darin nie, denn Sätze überlagern sich nicht.
export const VERSATZ_MS = 160;

export function zugleich(b, liste, tu, versatz = VERSATZ_MS) {
  return Promise.all([...liste].map(async (x, i) => {
    if (i && versatz) await b.pause(i * versatz);
    return tu(x, i);
  }));
}

// Alle drehen den Kopf zum Ziel (ohne Ziel: wieder geradeaus). Nacheinander dauerte das bei fünf Figuren
// anderthalb Sekunden, in denen das Kind nur wartet. Der kleine Versatz lässt es trotzdem lebendig aussehen.
export const BLICK_VERSATZ_MS = 60;
export const alleBlicken = (b, wer, ziel = null) => zugleich(b, wer, (w) => b.schaue(w, ziel), BLICK_VERSATZ_MS);
