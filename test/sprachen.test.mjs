// Mehrere Sprachen (docs/sprache.md, Abschnitt „Mehrere Sprachen“): Englisch und Nepali neben Deutsch.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { inhalt } from '../inhalt/index.js';
import * as L from '../js/lernstand.js';
import { nachAlter } from '../js/einstufung.js';
import { SPRACHEN, WAEHLBAR, UEBERSETZT, inSprache, sprache, spracheVon, spracheAusBrowser, devanagari } from '../js/sprachen.js';
import { ALLGEMEIN, pruefeSatz, pruefeUebersetzung, fuelle, uebersetzung, FEHLT } from '../js/skript/saetze.js';
import { zahl, figurName, anrede, menge } from '../js/sprache.js';
import { wort, ordnungswort, anzahl, WOERTER } from '../js/wortschatz.js';
import { waehleGeraetestimme, waehleSpielerstimme } from '../js/stimmen.js';
import { text, OBERFLAECHE } from '../js/oberflaeche.js';
import { spieleTagQuer } from '../js/quer/tageslauf.js';
import { attrappeQuer } from './hilfen.mjs';
import { sauberName } from '../js/quer/startseite.js';

// Die alten Vorhaben P1 und P2a bis P2d (nur mit ?quer=P1 … einzeln spielbar, docs/architektur.md) und die
// Kekssätze, die nur sie brauchen, sind nicht übersetzt. Alles andere ist es.
const ALT = /^(P1\.|P2[a-d]\.|kekse\.(duHat|duKeinen|ichHat|ichKeinen|gastHat|gastKeinen)$)/;

async function tabellen() {
  const dateien = [
    ...readdirSync('js/stationen', { recursive: true }).filter((f) => /(^|\/)(erstklasse-)?saetze\.js$/.test(f)).map((f) => `../js/stationen/${f}`),
    '../js/skript/raetsel-saetze.js',
  ];
  const t = await Promise.all(dateien.map(async (d) => [d, (await import(d)).default]));
  return [['ALLGEMEIN', ALLGEMEIN], ...t];
}

test('Jede Tabelle ist in jeder Sprache ganz übersetzt und hält die Regeln', async () => {
  for (const [d, tabelle] of await tabellen()) {
    for (const code of UEBERSETZT) {
      const maengel = pruefeUebersetzung(tabelle, code).filter((m) => !ALT.test(m.schluessel)).map((m) => `${m.schluessel}: ${m.satz} (${m.maengel.join(', ')})`);
      assert.deepEqual(maengel, [], `${d} ${code}`);
    }
  }
});

test('Die Sprachwahl: nur fertige Sprachen, Deutsch ohne Angabe, aus dem Browser', () => {
  assert.deepEqual(WAEHLBAR, ['de', 'en', 'ne']);
  assert.equal(spracheVon({ profil: {} }), 'de');
  assert.equal(spracheVon({ profil: { spielsprache: 'ne' } }), 'ne');
  assert.equal(spracheVon({ profil: { spielsprache: 'xx' } }), 'de');
  assert.equal(spracheAusBrowser(['fr-FR', 'en-US', 'de']), 'en');
  assert.equal(spracheAusBrowser(['ne-NP']), 'ne');
  assert.equal(spracheAusBrowser(['fr']), 'de');
  assert.equal(SPRACHEN.ne.bcp, 'ne-NP');
  // inSprache stellt die vorige Sprache wieder her, auch nach einem Fehler.
  assert.equal(inSprache('en', () => sprache()), 'en');
  assert.equal(sprache(), 'de');
  assert.throws(() => inSprache('ne', () => { throw new Error('x'); }));
  assert.equal(sprache(), 'de');
});

test('Zahlwörter und Ziffern: Englisch in Wörtern, Nepali in Wörtern und darüber in Devanagari', () => {
  inSprache('en', () => {
    assert.deepEqual([0, 1, 7, 12, 20].map(zahl), ['zero', 'one', 'seven', 'twelve', 'twenty']);
    assert.equal(menge(3, 'keks'), 'three cookies');
    assert.equal(ordnungswort(3), 'third');
  });
  inSprache('ne', () => {
    assert.deepEqual([1, 2, 3, 10].map(zahl), ['एक', 'दुई', 'तीन', 'दस']);
    assert.equal(zahl(35), '३५');
    assert.equal(ordnungswort(5), 'पाँचौँ');
  });
  assert.equal(devanagari('12 + 7 = 19'), '१२ + ७ = १९');
});

test('Sätze füllen: Anrede, große Satzanfänge im Englischen, Namen der Figuren', () => {
  inSprache('en', () => {
    assert.equal(fuelle('{du}Where is the duck?', { du: 'Mia' }), 'Mia, where is the duck?');
    assert.equal(fuelle('{du}I will help.', { du: 'Mia' }), 'Mia, I will help.');
    assert.equal(fuelle('{er} usually says hello.', { er: figurName('koenigin') }), 'The Queen usually says hello.');
    assert.equal(fuelle('It is {A} o’clock.', { A: 'Five' }), 'It is five o’clock.');
    assert.equal(fuelle('{Sorte}, coming up.', { Sorte: 'vanilla' }), 'Vanilla, coming up.');
    assert.equal(anrede('koenigin'), 'Queen');
  });
  inSprache('ne', () => {
    assert.equal(fuelle('{du}कहाँ छ हाँस?', { du: 'Mia' }), 'Mia, कहाँ छ हाँस?');
    assert.equal(figurName('eule'), 'उल्लु');
  });
});

