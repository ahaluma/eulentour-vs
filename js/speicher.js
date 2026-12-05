// Speichert alles nur auf dem Gerät (Konzept 31).
import { zieheUm, istNeubauStand, VERSION_NEUBAU } from './lernstand.js';
import { kinderAus } from './kinder.js';

const NAME = 'eulentour';
// Unter diesem Namen bleibt eine Kopie, wenn das Laden etwas nicht versteht (docs/architektur.md).
export const ALT = 'eulentour-alt';

export function leer() {
  return { version: 1, profile: [], einstellungen: { minuten: 10, untertitel: false, zeitlimit: true, lautstaerke: 1 } };
}

// Lädt die Daten und bringt jeden Lernstand auf die aktuelle Version (zieheUm). Was es nicht versteht,
// wirft es nicht weg: Es legt den Text unverändert unter ALT ab, bevor es neu beginnt.
export function lade(lager = globalThis.localStorage) {
  let text = null;
  try {
    text = lager.getItem(NAME);
    if (text == null) return leer();
    const daten = JSON.parse(text);
    if (daten?.version === 1 && Array.isArray(daten.profile)) {
      if (daten.profile.some((p) => p?.stand?.version !== 2)) bewahre(lager, text);
      for (const p of daten.profile) zieheUm(p.stand);
      return { ...leer(), ...daten, einstellungen: { ...leer().einstellungen, ...daten.einstellungen } };
    }
  } catch {
    // Unlesbarer Stand: unten bewahren und neu beginnen.
  }
  if (text != null) bewahre(lager, text);
  return leer();
}

function bewahre(lager, text) {
  try {
    lager.setItem(ALT, text);
  } catch {
    // Kein Platz: Das Spiel läuft trotzdem weiter.
  }
}

export function speichere(daten, lager = globalThis.localStorage) {
  try {
    lager.setItem(NAME, JSON.stringify(daten));
  } catch {
    // Kein Speicher (privater Modus): Das Spiel läuft weiter, merkt sich aber nichts.
  }
}

// ---------- Neubau (docs/architektur.md#daten-und-speicher): eigener Schlüssel. Beim allerersten Start übernimmt die
// Vorschule ihren Teil aus dem gemeinsamen Stand der alten Eulentour (ALT_GEMEINSAM), die Vorschule und Schule
// in einer Seite hatte. Der Browser trennt den Speicher nach Domain, nicht nach Pfad, darum liest die Seite unter
// /eulentour-vs/ denselben Speicher wie die alte unter /eulentour/.

export const NAME_NEUBAU = 'eulentour-vs';
export const ALT_GEMEINSAM = 'eulentour-v3';

export function leerNeubau() {
  return { version: VERSION_NEUBAU, profile: [], eltern: null, einstellungen: { ...leer().einstellungen } };
}

// Lädt den eigenen Stand. Gibt es noch keinen, übernimmt es einmal den alten gemeinsamen Stand und speichert ihn
// gleich unter dem eigenen Namen; der alte bleibt dabei unverändert. Danach wird der alte nie wieder gelesen.
export function ladeNeubau(lager = globalThis.localStorage) {
  try {
    const text = lager.getItem(NAME_NEUBAU);
    if (text != null) return pruefeNeubau(JSON.parse(text)) ?? leerNeubau();
    const daten = pruefeNeubau(JSON.parse(lager.getItem(ALT_GEMEINSAM) ?? 'null')) ?? leerNeubau();
    speichereNeubau(daten, lager);
    return daten;
  } catch {
    return leerNeubau();
  }
}

// Was von einem gelesenen Stand brauchbar ist, oder null, wenn er nicht zur Version 3 gehört. Versteht auch den
// alten gemeinsamen Stand und alte Sicherungen: Notenheft und Schulkinder ohne Lernstand bei der Eule fallen weg.
function pruefeNeubau(daten) {
  if (daten?.version !== VERSION_NEUBAU || !Array.isArray(daten.profile)) return null;
  return {
    ...leerNeubau(),
    profile: kinderAus(daten),
    // Der Spielstand der Eltern (Elternmodus) liegt getrennt vom Kind und zählt nie für dessen Lernstand.
    eltern: istNeubauStand(daten.eltern?.stand) ? { stand: daten.eltern.stand } : null,
    einstellungen: { ...leerNeubau().einstellungen, ...daten.einstellungen },
  };
}

export function speichereNeubau(daten, lager = globalThis.localStorage) {
  try {
    lager.setItem(NAME_NEUBAU, JSON.stringify(daten));
  } catch {
    // Kein Speicher (privater Modus, voll): Das Spiel läuft weiter, merkt sich aber nichts.
  }
}

// „Konto löschen“ im Eltern-Blick: alles, was die Vorschule auf dem Gerät abgelegt hat, auch die Kopie unter ALT,
// den Stand des alten Prototyps und ihren Teil im alten gemeinsamen Stand. Was dort der Schule gehört, bleibt für
// eulentour-gs. Der eigene Schlüssel bleibt leer stehen, damit die Übernahme nicht noch einmal läuft.
export function loescheAlles(lager = globalThis.localStorage) {
  for (const name of [NAME, ALT]) {
    try {
      lager.removeItem(name);
    } catch {
      // Kein Zugriff auf den Speicher: Dann liegt dort auch nichts.
    }
  }
  try {
    const alt = JSON.parse(lager.getItem(ALT_GEMEINSAM) ?? 'null');
    if (alt && typeof alt === 'object') {
      const schule = (Array.isArray(alt.profile) ? alt.profile : []).filter((k) => k?.schule).map(({ stand, ...rest }) => rest);
      if (schule.length || alt.elternSchule || alt.schule) lager.setItem(ALT_GEMEINSAM, JSON.stringify({ ...alt, profile: schule, eltern: null }));
      else lager.removeItem(ALT_GEMEINSAM);
    }
  } catch {
    // Unlesbar: Dann bleibt er, wie er ist.
  }
  speichereNeubau(leerNeubau(), lager);
}

// ---------- Sicherung als Datei: Der Browser kann seinen Speicher leeren (Safari nach einigen Wochen ohne
// Besuch, „Browserdaten löschen“). Eine Datei auf dem Gerät übersteht das und zieht mit auf ein neues Gerät.

export const SICHERUNG = 'eulentour-sicherung';

export function sicherungText(daten, jetzt = new Date()) {
  return JSON.stringify({ art: SICHERUNG, gesichert: jetzt.toISOString(), daten });
}

// Liest eine Sicherungsdatei. null, wenn sie nicht von der Eulentour stammt oder kein Kind enthält.
export function leseSicherung(text) {
  try {
    const datei = JSON.parse(text);
    if (datei?.art !== SICHERUNG) return null;
    const daten = pruefeNeubau(datei.daten);
    return daten?.profile.length ? daten : null;
  } catch {
    return null;
  }
}
