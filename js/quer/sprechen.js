// Sprachausgabe: jede Figur mit ihrer Stimme aus js/stimmen.js, alle mit derselben Stimme des Geräts
// (docs/architektur.md). Verbotene Laute kommen nie beim Lautsprecher an.
import { stimmeVon, SPRECHTEMPO, waehleGeraetestimme, waehleSpielerstimme, TONHOEHE_SPIELER, TONHOEHE_EIGENE } from '../stimmen.js';
import { SPIELER } from '../besetzung.js';
import { LAUTE } from '../sprache.js';
import { REGELN } from '../sprachgruppe.js';
import { sprache, SPRACHEN } from '../sprachen.js';

const LAUT_VORN = Object.fromEntries(Object.entries(LAUTE).map(([c, l]) => [c, new RegExp(`(^|[.!?…।]\\s+)(?:${l.join('|')})(?![\\p{L}\\p{M}\\p{N}])[,!.?…।]*\\s*(\\p{L})?`, 'giu')]));
const LAUT_MITTEN = Object.fromEntries(Object.entries(LAUTE).map(([c, l]) => [c, new RegExp(`[,]?\\s*(?<![\\p{L}\\p{M}\\p{N}])(?:${l.join('|')})(?![\\p{L}\\p{M}\\p{N}]),?`, 'giu')]));

// Der Filter für Laute: nimmt sie aus dem Satz und schreibt das nächste Wort groß. Kein Satz im Spiel sollte
// einen enthalten (das prüfen die Tests); der Filter ist das Netz darunter.
export function bereinige(text, code = sprache()) {
  return String(text)
    .replace(LAUT_VORN[code], (_, davor, buchstabe) => davor + (buchstabe ? buchstabe.toUpperCase() : ''))
    .replace(LAUT_MITTEN[code], '')
    .replace(/\s+([,.!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// Was die Sprachausgabe bekommt: ohne Anführungszeichen und Auslassungspunkte.
export const fuerOhr = (text) => bereinige(text).replace(/[„“”"…]/g, '').replace(/\s{2,}/g, ' ').trim();

// So lange dauert ein Satz ungefähr. Ohne Ton wartet die Bühne so lange, damit man ihn lesen kann.
export const dauer = (text) => Math.max(800, text.length * 62 + 400);

export class Sprecher {
  // synth: window.speechSynthesis oder eine Attrappe. tempo: 1 oder 0.03 im schnellen Lauf.
  constructor({ synth = globalThis.speechSynthesis, Aeusserung = globalThis.SpeechSynthesisUtterance, stumm = false, tempo = 1 } = {}) {
    Object.assign(this, { synth, Aeusserung, stumm, tempo, an: true, stimme: undefined, protokoll: [], gruppe: 'mittel', geschlecht: null });
  }

  get hoerbar() {
    return Boolean(this.an && !this.stumm && this.tempo === 1 && this.synth && this.Aeusserung);
  }

  // Die eine Stimme des Geräts in der Sprache des Spiels, einmal je Sitzung und Sprache gewählt.
  geraetestimme() {
    this.stimmen ??= {};
    const code = sprache();
    if (!this.stimmen[code]) this.stimmen[code] = waehleGeraetestimme(this.synth?.getVoices?.() ?? [], code, globalThis.navigator?.languages ?? []);
    return this.stimmen[code];
  }

  // Stimme und Tonhöhe einer Figur. Die Figur des Spielers klingt nach Junge oder Mädchen, wenn das Profil es
  // sagt (js/stimmen.js): mit einer passenden eigenen Stimme des Geräts, sonst über die Tonhöhe.
  klang(figur) {
    const stimme = this.geraetestimme(), { pitch } = stimmeVon(figur), g = this.geschlecht;
    if (figur !== SPIELER || !TONHOEHE_SPIELER[g]) return { stimme, pitch };
    const eigene = waehleSpielerstimme(this.synth?.getVoices?.() ?? [], g, sprache());
    if (eigene && eigene.name !== stimme?.name) return { stimme: eigene, pitch: TONHOEHE_EIGENE[g] };
    return { stimme, pitch: TONHOEHE_SPIELER[g] };
  }

  // Auf manchen Geräten spricht die Ausgabe erst nach einer Berührung: beim Start einmal leer anstoßen.
  wecke() {
    try {
      this.synth?.getVoices?.();
      if (this.hoerbar) this.synth.speak(new this.Aeusserung(''));
    } catch {
      // Keine Sprachausgabe: Das Spiel zeigt die Sätze trotzdem.
    }
  }

  schalte(an) {
    this.an = an;
    if (!an) this.schweige();
  }

  schweige() {
    try {
      this.synth?.cancel?.();
    } catch {
      // nichts zu beenden
    }
  }

  // Spricht den Satz mit der Stimme der Figur. Ohne Figur ist es ein Fehler. Endet, wenn der Satz zu Ende ist.
  // Die Sprachgruppe des Kindes (js/sprachgruppe.js) macht alle Stimmen gleich viel langsamer oder schneller
  // und lässt nach jedem Satz ihre Pause. SPRECHTEMPO macht alle Stimmen schneller, auch das Lesen ohne Ton.
  sprich(figur, text) {
    const regel = REGELN[this.gruppe] ?? REGELN.mittel;
    const rate = Math.round(stimmeVon(figur).rate * regel.tempo * SPRECHTEMPO * 100) / 100;
    const { stimme, pitch } = this.klang(figur);
    const satz = fuerOhr(text);
    this.protokoll.push({ figur, text: satz, pitch, rate });
    if (this.protokoll.length > 200) this.protokoll.shift();
    const ms = dauer(satz) / regel.tempo / SPRECHTEMPO;
    const pause = (regel.pause * this.tempo) / SPRECHTEMPO;
    const weiter = (ok) => () => (pause ? setTimeout(ok, pause) : ok());
    return new Promise((fertigGesprochen) => {
      const ok = weiter(fertigGesprochen);
      if (!this.hoerbar) {
        setTimeout(ok, ms * this.tempo);
        return;
      }
      try {
        const u = new this.Aeusserung(satz);
        u.lang = stimme?.lang ?? SPRACHEN[sprache()].bcp;
        if (stimme) u.voice = stimme;
        u.pitch = pitch;
        u.rate = rate;
        let fertig = false;
        const ende = () => {
          if (!fertig) {
            fertig = true;
            ok();
          }
        };
        u.onend = ende;
        u.onerror = ende;
        setTimeout(ende, ms * 2.4);
        this.synth.cancel();
        this.synth.speak(u);
      } catch {
        setTimeout(ok, ms);
      }
    });
  }
}
