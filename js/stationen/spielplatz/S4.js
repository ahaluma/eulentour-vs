// S4 „Wippe und Sandkasten“ nach dem freigegebenen Verlauf (docs/stationen.md): ankommen, wippen, an
// der Messlatte messen, im Sand Kuchen backen, Kuchen verteilen, Sand abklopfen und weitergehen. Jede
// Handlung führt zu einer Frage oder zeigt ihre Antwort; in den Sand geht es nur, wenn dort eine Frage wartet.
//
// Anlass: Die Wippe ist frei. Anfangszustand: Die Wippe steht waagrecht, im Sandkasten liegen Form und zwei
// Eimer, die Gruppe wartet links außerhalb des Bildes. Endzustand: Die Wippe steht waagrecht, Eimer und Form
// liegen leer an ihrem Platz, die Sandkuchen bleiben stehen, alle sind aus dem Bild gegangen.
import { spielplatzstelle, WIPPE } from '../../quer/kulissen/spielplatz.js';
import { inhalt } from '../../../inhalt/index.js';
import { schwerer, tier, TIERE } from '../../besetzung.js';
import { dreiKarten } from '../picknick/gespraech.js';
import saetze from './saetze.js';
import { koerper, kaefer } from '../erstklasse-raum.js';
import { S, Z, z, sagt, nickt, alleSchauen, schautAuf, zaehle, zaehltFuer, frage, fragtSpieler, teil, neueLage, sagWeiter, geheWeg, alleGehen } from './szene.js';

export const VORHABEN = inhalt.vorhaben.S4;
export const SKRIPT = { id: 'S4', ersetzt: [], lagen: {}, saetze: {} };
export const FASSUNGEN = { ankommen: 'AB', weiter: 'AB' };
// So oft schüttet jeder Eimer, bis die Form mit vier Teilen voll ist: der kleine viermal, der große zweimal.
export const SCHUETTEN = [4, 2];
// Reicht der Kopf bis an den Strich der Messlatte?
export const grossGenug = (wer) => TIERE[tier(wer)].hoehe >= WIPPE.strich;

// Die Wippe kippt: unten ist die Seite 0 (links, der Gast) oder 1 (rechts, der Spieler). Alle, die darauf
// sitzen, gehen mit.
async function kippe(k, unten, ms = 600) {
  const { b } = k, t = k.lage.t, lage = (seite) => (unten == null ? 'mitte' : seite === unten ? 'unten' : 'oben');
  t.unten = unten;
  await Promise.all([
    b.wandle(t.wippe, 'wippe', { i: unten == null ? 0 : unten + 1 }),
    ...t.sitzt.map(([wer, seite]) => (wer === 'eule' ? b.fliegeZu('eule', `wd:${seite}:${lage(seite)}`) : b.gleite(wer, `ws:${seite}:${lage(seite)}`, { ms }))),
  ]);
}

// ---------- Teil 1: Ankommen

async function ankommen(k, lage) {
  const { b } = k, t = lage.t, G = t.gast;
  await alleGehen(k, (w, i) => (i ? `weg:${i - 1}` : 'an:latte'));
  await alleSchauen(k, 'wippe');
  if (t.fassung.ankommen === 'A') { await sagt(k, G, 'w.ankommen.A1'); await sagt(k, S, 'w.ankommen.A2'); } else { await sagt(k, S, 'w.ankommen.B1'); await sagt(k, G, 'w.ankommen.B2'); }
  await schautAuf(k);
}

// ---------- Teil 2: Wippen

