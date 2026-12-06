// Zwei Szenen für das Denken vor dem Rechnen (docs/stationen.md): ungefähr schätzen (Z22) und was zuerst,
// was dann kommt (G6). Wie die Szenen der ersten Klasse (js/stationen/erstklasse.js) spielt eine Station sie
// nur, wenn die Auswahl der Welt dem Spieler den Schritt heute gibt. Sonst läuft die Station wie immer.
// Erst vermuten, dann prüfen: Nach jeder Schätzung zählt die Eule nach, nach jeder Reihenfolge zeigt sie
// die Schritte der Reihe nach. k ist der Besuch aus js/skript/ablauf.js. Diese Datei fasst kein DOM an.
import { Z, sagt, nickt, alleSchauen, schautAuf, frage, gastOder } from './teich/szene.js';
import { rolle, wertung } from './erstklasse.js';

const zw = (n) => Z(n).toLowerCase();

// ---------- Z22: ungefähr schätzen. Die Karten sind immer fünf, zehn und zwanzig.

export const SCHAETZ_KARTEN = [5, 10, 20];
// So viele Dinge liegen da, wenn es ungefähr fünf, zehn oder zwanzig sind: nah genug, dass nur eine Karte passt.
export const UM = { 5: [4, 5, 6], 10: [9, 10, 11, 12], 20: [17, 18, 19, 20] };
// Die Karte, die zu einer Anzahl passt. Rein.
export const ungefaehr = (n) => SCHAETZ_KARTEN.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
const ausListe = (liste, zufall) => liste[Math.floor(zufall() * liste.length)];
// Eine Anzahl, die ungefähr ziel ist. Rein bis auf den Zufall.
export const ungefaehrViele = (ziel, zufall) => ausListe(UM[ziel], zufall);
// Was jemand behauptet: in der Hälfte der Fälle die passende Karte, sonst eine andere. Rein bis auf den Zufall.
export const schaetzBehauptung = (ziel, zufall) => (zufall() < 0.5 ? ziel : ausListe(SCHAETZ_KARTEN.filter((x) => x !== ziel), zufall));

// Plätze für n Dinge in einer Fläche { x, y, rx, ry } oder verteilt auf mehrere (die Buchten am Teich):
// locker in Reihen, leicht versetzt, keine zwei auf demselben Platz. Rein bis auf den Zufall.
export function schwarm(flaeche, n, zufall) {
  if (Array.isArray(flaeche)) {
    const je = Math.ceil(n / flaeche.length), orte = flaeche.map((f, i) => schwarm(f, Math.max(0, Math.min(je, n - i * je)), zufall));
    // Abwechselnd aus den Flächen, damit die ersten Plätze nicht alle in derselben liegen.
    const aus = [];
    for (let j = 0; j < je; j += 1) for (const o of orte) if (o[j]) aus.push(o[j]);
    return aus;
  }
  if (!n) return [];
  const reihen = n <= 6 ? 2 : 3, spalten = Math.ceil(n / reihen);
  const dx = (2 * flaeche.rx) / spalten, dy = (2 * flaeche.ry) / reihen;
  const orte = [];
  for (let i = 0; i < n; i += 1) {
    const r = i % reihen, s = Math.floor(i / reihen);
    orte.push({
      x: flaeche.x - flaeche.rx + dx * (s + 0.5) + (r % 2 ? dx / 4 : -dx / 4) + (zufall() - 0.5) * dx * 0.3,
      y: flaeche.y - flaeche.ry + dy * (r + 0.5) + (zufall() - 0.5) * dy * 0.3,
    });
  }
  return orte;
}

// Die Schätz-Szene mit Dingen, die kommen, gezählt werden und wieder gehen (Enten, die landen).
//   s: { z22: Schritt, art, s: Größe, flaeche, kommt(i), geht(i), vor: Satz, nach: Satz }
export async function schaetzen(k, s) {
  const p = rolle(k, s.z22);
  if (!p) return false;
  await sagt(k, 'eule', s.vor);
  await SCHAETZ[p](k, s);
  await schautAuf(k);
  return true;
}

async function kommen(k, s, orte, ab = 0) {
  const dinge = [];
  for (const [i, o] of orte.entries()) dinge.push(await k.b.hole(s.art, s.kommt(ab + i), { s: s.s }));
  await Promise.all(dinge.map((d, i) => k.b.schiebe(d, orte[i], { ms: 900 + 50 * i, bogen: 120 })));
  return dinge;
}

// Die Eule zählt nach und sagt, ob es ungefähr die Karte war.
async function zaehleNach(k, dinge) {
  await sagt(k, 'eule', 'vs.zaehlen');
  for (const [i, d] of dinge.entries()) { await k.b.zeigeTipp(d, 260); await sagt(k, 'eule', 'vs.zahl', { Z: Z(i + 1) }); }
  const n = dinge.length, u = ungefaehr(n);
  await sagt(k, 'eule', n === u ? 'vs.genau' : 'vs.sind', { a: zw(n), b: zw(u) });
}

const karten = (ziel) => ({ art: 'karten', karten: SCHAETZ_KARTEN, richtig: ziel, sagt: (x) => ['vs.ungefaehr', { a: zw(x) }] });

