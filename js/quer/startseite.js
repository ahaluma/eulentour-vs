// Die Startseite (docs/eltern.md#startseite): nur die Kinder dieses Geräts und „Eltern“. Ein Tipp auf ein
// Kind startet sein Spiel. Alles andere, auch das Anlegen, liegt hinter „Eltern“. Dazu das Formular zum Anlegen und der Start für Eltern, die selbst spielen.
import { TIERE, WAHL } from '../besetzung.js';
import { FIG } from './figuren.js';
import { gross } from '../sprache.js';
import { nameVon, figurVon, KINDER_MAX } from '../kinder.js';
import { SPRACHEN, WAEHLBAR } from '../sprachen.js';
import { text } from '../oberflaeche.js';

export const ALTER = [3, 4, 5, 6];
export const MINUTEN = [5, 10, 15, 20];
export const NAME_LAENGE = 20;
// Der freiwillige Starthinweis der Eltern: bis wohin das Kind sicher zählt. 0 heißt „Weiß nicht“. Er setzt nur
// den Anfang der Ankerprobe; die Eule prüft beim Spielen nach (js/steuerung.js, ankerStufe; A59).
export const ZAEHLT_BIS = [0, 3, 5, 10, 20];
export const zaehltBisText = (w) => (w ? `bis ${w}` : 'Weiß nicht');
export const ZAEHLT_HINWEIS = 'Freiwillig. Die Eule fragt zuerst in diesem Zahlenraum und prüft beim Spielen nach, ob es passt.';
// Das Geschlecht steuert, wie das Kinderzimmer aussieht (css/quer.css), und die Stimme des Spielers. Ohne Angabe
// bleibt das Zimmer wie bisher.
export const GESCHLECHT = { maedchen: 'Mädchen', junge: 'Junge' };
// Dasselbe für Eltern, die selbst spielen: gespeichert wie beim Kind, damit Stimme und Zimmer gleich wirken.
export const GESCHLECHT_ELTERN = { maedchen: 'Frau', junge: 'Mann' };
// Die Sprache, in der die Eule spricht (js/sprachen.js). Die Knöpfe tragen den Namen der Sprache in ihr selbst.
export const sprachKnoepfe = (wahl) => wahlKnoepfe(wahl, 'sprache', WAEHLBAR, (c) => SPRACHEN[c].name);
export const SPRACHE_HINWEIS = 'Die Eule spricht und zählt in dieser Sprache. Der Elternbereich bleibt deutsch.';