async function wippen(k, lage) {
  const { b } = k, t = lage.t, G = t.gast, wie = t.wippenFrage, r = (p) => zaehltFuer(k, 'S4.wippe', 2, ([, q]) => q === p);
  const zeig = async () => { await b.zeigeTipp(`ws:${t.schwer}:unten`, 600); await sagt(k, 'eule', 'w.unten'); };
  // Welche Seite geht hinunter? Beide stehen noch neben der Wippe.
  await b.geheZu(G, 'ws:0:mitte');
  if (wie === 'Vo') await frage(k, { fragt: 'eule', satz: 'w.welche', antwort: { art: 'tippen', ziele: [{ ort: 'wt:0', wert: 0 }, { ort: 'wt:1', wert: 1 }], richtig: t.schwer }, zaehlt: r('Vo') });
  // Der Gast setzt sich: Seine Seite geht hinunter. Dann setzt sich der Spieler, und die schwerere Seite sinkt.
  t.sitzt.push([G, 0]);
  await kippe(k, 0);
  await b.geheZu(S, 'ws:1:oben');
  t.sitzt.push([S, 1]);
  await kippe(k, t.schwer);
  if (wie === 'Vo') await zeig();
  if (wie === 'Er') await frage(k, { fragt: 'eule', satz: 'w.wer', antwort: { art: 'tippen', ziele: [G, S], richtig: t.schwer === 0 ? G : S, sagt: (x) => (x === S ? ['w.ichBin'] : ['w.istSchwerer', { gast: x }]) }, zaehlt: r('Er'), passt: zeig });
  if (wie === 'Pr') {
    await sagt(k, G, 'w.ichSchwerer');
    await frage(k, { fragt: 'eule', satz: 'stimmt', antwort: { art: 'daumen', richtig: t.schwer === 0 }, zaehlt: r('Pr'), passt: zeig });
  }
  // So geht es nicht auf und ab: Die Eule setzt sich auf die leichte Seite dazu.
  await sagt(k, S, 'w.soNicht');
  await sagt(k, 'eule', 'w.dazu');
  t.sitzt.push(['eule', 1 - t.schwer]);
  await b.fliegeZu('eule', `wd:${1 - t.schwer}:oben`);
  // Jetzt wippt es.
  for (let i = 0; i < 2; i += 1) {
    await kippe(k, i % 2 ? t.schwer : 1 - t.schwer, 500);
    if (i === 0) await sagt(k, G, 'w.jetzt');
  }
  // Alle steigen ab.
  await kippe(k, null);
  t.sitzt = [];
  await b.fliegeZu('eule', 'an:latte');
  await schautAuf(k);
}

// ---------- Die Messlatte: Der Gast stellt sich daran. Die Eule zeigt auf den Strich.

async function messen(k, lage) {
  const { b } = k, t = lage.t, G = t.gast, reicht = grossGenug(G);
  await b.geheZu(S, 'ws:1:mitte');
  if (!fragtSpieler(k, 'S4.messlatte')) return;
  await b.geheZu(G, 'latte');
  await sagt(k, G, 'w.gross');
  await alleSchauen(k, 'strich', G);
  await frage(k, { fragt: 'eule', satz: 'w.strich', antwort: { art: 'daumen', richtig: reicht }, zaehlt: zaehltFuer(k, 'S4.messlatte', 2), passt: async () => { await b.zeigeTipp('strich', 700); await nickt(k); }, zeige: async () => { await b.zeigeTipp('strich', 700); await sagt(k, 'eule', reicht ? 'w.reicht' : 'w.reichtNicht'); } });
  await schautAuf(k);
}

// ---------- Teil 3: Im Sand
//
// Eimer und Form sind durchsichtig: Man sieht, wie hoch der Sand steht. Die Form hat einen Strich für jedes
// Teil. Der kleine Eimer füllt ein Teil, der große zwei. Drei Fragen, je Besuch höchstens eine:
//   'eimer'      Mit welchem Eimer geht es schneller? Der Gast nimmt den Eimer, den das Kind zeigt.
//   'wieOft'     Der kleine Eimer schüttet einmal, ein Teil der Form ist voll. Wie oft muss er noch schütten?
//   'umfuellen'  Der Gast schüttet den kleinen Eimer einmal in den großen. Wie oft passt der kleine in den
//                großen? Der große fasst zwei, drei oder vier kleine; so viele Teile hat dann die Form.
// Ohne Frage füllt der Gast die Form still mit dem großen Eimer, nur wenn danach Kuchen verteilt werden.