const SCHAETZ = {
  // Eine Schar landet. Wie viele sind das ungefähr?
  async Er(k, s) {
    const ziel = ausListe(SCHAETZ_KARTEN, k.zufall), n = ungefaehrViele(ziel, k.zufall);
    const dinge = await kommen(k, s, schwarm(s.flaeche, n, k.zufall));
    await alleSchauen(k, dinge[0]);
    await frage(k, { fragt: 'eule', satz: 'vs.wieviel', antwort: karten(ziel), zaehlt: wertung(k, s.z22, 'Er', n), passt: () => nickt(k), zeige: () => null });
    await zaehleNach(k, dinge);
    await weg(k, s, dinge);
  },
  // Ungefähr fünf oder zehn sind da, gleich kommen noch einmal so viele. Wie viele sind es dann ungefähr?
  async Vo(k, s) {
    const erst = ausListe([5, 10], k.zufall), n = erst === 5 ? ausListe([4, 5, 6], k.zufall) : ausListe([9, 10], k.zufall);
    const orte = schwarm(s.flaeche, 2 * n, k.zufall);
    const dinge = await kommen(k, s, orte.slice(0, n));
    await alleSchauen(k, dinge[0]);
    await sagt(k, 'eule', 'vs.nochmal');
    await frage(k, { fragt: 'eule', satz: 'vs.dann', antwort: karten(ungefaehr(2 * n)), zaehlt: wertung(k, s.z22, 'Vo', 2 * n), passt: () => nickt(k), zeige: () => null });
    dinge.push(...(await kommen(k, s, orte.slice(n), n)));
    await zaehleNach(k, dinge);
    await weg(k, s, dinge);
  },
  // Jemand schätzt. Stimmt das ungefähr?
  async Pr(k, s) {
    const ziel = ausListe(SCHAETZ_KARTEN, k.zufall), n = ungefaehrViele(ziel, k.zufall), m = schaetzBehauptung(ziel, k.zufall);
    const dinge = await kommen(k, s, schwarm(s.flaeche, n, k.zufall));
    await alleSchauen(k, dinge[0]);
    await sagt(k, gastOder(k), 'vs.meint', { a: zw(m) });
    await frage(k, { fragt: 'eule', satz: 'vs.stimmt', antwort: { art: 'daumen', richtig: m === ziel }, zaehlt: wertung(k, s.z22, 'Pr', n), passt: () => null, zeige: () => null });
    await zaehleNach(k, dinge);
    await weg(k, s, dinge);
  },
};

async function weg(k, s, dinge) {
  if (s.nach) await sagt(k, 'eule', s.nach);
  await Promise.all(dinge.map((d, i) => k.b.packe(d, s.geht(i), { ms: 900 + 30 * i })));
}

// ---------- G6: was zuerst, was dann. Drei Schritte eines Ablaufs, gezeigt an dem, was ohnehin da ist.

// Die Reihenfolge, in der die drei Ziele zum Antippen liegen: nie die richtige. Rein bis auf den Zufall.
export function durcheinander(zufall) {
  const alle = [[1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0], [0, 2, 1]];
  return ausListe(alle, zufall);
}

// r: { g6: Schritt, schritte: [{ ort, satz }] in der richtigen Reihenfolge, saetze: { vor, richtig, falsch, erster } }
//   ort ist ein Ding oder ein Ort der Kulisse; satz sagt den Schritt („Zuerst holen wir die Eier.“).
export async function reihenfolge(k, r) {
  const p = rolle(k, r.g6);
  if (!p) return false;
  await sagt(k, 'eule', r.saetze.vor);
  await REIHE[p](k, r);
  await zeigeReihe(k, r);
  await schautAuf(k);
  return true;
}

// Die Eule zeigt die Schritte der Reihe nach.
async function zeigeReihe(k, r) {
  for (const s of r.schritte) {
    await k.b.zeigeTipp(s.ort, 500);
    await sagt(k, 'eule', s.satz);
  }
}

const tippen = (r, zufall, richtig) => ({
  art: 'tippen', ziele: durcheinander(zufall).map((i) => ({ ort: r.schritte[i].ort, wert: i })), richtig, sagt: false,
});

const REIHE = {
  async Er(k, r) {
    await alleSchauen(k, r.schritte[1].ort);
    await frage(k, { fragt: 'eule', satz: 'vs.zuerst', antwort: tippen(r, k.zufall, 0), zaehlt: wertung(k, r.g6, 'Er', 3), passt: () => nickt(k), zeige: () => null });
  },
  async Vo(k, r) {
    await alleSchauen(k, r.schritte[0].ort);
    await sagt(k, 'eule', r.saetze.erster);
    await frage(k, { fragt: 'eule', satz: 'vs.naechstes', antwort: tippen(r, k.zufall, 1), zaehlt: wertung(k, r.g6, 'Vo', 3), passt: () => nickt(k), zeige: () => null });
  },
  async Pr(k, r) {
    const stimmt = k.zufall() < 0.5;
    await sagt(k, gastOder(k), stimmt ? r.saetze.richtig : r.saetze.falsch);
    await frage(k, { fragt: 'eule', satz: 'vs.stimmt', antwort: { art: 'daumen', richtig: stimmt }, zaehlt: wertung(k, r.g6, 'Pr', 3), passt: () => null, zeige: () => null });
  },
};
