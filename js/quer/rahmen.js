// Der Rahmen um die Bühne (docs/architektur.md): Startseite mit den Kindern (js/quer/startseite.js), drei
// Papierknöpfe, Vollbild, Drehen im Hochformat außer auf Elternseiten und im Heft (css/quer.css) und der Eltern-Blick als Seitenleiste
// (js/quer/elternblick.js).
import { Buehne } from './buehne.js';
import { Sprecher } from './sprechen.js';
import { Wachhalter } from './wachbleiben.js';
import { schalter, takt, zufallMit } from './werkzeug.js';
import { wiese } from './kulissen/wiese.js';
import { picknickstelle } from './kulissen/picknick.js';
import { kreuzungsstelle } from './kulissen/kreuzung.js';
import { teichstelle } from './kulissen/teich.js';
import { bachstelle } from './kulissen/bach.js';
import { spielplatzstelle } from './kulissen/spielplatz.js';
import { kuechenstelle, zimmerstelle } from './kulissen/zuhause.js';
import { baumhausstelle } from './kulissen/baumhaus.js';
import { leererStand, kenntBewegung, merkeBewegung } from '../lernstand.js';
import { SPIELER, TIERE, WAHL, besetze, andere } from '../besetzung.js';
import { ladeNeubau, speichereNeubau, loescheAlles, leerNeubau } from '../speicher.js';
import { nachAlter } from '../einstufung.js';
import { starteSchaetzung } from '../schaetzung.js';
import { inhalt } from '../../inhalt/index.js';
import { schluessel } from '../lernstand.js';
import { neuerTag } from '../tageszustand.js';
import { rollen, gebauteGewaender } from '../weltwahl.js';
import { spieleVorhaben } from '../skript/ablauf.js';
import { GEBAUT, skript, rahmenVon } from '../stationen/index.js';
import { TEICH, BACH, SPIELPLATZ, ZUHAUSE, BAUMHAUS, spieleTagQuer } from './tageslauf.js';
import picknick, { VORHABEN as PICKNICK, SKRIPT as PICKNICK_SKRIPT } from '../stationen/picknick/verlauf.js';
import { gruppeVon } from '../sprachgruppe.js';
import { aendereAlter } from '../profil.js';
import { KINDER_MAX } from '../kinder.js';
import { ALTER, MINUTEN, GESCHLECHT, GESCHLECHT_ELTERN, ZAEHLT_BIS, sauberName, zeigeAuswahl, zeigeAnlegen, zeigeElternStart } from './startseite.js';
import { zeigeEltern, zeichen, nachAenderung } from './elternblick.js';
import { zeigeSperre } from './elternsperre.js';
import { setzeSprache, spracheVon, spracheAusBrowser, SPRACHEN, WAEHLBAR } from '../sprachen.js';
import { text } from '../oberflaeche.js';
import { beobachteZiffern } from './ziffern.js';

// Die Werte des Anlegens stehen bei der Startseite (js/quer/startseite.js); Tests und Stationen lesen sie hier.
export { ALTER, MINUTEN, NAME_LAENGE, GESCHLECHT, GESCHLECHT_ELTERN, sauberName } from './startseite.js';

const SEITE = `<div id="buehne"></div>
<button class="papier" id="ton" aria-pressed="true" aria-label="">${zeichen('<path d="M4 9v6h4l5 4V5L8 9z" fill="#5a3a22"/><path class="an" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="aus" d="M17 9l5 6M22 9l-5 6"/>')}</button>
<button class="papier" id="vollbild" aria-label="">${zeichen('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', 2.6)}</button>
<button class="papier" id="heim" aria-label="">${zeichen('<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M6 10v9.5h4.5V15h3v4.5H18V10"/>')}</button>
<button class="papier" id="elternKnopf" aria-label="">${zeichen('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>')}</button>
<div id="start" hidden></div>
<aside id="eltern" hidden aria-label="Eltern-Blick"></aside>`;