// Wie viele kleine Eimer in einen Eimer passen: der kleine einen, der große zwei.
const KLEIN = 1, GROSS = 2;
export const SANDFRAGEN = ['eimer', 'wieOft', 'umfuellen'];
const eimerBild = (inhalt, drin = 0) => inhalt * 10 + drin;
const formBild = (t, drin) => t.teile * 10 + drin;

// Der Gast schöpft mit Eimer e Sand aus dem Haufen: Der Eimer ist voll.
async function schoepfe(k, t, e) {
  await k.b.schiebe(t.eimer[e], 'haufen', { ms: 350, bogen: 20 });
  await k.b.wandle(t.eimer[e], 'eimer', { i: eimerBild(t.inhalt[e], t.inhalt[e]) });
}

// Eimer e schüttet einmal in die Form. Die Form wird um so viele Teile voller, wie der Eimer fasst.
async function schuette(k, t, e) {
  await schoepfe(k, t, e);
  await k.b.schiebe(t.eimer[e], 'ueber:form', { ms: 450, bogen: 40 });
  await k.b.wandle(t.eimer[e], 'eimer', { i: eimerBild(t.inhalt[e]) });
  t.drin = Math.min(t.teile, t.drin + t.inhalt[e]);
  await k.b.wandle(t.form, 'form', { i: formBild(t, t.drin) });
}
const zurueck = (k, t, e) => k.b.schiebe(t.eimer[e], `eimer:${e}`, { ms: 450, bogen: 30 });

// Eimer e schüttet, bis die Form voll ist. zaehlt: Die Eule zählt jedes Schütten mit.
async function fuelle(k, t, e, zaehlt = true) {
  let n = 0;
  while (t.drin < t.teile) {
    await schuette(k, t, e);
    n += 1;
    if (zaehlt) await sagt(k, 'eule', 'zahl', { Z: Z(n) });
  }
  await zurueck(k, t, e);
  return n;
}

async function eimerFrage(k, t) {
  const { wahl } = await frage(k, { fragt: 'eule', satz: 'w.eimer', antwort: { art: 'tippen', ziele: t.eimer, richtig: t.eimer[1] }, zaehlt: zaehltFuer(k, 'S4.eimer', 2) });
  const n = await fuelle(k, t, wahl === t.eimer[0] ? 0 : 1);
  await sagt(k, 'eule', 'w.mal', { Z: Z(n) });
}

// Der kleine Eimer schüttet einmal: Ein Teil ist voll, drei sind noch leer.
async function wieOft(k, t) {
  await schuette(k, t, 0);
  await sagt(k, 'eule', 'w.einTeil');
  const noch = t.teile - t.drin;
  await frage(k, { fragt: 'eule', satz: 'w.wieOft', antwort: { art: 'karten', karten: dreiKarten(noch, k.zufall, { min: 1, max: 6 }), richtig: noch }, zaehlt: zaehltFuer(k, 'S4.eimer', noch) });
  const n = await fuelle(k, t, 0);
  await sagt(k, 'eule', 'w.noch', { zahl: z(n) });
}

// Der kleine Eimer schüttet in den großen, bis der voll ist. Dann füllt der große die Form auf einmal.
async function umfuellen(k, t) {
  const { b } = k, gross = t.inhalt[1];
  let drin = 0;
  const einmal = async () => {
    await schoepfe(k, t, 0);
    await b.schiebe(t.eimer[0], 'ueber:eimer:1', { ms: 450, bogen: 40 });
    await b.wandle(t.eimer[0], 'eimer', { i: eimerBild(KLEIN) });
    drin += 1;
    await b.wandle(t.eimer[1], 'eimer', { i: eimerBild(gross, drin) });
  };
  await einmal();
  await sagt(k, 'eule', 'w.einKleiner');
  await frage(k, { fragt: 'eule', satz: 'w.passt', antwort: { art: 'karten', karten: dreiKarten(gross, k.zufall, { min: 1, max: 6 }), richtig: gross }, zaehlt: zaehltFuer(k, 'S4.eimer', gross) });
  await sagt(k, 'eule', 'zahl', { Z: Z(1) });
  while (drin < gross) { await einmal(); await sagt(k, 'eule', 'zahl', { Z: Z(drin) }); }
  await zurueck(k, t, 0);
  await sagt(k, 'eule', 'w.grossVoll', { Z: Z(gross) });
  await schuette(k, t, 1);
  await zurueck(k, t, 1);
  await sagt(k, 'eule', 'w.formVoll');
}