// Der Name, wie ihn die Eule sagt: ohne Leerraum am Rand, höchstens 20 Zeichen, nur Buchstaben, Bindestrich
// und Leerzeichen (mit Vokalzeichen, damit Namen in Devanagari ganz bleiben). Leer heißt: kein Start. Rein.
export function sauberName(text) {
  return String(text ?? '').replace(/[^\p{L}\p{M}\- ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, NAME_LAENGE).trim();
}

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const figurSvg = (tier) => `<svg viewBox="-110 -256 220 262" aria-hidden="true">${FIG[tier]()}</svg>`;

// Die neunzehn Figuren zur Wahl als Bildknöpfe, in zwei Reihen: oben die Tiere und das erste Smiley, unten die anderen Smileys. Die Eule steht nicht dabei: Sie führt.
export const tierwahl = (gewaehlt, liste = WAHL) => `<div class="wahl tiere" data-art="tier">${liste.map((t) => `<button type="button" data-wert="${t}" aria-pressed="${t === gewaehlt}" aria-label="${gross(TIERE[t].name[0].split(' ')[1])}">${figurSvg(t)}</button>`).join('')}</div>`;

// Knöpfe für eine Wahl. wahl hält, was gerade gewählt ist; ein Tipp ändert es und ruft danach.
export function wahlKnoepfe(wahl, art, werte, text) {
  return `<div class="wahl" data-art="${art}">${werte.map((w) => `<button type="button" data-wert="${w}" aria-pressed="${w === wahl[art]}">${text(w)}</button>`).join('')}</div>`;
}
export function verdrahteWahl(wurzel, wahl, danach = () => {}) {
  for (const k of wurzel.querySelectorAll('.wahl button')) {
    k.onclick = () => {
      const art = k.parentElement.dataset.art;
      wahl[art] = art === 'tier' || art === 'geschlecht' || art === 'sprache' ? k.dataset.wert : Number(k.dataset.wert);
      for (const g of k.parentElement.children) g.setAttribute('aria-pressed', String(g === k));
      danach(art);
    };
  }
}

// Zwei Erwachsene als Zeichen für den Elternbereich, im Strich der Papierknöpfe.
const ELTERN_ZEICHEN = `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#5a3a22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="17" cy="14" r="6"/><path d="M6 40c0-8 5-14 11-14s11 6 11 14"/><circle cx="33" cy="17" r="5"/><path d="M27 29c2-2 4-3 6-3 5 0 9 5 9 12"/></svg>`;

// Die Startseite: je Kind eine Karte mit seiner Figur und seinem Namen, dazu die Karte „Eltern“.
export function zeigeAuswahl(r) {
  const start = r.$('#start'), kinder = r.daten.profile;
  start.hidden = false;
  const karte = (k, i) => `<button class="kind" data-i="${i}"><span class="bild">${figurSvg(figurVon(k))}</span><b>${esc(nameVon(k))}</b></button>`;
  start.innerHTML = `<div class="tafel auswahl"><h1>Eulentour</h1>
    ${kinder.length ? `<p>${text('werSpielt')}</p>` : `<div class="leer">${text('keinKind')}</div>`}
    <div class="kinder">${kinder.map(karte).join('')}<button class="kind eltern" id="elternKarte"><span class="bild">${ELTERN_ZEICHEN}</span><b>${text('eltern')}</b></button></div></div>`;
  for (const k of start.querySelectorAll('.kind[data-i]')) k.onclick = () => r.waehle(kinder[Number(k.dataset.i)]);
  start.querySelector('#elternKarte').onclick = () => r.oeffneEltern(null);
}

// Ein Kind anlegen, aus dem Eltern-Blick: 3 bis 6 Jahre, mit Tier und Spielzeit. Nach dem Anlegen steht das Kind
// auf der Startseite; spielen beginnt mit einem Tipp auf seine Karte. Abbrechen führt zurück.
export function zeigeAnlegen(r) {
  const start = r.$('#start');
  start.hidden = false;
  r.$('#eltern').hidden = true;
  if (r.daten.profile.length >= KINDER_MAX) return zeigeAuswahl(r);
  const wahl = { alter: 4, minuten: r.daten.einstellungen.minuten, tier: 'dino', geschlecht: null, zaehltBis: 0, sprache: r.geraetesprache };
  const knoepfe = (a, werte, text) => wahlKnoepfe(wahl, a, werte, text);
  start.innerHTML = `<form class="tafel anlegen" autocomplete="off"><h1>Kind hinzufügen</h1>
      <p>Für Kinder von 3 bis 6 Jahren: Die Eule spricht das Kind mit Namen an.</p>
      <div class="zweispaltig"><div><label for="name">Name des Kindes</label><input id="name" maxlength="${NAME_LAENGE}" enterkeyhint="done" autocapitalize="words" spellcheck="false"></div>
      <div><span class="frage">Das Kind ist ein</span>${knoepfe('geschlecht', Object.keys(GESCHLECHT), (w) => GESCHLECHT[w])}</div></div>
      <div class="zweispaltig"><div><span class="frage">Alter</span>${knoepfe('alter', ALTER, (w) => w)}</div>
      <div><span class="frage">Spielzeit in Minuten</span>${knoepfe('minuten', MINUTEN, (w) => w)}</div></div>
      <span class="frage">Zählt sicher bis</span>${knoepfe('zaehltBis', ZAEHLT_BIS, zaehltBisText)}<p class="leise">${ZAEHLT_HINWEIS}</p>
      <span class="frage">Sprache des Spiels</span>${sprachKnoepfe(wahl)}<p class="leise">${SPRACHE_HINWEIS}</p>
      <span class="frage">Welche Figur ist das Kind?</span>${tierwahl(wahl.tier)}
      <div class="knoepfe"><button class="klein" type="button" id="abbrechen">Abbrechen</button><button class="gross" id="los" disabled>Hinzufügen</button></div></form>`;
  const feld = start.querySelector('#name'), los = start.querySelector('#los');
  const pruefe = () => { los.disabled = !sauberName(feld.value); };
  feld.oninput = pruefe;
  verdrahteWahl(start, wahl, pruefe);
  start.querySelector('#abbrechen').onclick = () => { zeigeAuswahl(r); r.zeigeEltern(null); };
  start.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    const name = sauberName(feld.value);
    if (!name) return; // ohne Namen kein Anlegen
    r.legeAn(name, wahl.alter, wahl.minuten, wahl.tier, wahl.geschlecht, undefined, wahl.zaehltBis, wahl.sprache);
    zeigeAuswahl(r);
    r.hinweis(`${name} ist da. Ein Tipp auf die Karte, und es geht los.`);
  };
}

