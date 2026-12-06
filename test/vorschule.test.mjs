// Schätzen (Z22) und Reihenfolge (G6), js/stationen/vorschule.js: Die Szenen laufen nur, wenn der Spieler den
// Schritt heute hat, jede Perspektive wird gefragt und gewertet, nach dem Schätzen wird nachgezählt, und die
// Stationen enden wie immer. Gespielt wird auf der Attrappe, ohne Bild.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pruefeSatz } from '../js/skript/saetze.js';
import SAETZE from '../js/stationen/vorschule-saetze.js';
import { ungefaehr, ungefaehrViele, schaetzBehauptung, schwarm, durcheinander, SCHAETZ_KARTEN, UM } from '../js/stationen/vorschule.js';
import { schaetzMenge } from '../js/stationen/picknick/teile/verteilen.js';
import { besuch, zufallMit } from './erstklasse-hilfe.mjs';

test('Vorschule: Jeder Satz hält die Regeln', () => {
  for (const [k, liste] of Object.entries(SAETZE)) for (const s of liste) assert.deepEqual(pruefeSatz(s), [], `${k}: ${s}`);
});

test('Schätzen: Zu jeder Menge passt genau eine Karte', () => {
  for (const [ziel, liste] of Object.entries(UM)) for (const n of liste) {
    assert.equal(ungefaehr(n), Number(ziel), `${n}`);
    // Die nächste andere Karte liegt deutlich weiter weg.
    const abstand = Math.abs(n - Number(ziel));
    for (const andere of SCHAETZ_KARTEN.filter((x) => x !== Number(ziel))) assert.ok(Math.abs(n - andere) >= abstand + 2, `${n} ${andere}`);
  }
  for (let saat = 1; saat < 40; saat += 1) {
    const z = zufallMit(saat);
    for (const ziel of SCHAETZ_KARTEN) {
      assert.equal(ungefaehr(ungefaehrViele(ziel, z)), ziel);
      assert.ok(SCHAETZ_KARTEN.includes(schaetzBehauptung(ziel, z)));
    }
    const m = schaetzMenge(z);
    assert.ok([10, 20].includes(ungefaehr(m)) && m >= 8 && m <= 20, `${m}`);
    const reihe = durcheinander(z);
    assert.deepEqual([...reihe].sort(), [0, 1, 2]);
    assert.notDeepEqual(reihe, [0, 1, 2]);
  }
});

test('Schätzen: Der Schwarm hat so viele Plätze wie Dinge, keine zwei am selben Platz, alle in den Buchten', () => {
  const buchten = [{ x: 300, y: 318, rx: 204, ry: 54 }, { x: 840, y: 318, rx: 204, ry: 54 }];
  for (const n of [4, 5, 9, 12, 17, 20]) {
    const o = schwarm(buchten, n, zufallMit(n));
    assert.equal(o.length, n);
    assert.equal(new Set(o.map((p) => `${Math.round(p.x / 20)}:${Math.round(p.y / 10)}`)).size, n, `${n}`);
    for (const p of o) assert.ok(buchten.some((f) => Math.abs(p.x - f.x) <= f.rx && Math.abs(p.y - f.y) <= f.ry), `${n}: ${p.x},${p.y}`);
  }
});

const FAELLE = {
  T1: { 'T1.schaetzen': ['Z22·Er', 'Z22·Vo', 'Z22·Pr'] },
  PK: { 'PK.schaetzen': ['Z22·Er', 'Z22·Pr'] },
  H3: { 'H3.reihenfolge': ['G6·Er', 'G6·Vo', 'G6·Pr'] },
  H1: { 'H1.reihenfolge': ['G6·Er', 'G6·Vo', 'G6·Pr'] },
};

for (const [id, schritte] of Object.entries(FAELLE)) {
  for (const [schritt, fragen] of Object.entries(schritte)) {
    for (const fr of fragen) {
      test(`Vorschule: ${schritt} als ${fr}`, async () => {
        const [f, p] = fr.split('·');
        let gewertet = 0;
        for (let saat = 1; saat <= 10; saat += 1) for (const gast of id === 'H1' ? ['hase', 'baer'] : ['hase', null]) {
          const { r, txt } = await besuch(id, { [schritt]: fr }, { saat, gast });
          assert.equal(r.ende, 'fertig');
          const e = r.ergebnisse.filter((x) => x.key === f);
          for (const x of e) assert.equal(x.perspektive, p);
          gewertet += e.length;
          // Nach dem Schätzen zählt die Eule nach; nach der Reihenfolge zeigt sie alle drei Schritte.
          if (f === 'Z22') assert.ok(txt.some((t) => /^Es sind (genau )?\p{L}+\./u.test(t)), txt.join(' | '));
          if (f === 'G6') assert.ok(txt.some((t) => /^Zum Schluss/u.test(t)), txt.join(' | '));
        }
        assert.ok(gewertet >= 3, `${id} ${fr}: nur ${gewertet} gewertet`);
      });
    }
  }
}

test('Vorschule: Ohne den Schritt läuft keine der Szenen', async () => {
  for (const id of ['T1', 'H3', 'H1', 'PK']) {
    const { txt } = await besuch(id, {}, { saat: 3, gast: 'baer' });
    assert.ok(!txt.some((s) => /ungefähr|Zum Schluss|der Reihe nach/.test(s)), `${id}: ${txt.join(' | ')}`);
  }
});

test('Schätzen im Picknick: ungefähr zehn oder zwanzig liegen auf dem Tablett, und die erste Frage entfällt', async () => {
  for (let saat = 1; saat <= 6; saat += 1) {
    const { lage, txt } = await besuch('PK', { 'PK.schaetzen': 'Z22·Er' }, { saat });
    assert.ok([10, 20].includes(ungefaehr(lage.pk.menge)));
    assert.ok(!txt.some((s) => /Wie viele (\p{L}+ )?(sind das|liegen auf dem Tablett)\?$/u.test(s)), txt.join(' | '));
  }
});