async function sand(k, lage) {
  const { b } = k, t = lage.t, G = t.gast;
  if (!t.imSand) return;
  await alleGehen(k, (w) => (w === 'eule' ? 'an:sand' : w === S ? 'sand:1' : 'sand:0'));
  await b.ansicht('sand');
  await sagt(k, G, 'w.backen');
  if (t.sandFrage === 'ohne') await fuelle(k, t, 1, false);
  else {
    await sagt(k, 'eule', 'w.voll');
    await { eimer: eimerFrage, wieOft, umfuellen }[t.sandFrage](k, t);
  }
  // Der Gast stürzt die Form um und hebt sie ab. Für jeden weiteren Kuchen drückt er sie in den Haufen.
  for (let i = 0; i < t.n; i += 1) {
    if (i) { await b.schiebe(t.form, 'haufen', { ms: 250, bogen: 20 }); await b.wandle(t.form, 'form', { i: formBild(t, t.teile) }); }
    await b.schiebe(t.form, `rand:${i}`, { ms: 300, bogen: 40 });
    t.kuchen.push(await b.hole('sandkuchen', `rand:${i}`));
    await b.wandle(t.form, 'form', { i: formBild(t, 0) });
  }
  t.drin = 0;
  await b.schiebe(t.form, 'form', { ms: 400, bogen: 30 });
}

// ---------- Teil 4: Kuchen verteilen

async function verteilen(k, lage) {
  const { b } = k, t = lage.t, G = t.gast, halb = t.n / 2;
  if (!t.imSand) return;
  t.kuchenFrage = fragtSpieler(k, 'S4.kuchen');
  // Wird das Kind nicht gefragt, verteilt der Gast gleich gerecht. Sonst manchmal ungleich.
  const schief = t.kuchenFrage && k.zufall() < 0.5, beiG = schief ? halb + 1 : halb, haufen = [t.kuchen.slice(0, beiG), t.kuchen.slice(beiG)];
  const lege = async () => { for (const [seite, liste] of haufen.entries()) for (const [j, d] of liste.entries()) await b.schiebe(d, `teil:${seite}:${j}`, { ms: 300 }); };
  await lege();
  if (!t.kuchenFrage) await sagt(k, G, 'w.fuerDich');
  else {
    await sagt(k, G, 'w.jederGleich');
    // Die Eule zählt bei jedem nach. Stimmt es nicht, schiebt der Gast einen Kuchen hinüber.
    const nach = async () => {
      await b.schaue('eule', G);
      await zaehle(k, 'eule', haufen[0], 'zahl');
      await sagt(k, 'eule', 'w.duHast', { zahl: z(haufen[0].length) });
      await zaehle(k, 'eule', haufen[1], 'zahl');
      await sagt(k, 'eule', 'w.ichHabe', { zahl: z(haufen[1].length) });
      if (schief) { await sagt(k, G, 'w.schiebe'); haufen[1].push(haufen[0].pop()); await lege(); }
    };
    await frage(k, { fragt: 'eule', satz: 'stimmt', antwort: { art: 'daumen', richtig: !schief }, zaehlt: zaehltFuer(k, 'S4.kuchen', halb), passt: nach });
  }
  t.verteilt = haufen.map((h) => h.length);
  await b.ansicht('weit');
  await schautAuf(k);
}

// ---------- Teil 5: Sand abklopfen, weitergehen

// ---------- Erste Klasse (E8, E9): ein Turm aus Klötzen im Sand, ein Käfer auf Trittsteinen.