test('Wörter, die Stationen einsetzen, gibt es in jeder Sprache für jedes deutsche Wort', () => {
  const [en, ne] = [WOERTER.en, WOERTER.ne];
  assert.deepEqual(Object.keys(en).sort(), Object.keys(ne).sort());
  for (const g of Object.keys(en)) assert.deepEqual(Object.keys(en[g]).sort(), Object.keys(ne[g]).sort(), g);
  assert.equal(wort('farbe', 'rot'), 'rot');
  assert.equal(inSprache('en', () => wort('farbe', 'rot')), 'red');
  assert.throws(() => inSprache('ne', () => wort('farbe', 'kariert')));
  assert.equal(anzahl('paar', 2, 'zwei'), null);
  assert.equal(inSprache('en', () => anzahl('paar', 2, 'two')), 'two pairs');
});

test('Stimmen: je Sprache, Englisch nach der Region des Browsers, Nepali zur Not mit einer Hindi-Stimme', () => {
  const s = (name, lang, localService = true) => ({ name, lang, localService, voiceURI: name });
  const stimmen = [s('Anna', 'de-DE'), s('Daniel', 'en-GB'), s('Samantha', 'en-US'), s('Lekha', 'hi-IN')];
  assert.equal(waehleGeraetestimme(stimmen, 'de').name, 'Anna');
  assert.equal(waehleGeraetestimme(stimmen, 'en', ['en-US']).name, 'Samantha');
  assert.equal(waehleGeraetestimme(stimmen, 'en', ['en-GB']).name, 'Daniel');
  assert.equal(waehleGeraetestimme(stimmen, 'ne').name, 'Lekha');
  assert.equal(waehleGeraetestimme([...stimmen, s('Hemkala', 'ne-NP')], 'ne').name, 'Hemkala');
  assert.equal(waehleSpielerstimme([...stimmen, s('Sagar', 'ne-NP')], 'junge', 'ne')?.name, 'Sagar');
});

test('Texte für Kinder gibt es in jeder Sprache', () => {
  for (const code of UEBERSETZT) assert.deepEqual(Object.keys(OBERFLAECHE[code]).sort(), Object.keys(OBERFLAECHE.de).sort(), code);
  assert.equal(text('werSpielt'), 'Wer spielt?');
  assert.equal(inSprache('ne', () => text('ja')), 'हो');
});

// Ein Kind antwortet nach Zufall und geht am Wegweiser, wohin es will.
const zufallMit = (saat) => { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
function kind(saat) {
  const z = zufallMit(saat + 5);
  return (m, a) => {
    if (m === 'tippe') { const w = a[0][Math.floor(z() * a[0].length)]; return w && typeof w === 'object' && 'wert' in w ? w.wert : w; }
    if (m === 'karten') return a[0][Math.floor(z() * a[0].length)];
    if (m === 'daumen') return z() < 0.5;
    if (m === 'ziehe') return { ding: a[0].at(-1), ziel: a[1][Math.floor(z() * a[1].length)], ort: null };
    return true;
  };
}

// Deutsche Wörter, die in einem englischen oder nepalischen Satz nichts verloren haben.
const DEUTSCH = /[äöüßÄÖÜ]|(?<![\p{L}])(der|die|das|und|ist|ich|nicht|eine|einen|wir|sind|hier|noch|mit|auf|dem|sie)(?![\p{L}])/u;

for (const code of UEBERSETZT) {
  test(`Ganze Tage auf ${SPRACHEN[code].name}: kein deutscher Satz, keine fehlende Übersetzung`, async () => {
    await inSprache(code, async () => {
      for (const c of FEHLT[code].keys()) FEHLT[code].delete(c);
      const gehoert = [];
      for (let saat = 1; saat <= 8; saat += 1) {
        const stand = L.leererStand('Mia', { alter: 3 + (saat % 4), tier: 'hase' });
        stand.profil.spielsprache = code;
        nachAlter(inhalt, stand, stand.profil.alter);
        const b = attrappeQuer(Array.from({ length: 3000 }, () => kind(saat)));
        let t = Date.parse('2026-12-02T08:00:00Z');
        await spieleTagQuer({ inhalt, stand, buehne: b, minuten: 20, jetzt: () => (t += 500), zufall: zufallMit(saat) });
        gehoert.push(...b.gesprochen.map((g) => g.text));
      }
      assert.ok(gehoert.length > 100);
      const fehlt = [...FEHLT[code].keys()].map((l) => l[0]);
      assert.deepEqual(fehlt, []);
      const falsch = gehoert.filter((s) => (code === 'ne' ? /[A-Za-z]{3,}/.test(s.replace(/Mia/g, '')) : DEUTSCH.test(s)));
      assert.deepEqual([...new Set(falsch)], []);
    });
  });
}

test('Namen in Devanagari bleiben ganz', () => {
  assert.equal(sauberName(' सीता  '), 'सीता');
  assert.equal(sauberName('Mia!'), 'Mia');
});

test('Übersetzungen hängen an der deutschen Liste, nicht an einer Kopie', () => {
  assert.ok(uebersetzung(ALLGEMEIN['gruss.eule'], 'en'));
  assert.equal(uebersetzung(['Hallo.'], 'en'), null);
});

test('Nepali: Eine Frage beginnt mit dem Fragewort', () => {
  for (const s of ['{du}के यो मिल्छ?', '{du}कति वटा हाँस छन् अब?', '{ruf}, कति वटा छन् तिमीसँग?', 'कहाँ छन् हाँसहरू?', 'के त्यो {gast} होइन र?'])
    assert.deepEqual(pruefeSatz(s, 'ne'), [], s);
  for (const s of ['{du}यो मिल्छ?', '{du}अब कति वटा हाँस छन्?', 'केही बाँकी छ?', '{du}कुनालाई बराबर दिन्छौ?'])
    assert.deepEqual(pruefeSatz(s, 'ne'), ['Frage ohne Fragewort am Anfang'], s);
});