// Was im Hochformat steht: der Eltern-Blick und das Anlegen eines Kindes.
const HOCHKANT = '#eltern:not([hidden]), #start:not([hidden]) .anlegen';

export class Rahmen {
  constructor(dokument = document, ort = location) {
    this.s = schalter(ort.search);
    takt.tempo = this.s.tempo;
    this.zufall = zufallMit(this.s.seed ?? Date.now());
    this.lager = globalThis.localStorage;
    this.daten = ladeNeubau(this.lager);
    this.baueSeite(dokument);
    this.sprecher = new Sprecher({ stumm: this.s.stumm, tempo: this.s.tempo });
    this.wachhalter = new Wachhalter(dokument.defaultView?.navigator, dokument);
    this.buehne = new Buehne(this.$('#buehne'), { sprecher: this.sprecher, geduld: this.s.geduld });
    this.verdrahte();
    this.beobachteLage(dokument);
    beobachteZiffern(this.$('#buehne'));
    this.richteSprache(this.geraetesprache);
  }

  // Die Sprache des Geräts: für die Startseite und als Vorschlag für ein neues Kind. Gewählt wird sie beim
  // Anlegen eines Kindes; vorher gilt die Sprache des Browsers (js/sprachen.js).
  get geraetesprache() {
    const s = this.daten.einstellungen.sprache;
    return WAEHLBAR.includes(s) ? s : spracheAusBrowser(globalThis.navigator?.languages ?? []);
  }

  // Setzt die Sprache für Sprachausgabe, Sätze und Texte (js/sprachen.js) und schreibt die Knöpfe neu.
  richteSprache(code) {
    setzeSprache(code);
    this.wurzel.ownerDocument.documentElement.lang = SPRACHEN[code].bcp.split('-')[0];
    for (const [id, schluessel] of [['#ton', 'ton'], ['#vollbild', 'vollbild'], ['#heim', 'zurStartseite'], ['#elternKnopf', 'elternBlick']]) this.$(id).setAttribute('aria-label', text(schluessel));
    this.$('#szene')?.setAttribute('aria-label', text('szene'));
  }

