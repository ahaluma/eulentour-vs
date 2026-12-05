// Mehrere Kinder je Gerät, der eigene Speicher und die Übernahme aus der alten Eulentour (js/kinder.js,
// js/speicher.js, docs/architektur.md#daten-und-speicher).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../js/lernstand.js';
import { ladeNeubau, speichereNeubau, leerNeubau, loescheAlles, sicherungText, leseSicherung, NAME_NEUBAU, ALT_GEMEINSAM } from '../js/speicher.js';
import { kinderAus, pruefeKind, figurVon, nameVon, KINDER_MAX } from '../js/kinder.js';

function lagerMit() {
  const m = new Map();
  return { m, getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}

// Ein Notenheft, wie es die alte Eulentour für ein Schulkind gespeichert hat. Die Vorschule kennt es nicht mehr.
const heft = (name) => ({ name, klasse: 3, angelegt: '2026-12-05', stunden: 2, seiten: [], typen: {} });

test('Mehrere Kinder werden unter dem eigenen Schlüssel gespeichert und geladen', () => {
  const daten = leerNeubau(), lager = lagerMit();
  daten.profile.push({ stand: L.leererStand('Mia', { alter: 4, tier: 'dino' }), minuten: 15 });
  daten.profile.push({ stand: L.leererStand('Ole', { alter: 5, tier: 'fuchs' }) });
  speichereNeubau(daten, lager);
  assert.ok(lager.m.has(NAME_NEUBAU));
  assert.ok(!lager.m.has(ALT_GEMEINSAM), 'der alte gemeinsame Stand wird nie geschrieben');
  const wieder = ladeNeubau(lager);
  assert.deepEqual(wieder.profile.map(nameVon), ['Mia', 'Ole']);
  assert.deepEqual(wieder.profile.map(figurVon), ['dino', 'fuchs']);
  assert.equal(wieder.profile[0].minuten, 15);
});

test('Unbrauchbare Einträge fallen weg, höchstens sechs Kinder', () => {
  assert.equal(pruefeKind(null), null);
  assert.equal(pruefeKind({ stand: { kaputt: 1 } }), null);
  assert.equal(pruefeKind({ schule: heft('Ben') }), null, 'ein Schulkind ohne Lernstand bei der Eule gehört nur zur Schule');
  const viele = Array.from({ length: 9 }, (_, i) => ({ stand: L.leererStand(`K${i}`, { alter: 4 }) }));
  assert.equal(kinderAus({ profile: viele }).length, KINDER_MAX);
});

test('Beim ersten Start übernimmt die Vorschule ihren Teil aus der alten Eulentour, der alte Stand bleibt unberührt', () => {
  const lager = lagerMit();
  const mia = L.leererStand('Mia', { alter: 4, tier: 'dino' });
  const ben = L.leererStand('Ben', { alter: 6, tier: 'katze' });
  ben.profil.sprache = 'schule';
  ben.profil.schulkind = true;
  const eltern = L.leererStand('Papa', { alter: 6 });
  const alt = {
    version: L.VERSION_NEUBAU,
    profile: [{ stand: mia, minuten: 15 }, { schule: heft('Ben'), stand: ben, minuten: 10 }, { schule: heft('Lea') }],
    eltern: { stand: eltern }, elternSchule: heft('Papa'), einstellungen: { minuten: 20 },
  };
  const text = JSON.stringify(alt);
  lager.setItem(ALT_GEMEINSAM, text);
  const daten = ladeNeubau(lager);
  assert.deepEqual(daten.profile.map(nameVon), ['Mia', 'Ben'], 'Lea war nur in der Schule');
  assert.equal(daten.profile[1].schule, undefined, 'das Notenheft bleibt in der Schule');
  assert.equal(daten.profile[1].stand.profil.schulkind, undefined);
  assert.equal(daten.profile[1].stand.profil.sprache, 'schule', 'die Eule spricht weiter wie mit Schulkindern');
  assert.equal(daten.eltern.stand.profil.name, 'Papa');
  assert.equal(daten.elternSchule, undefined);
  assert.equal(daten.einstellungen.minuten, 20);
  assert.equal(lager.getItem(ALT_GEMEINSAM), text, 'der alte Stand bleibt für die Schule, wie er war');
  assert.ok(lager.m.has(NAME_NEUBAU), 'die Übernahme ist gleich gespeichert');
  // Ein zweiter Start liest nur noch den eigenen Stand.
  lager.setItem(ALT_GEMEINSAM, JSON.stringify({ ...alt, profile: [] }));
  assert.deepEqual(ladeNeubau(lager).profile.map(nameVon), ['Mia', 'Ben']);
});

test('Ohne alten Stand beginnt die Vorschule leer', () => {
  const lager = lagerMit();
  assert.deepEqual(ladeNeubau(lager), leerNeubau());
});

test('Konto löschen nimmt der Vorschule alles, lässt aber den Teil der Schule im alten Stand', () => {
  const lager = lagerMit();
  const mia = L.leererStand('Mia', { alter: 4 }), ben = L.leererStand('Ben', { alter: 6 });
  lager.setItem(ALT_GEMEINSAM, JSON.stringify({ version: L.VERSION_NEUBAU, profile: [{ stand: mia }, { schule: heft('Ben'), stand: ben }], eltern: { stand: mia }, elternSchule: null }));
  lager.setItem('eulentour-alt', 'x');
  ladeNeubau(lager);
  loescheAlles(lager);
  assert.deepEqual(ladeNeubau(lager).profile, [], 'und die Übernahme läuft nicht noch einmal');
  assert.equal(lager.getItem('eulentour-alt'), null);
  const rest = JSON.parse(lager.getItem(ALT_GEMEINSAM));
  assert.deepEqual(rest.profile, [{ schule: heft('Ben') }]);
  assert.equal(rest.eltern, null);
  // Gehört nichts mehr der Schule, verschwindet der alte Stand ganz.
  lager.setItem(ALT_GEMEINSAM, JSON.stringify({ version: L.VERSION_NEUBAU, profile: [{ stand: mia }], eltern: null, elternSchule: null }));
  loescheAlles(lager);
  assert.equal(lager.getItem(ALT_GEMEINSAM), null);
});

test('Eine Sicherung, auch eine aus der alten Eulentour, bringt die Kinder der Vorschule zurück', () => {
  const daten = leerNeubau();
  daten.profile.push({ stand: L.leererStand('Mia', { alter: 4 }) });
  assert.deepEqual(leseSicherung(sicherungText(daten)).profile.map(nameVon), ['Mia']);
  const alt = { ...daten, profile: [...daten.profile, { schule: heft('Lea') }], elternSchule: heft('Papa') };
  assert.deepEqual(leseSicherung(sicherungText(alt)).profile.map(nameVon), ['Mia']);
  assert.equal(leseSicherung(sicherungText({ ...daten, profile: [{ schule: heft('Lea') }] })), null, 'nur Schule: nichts für die Vorschule');
});