const P = (x, y) => ({ x: x * 60, y: y * 60 });
const TURM = {
  e8: 'S4.turm', probe: 'turm', s: 1, orte: [P(4.2, 4.8), P(5.6, 4.8), P(7.0, 4.8)], weg: P(24, 7),
  basis: P(16.3, 6.75), oben: P(16.3, 6.0), runter: P(17.1, 7.1), vor: 'ek.koerper.kloetze',
};
const KAEFER = { e9: 'S4.kaefer', art: 'zahlstein', s: 1, feld: (c, r) => P(4.9 + 1.1 * c, 5.25 - 1.05 * r), weg: P(22, -1.5), vor: 'ek.weg.steine' };

async function weiter(k, lage) {
  const t = lage.t;
  for (const w of t.da.slice(1)) await k.b.geste(w, 'huepfen');
  await sagWeiter(k, { id: 'w', A: S, B: 'G' });
  await geheWeg(k, ['links']);
}

export default {
  platz: 'spielplatz',
  saetze,

  anfang(lage, besuch) {
    lage.gaeste = lage.gaeste.slice(0, 1);
    const t = lage.t = neueLage(lage, besuch, FASSUNGEN), zufall = besuch.zufall;
    if (!t.gast) throw new Error('Zum Wippen braucht es einen Gast.');
    Object.assign(t, {
      // Der Gast sitzt links (0), der Spieler rechts (1). schwer: die Seite, die unten bleibt.
      schwer: schwerer(S, t.gast) ? 1 : 0, wippenFrage: lage.wippenFrage ?? t.kind.get('S4.wippe')?.perspektive ?? 'Er',
      sandFrage: lage.sandFrage ?? (t.kind.has('S4.eimer') ? SANDFRAGEN[Math.floor(zufall() * SANDFRAGEN.length)] : 'ohne'),
      sitzt: [], unten: null, wippe: null, form: null, eimer: [], kuchen: [], verteilt: null, drin: 0,
    });
    // In den Sand geht es nur, wenn dort eine Frage wartet: zu den Eimern oder zum Verteilen der Kuchen.
    t.imSand = t.sandFrage !== 'ohne' || t.kind.has('S4.kuchen');
    t.n = t.imSand ? (zufall() < 0.5 ? 4 : 6) : 0;
    // Beim Umfüllen fasst der große Eimer zwei, drei oder vier kleine; die Form hat dann ebenso viele Teile.
    const gross = t.sandFrage === 'umfuellen' ? (lage.gross ?? 2 + Math.floor(zufall() * 3)) : GROSS;
    t.inhalt = [KLEIN, gross];
    t.teile = t.sandFrage === 'umfuellen' ? gross : SCHUETTEN[0];
    // Ohne Kuchen sagt niemand: „Die Kuchen bleiben hier stehen.“
    if (!t.imSand) t.fassung.weiter = 'A';
  },

  async aufbau(b, lage) {
    const t = lage.t;
    await b.zeigeStation(spielplatzstelle(t.gast, { form: 'wippe' }));
    await b.setzeFigur('eule', 'eule', { draussen: 'links' });
    await b.setzeFigur(S, 'spieler', { draussen: 'links' });
    await b.setzeFigur(t.gast, 0, { draussen: 'links' });
    t.wippe = await b.hole('wippe', 'wippe');
    t.form = await b.hole('form', 'form', { i: t.teile * 10 });
    for (const i of [0, 1]) t.eimer.push(await b.hole('eimer', `eimer:${i}`, { i: t.inhalt[i] * 10 }));
  },

  teile: [teil('ankommen', ankommen), teil('wippen', wippen), teil('messen', messen), teil('sand', sand), teil('verteilen', verteilen), teil('turm', (k) => koerper(k, TURM)), teil('kaefer', (k) => kaefer(k, KAEFER)), teil('weiter', weiter)],

  ende(lage) {
    const t = lage.t;
    if (t.unten != null || t.sitzt.length) throw new Error('Am Ende sitzt noch jemand auf der Wippe.');
    if (t.kuchen.length !== t.n || t.verteilt?.[0] !== t.verteilt?.[1]) throw new Error('Am Ende hat nicht jeder gleich viele Sandkuchen.');
    if (t.da.length) throw new Error(`Am Ende sind noch am Sandkasten: ${t.da.join(', ')}`);
  },
};