// Der Start für Eltern: Name, Geschlecht, Tier und die Stufe der Aufgaben. Die Eule spricht immer wie mit
// Sechsjährigen (Sprachgruppe „schule“). Ohne Zeitlimit, und die Eltern wählen jeden Weg selbst.
export function zeigeElternStart(r, neu = !r.daten.eltern) {
  const start = r.$('#start'), alt = r.daten.eltern?.stand.profil;
  start.hidden = false;
  r.$('#eltern').hidden = true;
  if (!neu) {
    start.innerHTML = `<div class="tafel"><h1>Eltern spielen</h1><p>Ohne Zeitlimit. Du wählst jeden Weg selbst. Der Lernstand der Kinder bleibt unberührt.</p>
        <button class="gross" id="los">Weiter als ${esc(alt.name)}</button><button class="klein" id="anderes">Neu beginnen</button><button class="klein" id="zurueck">Zurück</button></div>`;
    start.querySelector('#los').onclick = () => r.spieleAlsEltern();
    start.querySelector('#anderes').onclick = () => zeigeElternStart(r, true);
    start.querySelector('#zurueck').onclick = () => r.zeigeStart();
    return;
  }
  const wahl = { alter: alt?.alter ?? 6, tier: alt?.figur ?? 'dino', geschlecht: alt?.geschlecht ?? null, sprache: alt?.spielsprache ?? r.geraetesprache };
  const knoepfe = (art, werte, text) => wahlKnoepfe(wahl, art, werte, text);
  start.innerHTML = `<form class="tafel" autocomplete="off"><h1>Eltern spielen</h1><p>Ohne Zeitlimit. Du wählst jeden Weg selbst. Die Eule spricht wie mit Sechsjährigen. Der Lernstand der Kinder bleibt unberührt.</p>
      <div class="zweispaltig"><div><label for="name">Dein Name im Spiel</label><input id="name" maxlength="${NAME_LAENGE}" enterkeyhint="done" autocapitalize="words" spellcheck="false"></div>
      <div><span class="frage">Du bist</span>${knoepfe('geschlecht', Object.keys(GESCHLECHT_ELTERN), (w) => GESCHLECHT_ELTERN[w])}</div></div>
      <span class="frage">Aufgaben wie für</span>${knoepfe('alter', ALTER, (w) => `${w} J.`)}
      <span class="frage">Sprache des Spiels</span>${sprachKnoepfe(wahl)}
      <span class="frage">Welche Figur bist du?</span>${tierwahl(wahl.tier)}
      <button class="gross" id="los" disabled>Los geht’s</button><button class="klein" type="button" id="zurueck">Zurück</button></form>`;
  const feld = start.querySelector('#name'), los = start.querySelector('#los');
  feld.value = alt?.name ?? '';
  los.disabled = !sauberName(feld.value);
  feld.oninput = () => { los.disabled = !sauberName(feld.value); };
  verdrahteWahl(start, wahl);
  start.querySelector('#zurueck').onclick = () => r.zeigeStart();
  start.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    const name = sauberName(feld.value);
    if (!name) return;
    r.legeElternAn(name, wahl.alter, wahl.tier, wahl.geschlecht, undefined, wahl.sprache);
    r.spieleAlsEltern();
  };
}