  // Elternseiten stehen im Hochformat (Klasse hochkant am Rahmen, css/quer.css);
  // alles andere bleibt quer. Im Vollbild hält der Browser, wo er es kann, die passende Lage fest.
  beobachteLage(dokument) {
    const W = dokument.defaultView;
    if (!W?.MutationObserver) return;
    const pruefe = (erstes) => {
      const hoch = Boolean(this.wurzel.querySelector(HOCHKANT));
      if (!erstes && hoch === this.wurzel.classList.contains('hochkant')) return;
      this.wurzel.classList.toggle('hochkant', hoch);
      this.halteLage();
    };
    new W.MutationObserver(() => pruefe(false)).observe(this.wurzel, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
    pruefe(true);
  }

  // Geht nur im Vollbild oder als installierte App; sonst lehnt der Browser ab, und CSS dreht das Bild.
  halteLage() {
    globalThis.screen?.orientation?.lock?.(this.wurzel.classList.contains('hochkant') ? 'portrait' : 'landscape').catch(() => {});
  }

  $(wahl) {
    return this.wurzel.querySelector(wahl);
  }

  // Die Seite ist leer bis auf dieses Gerüst; das Aussehen kommt aus css/quer.css (index.html).
  baueSeite(dokument) {
    this.wurzel = dokument.createElement('div');
    this.wurzel.id = 'quer';
    this.wurzel.innerHTML = SEITE;
    dokument.body.append(this.wurzel);
  }

  verdrahte() {
    this.$('#ton').onclick = (e) => {
      this.sprecher.schalte(!this.sprecher.an);
      e.currentTarget.setAttribute('aria-pressed', String(this.sprecher.an));
    };
    this.$('#vollbild').onclick = () => this.vollbild();
    this.$('#heim').onclick = () => this.heimgehen();
    this.$('#elternKnopf').onclick = () => this.oeffneEltern(this.laeuft ? this.profil : null);
  }

  // Zurück zur Startseite, von überall. Läuft gerade ein Tag, ist alles Gelernte schon
  // gespeichert (sichere nach jeder Antwort); die Seite lädt neu und beginnt auf der Startseite. Der Tag des
  // Kindes geht beim nächsten Tipp auf seine Karte weiter.
  heimgehen() {
    this.$('#eltern').hidden = true;
    if (this.laeuft) {
      this.sichere();
      this.wachhalter.frei();
      return globalThis.location.reload();
    }
    this.elternSpielen = false;
    this.zeigeStart();
  }

  // Vollbild und, wo es geht, die Lage festhalten (halteLage). Wo der Browser es sperrt, sagt ein Hinweis warum.
  async vollbild() {
    const d = document;
    try {
      if (d.fullscreenElement) await d.exitFullscreen();
      else {
        await d.documentElement.requestFullscreen({ navigationUI: 'hide' });
        this.halteLage();
      }
    } catch {
      this.hinweis(text('vollbildGesperrt'));
    }
  }

  hinweis(text) {
    let h = this.$('#hinweis');
    if (!h) {
      h = document.createElement('div');
      h.id = 'hinweis';
      this.wurzel.append(h);
    }
    h.textContent = text;
    h.hidden = false;
    clearTimeout(this.hinweisUhr);
    this.hinweisUhr = setTimeout(() => { h.hidden = true; }, 5000);
  }

  // Das Kind, das gerade gewählt ist: ein Eintrag aus daten.profile (js/kinder.js).
  get profil() {
    return this.daten.profile.includes(this.gewaehlt) ? this.gewaehlt : null;
  }

  // Die Spielzeit des gewählten Kindes in der Eulenwelt.
  get minuten() {
    return this.profil?.minuten ?? this.daten.einstellungen.minuten;
  }

  // Wer gerade spielt: im Elternmodus die Eltern (eigener Stand in daten.eltern), sonst das Kind.
  get aktiv() {
    return this.elternSpielen ? this.daten.eltern : this.profil;
  }

  sichere() {
    speichereNeubau(this.daten, this.lager);
  }

  // Das Kinderzimmer richtet sich nach dem Kind: data-zimmer am Rahmen, den Rest macht css/quer.css. Die Figur
  // des Spielers spricht dazu mit der Stimme eines Jungen oder Mädchens (js/quer/sprechen.js).
  richteZimmer() {
    const g = this.aktiv?.stand?.profil.geschlecht;
    this.sprecher.geschlecht = g ?? null;
    if (g === 'junge') this.wurzel.dataset.zimmer = 'junge';
    else delete this.wurzel.dataset.zimmer;
  }

  // ---------- Start

  // Das Ruhebild hinter dem Start: die Wiese mit Eule und Spieler.
  ruhebild() {
    const b = this.buehne;
    if (this.aktiv?.stand) besetze(this.aktiv.stand.profil.figur);
    this.richteZimmer();
    if (this.s.quer === 'picknick') return b.zeigeStation(picknickstelle());
    if (TEICH[this.s.quer]) return b.zeigeStation(teichstelle(null, this.s.quer === 'T2' ? 'graben' : 'teich'));
    if (BACH[this.s.quer]) return b.zeigeStation(bachstelle());
    if (SPIELPLATZ[this.s.quer]) return b.zeigeStation(spielplatzstelle(null, { form: { S2: 'eis', S3: 'frosch', S4: 'wippe' }[this.s.quer] ?? 'rutsche' }));
    if (ZUHAUSE[this.s.quer]) return b.zeigeStation(this.s.quer === 'H2' ? zimmerstelle() : kuechenstelle());
    if (BAUMHAUS[this.s.quer]) return b.zeigeStation(baumhausstelle());
    if (!this.s.quer) return b.zeigeStation(kreuzungsstelle());
    b.zeigeStation(wiese);
    b.setzeFigur('eule', 'eule');
    b.setzeFigur(SPIELER, 'spieler');
    for (const art of Object.keys(wiese.TABLETTS)) b.stelleVorrat(art, 0);
    b.stelleVorrat('keks', 0);
  }

  // Die Startseite: nur die Kinder und „Eltern“. neu: gleich das Formular zum Anlegen.
  zeigeStart(neu = false) {
    this.richteSprache(this.geraetesprache);
    this.$('#start').hidden = false;
    if (neu) return zeigeAnlegen(this);
    zeigeAuswahl(this);
  }

  // Ein Kind auf der Startseite antippen: Es spielt gleich los.
  waehle(kind) {
    this.gewaehlt = kind;
    this.elternSpielen = false;
    this.ruhebild();
    this.beginne();
  }

  // Ein neues Kind: leerer Lernstand der Version 3, eingestuft nach dem Alter. Es kommt zu den anderen Kindern
  // dazu und ist gleich gewählt.
  // spielsprache: in welcher Sprache die Eule mit dem Kind spricht (js/sprachen.js); sie gilt danach auch als
  // Sprache des Geräts für die Startseite.
  legeAn(name, alter, minuten, tier = 'dino', geschlecht = null, heute = new Date(), zaehltBis = 0, spielsprache = this.geraetesprache) {
    const stand = this.neuerStand(name, alter, tier, geschlecht, heute, spielsprache);
    if (ZAEHLT_BIS.includes(zaehltBis) && zaehltBis) stand.profil.zaehltBis = zaehltBis;
    const kind = { stand, minuten };
    if (this.daten.profile.length >= KINDER_MAX) throw new Error(`Mehr als ${KINDER_MAX} Kinder passen nicht auf ein Gerät.`);
    this.daten.profile.push(kind);
    this.daten.einstellungen.minuten = minuten; // Vorschlag für das nächste Kind
    if (WAEHLBAR.includes(spielsprache)) this.daten.einstellungen.sprache = spielsprache;
    this.gewaehlt = kind;
    this.sichere();
    return stand;
  }

  neuerStand(name, alter, tier, geschlecht, heute = new Date(), spielsprache = 'de') {
    const stand = leererStand(name, { alter, tier, angelegt: heute.toISOString().slice(0, 10) });
    if (GESCHLECHT[geschlecht]) stand.profil.geschlecht = geschlecht;
    if (spielsprache !== 'de' && WAEHLBAR.includes(spielsprache)) stand.profil.spielsprache = spielsprache;
    nachAlter(inhalt, stand, alter);
    starteSchaetzung(stand, alter, heute.getTime());
    return stand;
  }

  // ---------- Elternmodus: Eltern spielen selbst, zum Ausprobieren

  zeigeElternStart(neu) {
    return zeigeElternStart(this, neu);
  }

  // Ein eigener Stand für die Eltern, getrennt vom Kind (daten.eltern). alter stuft nur die Aufgaben ein;
  // die Sprache ist immer die ab sechs Jahren. Das Geschlecht wirkt wie beim Kind auf Stimme und Kinderzimmer.
  legeElternAn(name, alter = 6, tier = 'dino', geschlecht = null, heute = new Date(), spielsprache = this.geraetesprache) {
    const stand = leererStand(name, { alter, tier, angelegt: heute.toISOString().slice(0, 10) });
    if (GESCHLECHT_ELTERN[geschlecht]) stand.profil.geschlecht = geschlecht;
    if (spielsprache !== 'de' && WAEHLBAR.includes(spielsprache)) stand.profil.spielsprache = spielsprache;
    stand.profil.sprache = 'schule';
    stand.profil.eltern = true;
    nachAlter(inhalt, stand, alter);
    starteSchaetzung(stand, alter, heute.getTime());
    this.daten.eltern = { stand };
    this.sichere();
    return stand;
  }

  // Eltern spielen: Ein beendeter Tag beginnt neu, damit es keine Grenze gibt.
  spieleAlsEltern() {
    this.elternSpielen = true;
    const stand = this.daten.eltern.stand;
    stand.profil.sprache = 'schule';
    if (stand.tag?.beendet) stand.tag = null;
    this.sichere();
    this.beginne();
  }

  beginne() {
    this.richteSprache(spracheVon(this.aktiv.stand));
    this.$('#start').hidden = true;
    besetze(this.aktiv.stand.profil.figur);
    this.richteZimmer();
    this.sprecher.gruppe = gruppeVon(this.aktiv.stand);
    this.sprecher.wecke();
    this.wachhalter.wach();
    this.laeuft = true;
    // Erst zeigen: Beim ersten Tippen und Ziehen eines Kindes zeigt die Hand die Bewegung sofort (js/quer/eingabe.js).
    const stand = this.aktiv.stand;
    this.buehne.eingabe.neueBewegung = (art) => {
      if (kenntBewegung(stand, art)) return false;
      merkeBewegung(stand, art);
      this.sichere();
      return true;
    };
    // Bis der ganze Tag gebaut ist (Paket Q5), spielt ?quer=<Vorhaben> einen einzelnen Besuch.
    if (GEBAUT.has(this.s.quer)) this.spieleEinzeln(this.s.quer).catch((fehler) => this.hinweis(fehler.message));
    if (this.s.quer === 'picknick') this.spielePicknick().catch((fehler) => this.hinweis(fehler.message));
    const verlauf = TEICH[this.s.quer] ?? BACH[this.s.quer] ?? SPIELPLATZ[this.s.quer] ?? ZUHAUSE[this.s.quer] ?? BAUMHAUS[this.s.quer];
    if (verlauf) this.spieleVerlauf(this.s.quer, verlauf).catch((fehler) => this.hinweis(fehler.message));
    if (!this.s.quer) this.spieleTag().catch((fehler) => this.hinweis(fehler.message));
  }

  // Der ganze Tag (Paket Q5): Kreuzung, Wegwahl, Stationen, bis die Eule müde ist oder der Spieler heimgeht.
  // Bleibt der Tag offen, weil lange nichts kam, geht er mit Weiter am Wegweiser weiter.
  async spieleTag() {
    const stand = this.aktiv.stand, frei = Boolean(this.elternSpielen);
    for (;;) {
      this.ergebnis = null;
      const ende = await spieleTagQuer({ inhalt, stand, buehne: this.buehne, minuten: this.minuten, frei, sichere: () => this.sichere(), zufall: this.zufall });
      this.ergebnis = { ende };
      this.buehne.stille();
      if (ende === 'heim' || ende === 'muede') break;
      if (!(await this.buehne.weiter({ ms: 3600000, ruft: 4000 }))) break;
      this.buehne.raeumeAntworten();
    }
    this.laeuft = false;
    if (frei) this.zeigeElternEnde();
    else this.zeigeBisMorgen();
  }

  // Im Elternmodus endet nur die Runde: Mit einem Knopf geht es sofort weiter.
  zeigeElternEnde() {
    this.wachhalter.frei();
    const start = this.$('#start');
    start.hidden = false;
    start.innerHTML = `<div class="tafel"><h1>${text('rundeZuEnde')}</h1><p>${text('weiterspielen')}</p>
      <button class="gross" id="nochmal">${text('nochEineRunde')}</button><button class="klein" id="zurueck">${text('zurueckZumStart')}</button></div>`;
    start.querySelector('#nochmal').onclick = () => this.spieleAlsEltern();
    start.querySelector('#zurueck').onclick = () => {
      this.elternSpielen = false;
      this.ruhebild();
      this.zeigeStart();
    };
  }

  // Der Tag ist zu Ende. Für Eltern steht klein darunter, wie es heute noch einmal losgeht.
  zeigeBisMorgen() {
    this.wachhalter.frei();
    const start = this.$('#start');
    start.hidden = false;
    start.innerHTML = `<div class="tafel"><h1>${text('bisMorgen')}</h1><p>${text('euleSchlaeft')}</p>
      <button class="gross" id="startseite">${text('zurStartseite')}</button><button class="klein" id="nochmal">${text('nochmalEltern')}</button></div>`;
    start.querySelector('#startseite').onclick = () => this.zeigeStart();
    start.querySelector('#nochmal').onclick = () => {
      this.profil.stand.tag = null;
      this.sichere();
      this.beginne();
    };
  }

  // Das Picknick nach dem freigegebenen Verlauf (Abschnitt 13), ein Besuch nach dem anderen. Höchstens ein
  // Gast, in einem von vier Besuchen keiner. ?gaeste=0 und ?gaeste=1 legen es fest.
  async spielePicknick() {
    const stand = this.aktiv.stand;
    for (this.besuche = 0; this.laeuft; this.besuche += 1) {
      const tag = neuerTag(stand, Date.now(), this.zufall);
      const allein = this.s.ohneGast || (!this.s.gaeste && !this.s.gast && this.zufall() < 0.25);
      const gaeste = allein ? [] : this.gast(tag);
      // Die Auswahl der Welt sagt, welche Schritte heute dran sind; Teil 6 zieht die passenden Gespräche vor.
      const gebaut = new Set([...GEBAUT, PICKNICK.id]);
      const r = this.rollenFuer(PICKNICK, stand, tag, gebaut); // ?stelle=PK.zehner gilt auch hier
      this.ergebnis = await spieleVorhaben({
        inhalt, stand, tag, vorhaben: PICKNICK, rollen: { ...r, raum: 10 }, lauf: { anlass: 0, gaeste }, buehne: this.buehne, skript: PICKNICK_SKRIPT, rahmen: picknick,
        sichere: () => this.sichere(), jetzt: () => Date.now(), zufall: this.zufall, gebaut: gebauteGewaender(inhalt, gebaut), streng: false,
      });
      this.buehne.stille();
      if (!(await this.buehne.weiter({ ms: 600000, ruft: 4000 }))) break;
      this.buehne.raeumeAntworten();
    }
    this.laeuft = false;
  }

  // Ein Besuch nach einem freigegebenen Verlauf allein, zum Ausprobieren: ?quer=T1, ?quer=T2, ?quer=W1, ?quer=S1 bis ?quer=S4. Mit
  // ?stelle=T1.landen&frage=Z16·Vo gehört genau dieser Schritt in dieser Variante dem Spieler.
  async spieleVerlauf(id, { rahmen, skript: sk }) {
    const vorhaben = inhalt.vorhaben[id], stand = this.aktiv.stand;
    for (this.besuche = 0; this.laeuft; this.besuche += 1) {
      const tag = neuerTag(stand, Date.now(), this.zufall), gebaut = new Set([...GEBAUT, id]);
      // Ein Vorhaben, das einen Gast braucht (die Wippe), bekommt immer einen.
      const braucht = (vorhaben.gaeste?.[0] ?? 0) > 0, allein = !braucht && (this.s.ohneGast || (!this.s.gaeste && !this.s.gast && this.zufall() < 0.25));
      const da = allein ? [] : this.gast(tag), gaeste = braucht && !da.length ? andere().slice(0, 1) : da;
      const r = this.rollenFuer(vorhaben, stand, tag, gebaut);
      this.ergebnis = await spieleVorhaben({
        inhalt, stand, tag, vorhaben, rollen: r, lauf: { anlass: 0, gaeste, spiel: this.s.spiel }, buehne: this.buehne, skript: sk, rahmen,
        sichere: () => this.sichere(), jetzt: () => Date.now(), zufall: this.zufall, gebaut: gebauteGewaender(inhalt, gebaut), streng: false,
      });
      this.buehne.stille();
      if (!(await this.buehne.weiter({ ms: 600000, ruft: 4000 }))) break;
      this.buehne.raeumeAntworten();
    }
    this.laeuft = false;
  }

  // Der Gast eines einzelnen Besuchs. ?gast=frosch legt ihn zum Ausprobieren fest.
  gast(tag) {
    const fest = this.s.gast;
    return TIERE[fest] && fest !== this.aktiv.stand.profil.figur ? [fest] : tag.gaeste.slice(0, 1);
  }

  // Die Rollen eines Besuchs: wie im ganzen Spiel aus dem Lernstand. Mit ?stelle=P1.becher&frage=Z8·Pr
  // gehört genau dieser Schritt in dieser Variante dem Spieler, zum Ausprobieren jeder Stelle.
  rollenFuer(vorhaben, stand, tag, gebaut = GEBAUT) {
    const r = rollen(inhalt, stand, tag, vorhaben, { zufall: this.zufall, gebaut });
    const schritt = vorhaben.schritte.find((x) => x.id === this.s.stelle);
    if (!schritt) return r;
    stand.profil.eingestuft = true; // wer eine Stelle ausprobiert, überspringt den Vorspann der Einstufung
    const frage = schritt.fragen.includes(this.s.frage) ? this.s.frage : schritt.fragen[0];
    const [id, perspektive] = frage.split('·'), f = inhalt.faehigkeit[id];
    const eigen = {
      id: schritt.id, wer: 'kind', frage, key: schluessel(id, f.zahlenraeume.includes(r.raum) ? r.raum : null), art: 'neu',
      vormachen: false, fehlerDerEule: perspektive === 'Pr' && this.zufall() < 0.5,
    };
    return { ...r, schritte: [...r.schritte.filter((x) => x.id !== schritt.id).map((x) => ({ ...x, wer: 'eule' })), eigen] };
  }

  // Ein einzelner Besuch, danach Weiter für den nächsten. Jeder Besuch ist für sich ein neuer Tag.
  async spieleEinzeln(id) {
    const vorhaben = inhalt.vorhaben[id], stand = this.aktiv.stand;
    for (this.besuche = 0; this.laeuft; this.besuche += 1) {
      const tag = neuerTag(stand, Date.now(), this.zufall);
      const r = this.rollenFuer(vorhaben, stand, tag);
      // ?gaeste=2 zum Ausprobieren: so viele Gäste, und der Zahlenraum reicht dafür.
      const mehr = this.s.gaeste ? WAHL.filter((g) => g !== stand.profil.figur && !tag.gaeste.includes(g)) : [];
      const gaeste = this.s.gaeste ? [...tag.gaeste, ...mehr].slice(0, this.s.gaeste) : tag.gaeste;
      const lauf = { anlass: Math.floor(this.zufall() * (vorhaben.anlass?.length ?? 1)), gaeste, raum: Math.max(r.raum, this.s.gaeste ? gaeste.length + 2 : 0) };
      this.ergebnis = await spieleVorhaben({
        inhalt, stand, tag, vorhaben, rollen: { ...r, raum: lauf.raum }, lauf, buehne: this.buehne, skript: skript(id), rahmen: rahmenVon(vorhaben.platz),
        sichere: () => this.sichere(), jetzt: () => Date.now(), zufall: this.zufall, gebaut: gebauteGewaender(inhalt, GEBAUT), streng: false,
      });
      this.buehne.stille();
      if (!(await this.buehne.weiter({ ms: 600000, ruft: 4000 }))) break;
      this.buehne.raeumeAntworten();
    }
    this.laeuft = false;
  }

  // ---------- Eltern-Blick (js/quer/elternblick.js)

  // kind null: alle Kinder; sonst die Seite dieses Kindes.
  zeigeEltern(kind = null, bearbeiten = false, reiter = null) {
    return zeigeEltern(this, kind, bearbeiten, reiter);
  }

  // Der Weg von außen in den Eltern-Blick (Karte „Eltern“, Papierknopf): erst die Elternsperre.
  oeffneEltern(kind = null) {
    return zeigeSperre(this, () => zeigeEltern(this, kind), zeichen);
  }

  // Ein anderes Tier für ein Kind. Der Lernstand bleibt. War das Tier heute Gast, kommt heute keiner mehr mit.
  waehleTier(kind, tier) {
    const stand = kind?.stand;
    if (!stand || !TIERE[tier] || tier === stand.profil.figur) return;
    stand.profil.figur = tier;
    if (!this.elternSpielen && kind === this.profil) besetze(tier);
    if (stand.tag?.gaeste) stand.tag.gaeste = stand.tag.gaeste.filter((g) => g !== tier);
  }

  // Das Profil eines Kindes ändern (Eltern-Blick, „Profil bearbeiten“). Nur was sich ändert, wird angefasst.
  // Das Alter rückt Sprache und Startwerte nach (js/profil.js); was das Kind selbst gezeigt hat, bleibt.
  // Der Starthinweis (zaehltBis, 0 nimmt ihn weg) gilt nur, solange die Eule noch nicht nachgeprüft hat (A59).
  aendereProfil(kind, { name, alter, minuten, geschlecht, tier, zaehltBis, spielsprache } = {}) {
    if (!this.daten.profile.includes(kind)) return null;
    const sauber = sauberName(name ?? ''), p = kind.stand.profil;
    if (MINUTEN.includes(minuten)) kind.minuten = minuten;
    if (sauber) p.name = sauber;
    if (ALTER.includes(alter) && alter !== p.alter) aendereAlter(inhalt, kind.stand, alter);
    if (GESCHLECHT[geschlecht]) p.geschlecht = geschlecht;
    if (WAEHLBAR.includes(spielsprache)) {
      if (spielsprache === 'de') delete p.spielsprache;
      else p.spielsprache = spielsprache;
    }
    if (tier) this.waehleTier(kind, tier);
    if (ZAEHLT_BIS.includes(zaehltBis)) {
      if (zaehltBis) p.zaehltBis = zaehltBis;
      else delete p.zaehltBis;
    }
    if (kind === this.profil && !this.elternSpielen) {
      this.sprecher.gruppe = gruppeVon(kind.stand);
      this.richteZimmer();
    }
    this.sichere();
    nachAenderung(this);
    return kind;
  }

  // Der Lernstand beginnt neu wie beim Anlegen; Name, Alter, Tier, Geschlecht und Spielzeit bleiben.
  setzeZurueck(kind, heute = new Date()) {
    if (!this.daten.profile.includes(kind)) return null;
    const p = kind.stand.profil;
    kind.stand = this.neuerStand(p.name, p.alter, p.figur, p.geschlecht, heute, spracheVon(kind.stand));
    this.sichere();
    nachAenderung(this);
    return kind.stand;
  }

  // Ein Kind vom Gerät entfernen. Die anderen bleiben.
  loescheKind(kind) {
    this.daten.profile = this.daten.profile.filter((k) => k !== kind);
    if (this.gewaehlt === kind) this.gewaehlt = null;
    this.sichere();
    nachAenderung(this);
  }

  // Konto löschen: Der Speicher ist danach leer, auch der Spielstand der Eltern und die Einstellungen.
  loescheKonto() {
    loescheAlles(this.lager);
    this.daten = leerNeubau();
    this.gewaehlt = null;
    this.elternSpielen = false;
  }

  // Eine geladene Sicherung ersetzt alles. Danach kommt die Startseite mit den Kindern aus der Sicherung.
  ersetzeDaten(daten) {
    this.daten = daten;
    this.gewaehlt = null;
    this.elternSpielen = false;
    this.sichere();
    if (!this.laeuft) this.zeigeStart();
  }
}

export async function starte() {
  const r = new Rahmen();
  if ('serviceWorker' in navigator && !new URLSearchParams(location.search).has('ohnevorrat')) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (r.s.schnell || r.s.quer === 'buehne' || r.s.stelle) globalThis.eulentour = r;
  if (r.s.quer === 'buehne') {
    const { Schaukasten } = await import('./schaukasten.js');
    r.$('#heim').hidden = true; // der Schaukasten hat dort seinen eigenen Knopf
    r.schau = new Schaukasten(r);
    return r;
  }
  r.ruhebild();
  r.zeigeStart();
  return r;
}
