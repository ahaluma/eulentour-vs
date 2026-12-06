# Stationen

Wie jeder Besuch abläuft, Station für Station. Abgeleitet aus `js/stationen/` und `inhalt/welt.js`. Jeder Besuch hat einen festen Anfangszustand, Teile in fester Reihenfolge und einen festen Endzustand; die Funktion `ende(lage)` jeder Station prüft im Test, dass am Ende nichts herumliegt. Jeder Teil hat mehrere Fassungen, und dieselbe kommt nie zweimal hintereinander.

Zu jedem Vorhaben gehört ein Satz für Eltern („Warum ist das Mathe?“) und ein Vorschlag für den Alltag; beide stehen unter `eltern` in `inhalt/welt.js`. Der Eltern-Blick zeigt sie unter „Für den Alltag“, passend zu dem, was das Kind gerade übt (`alltagsTipp` in `js/uebersicht.js`, siehe [Elternbereich](eltern.md#alle-kinder)).

Gemeinsam für alle Stationen:

- Wer ankommt und geht, grüßt mit seinem eigenen Wort ([Spielwelt](spielwelt.md#wechselnde-grüße-und-das-begrüßungs-rätsel)). Höchstens einmal am Tag fällt dabei jemandem ein geliehenes Wort auf, später ein Muster; erst danach kommt das Begrüßungs-Rätsel.
- Das Kind wird je Besuch meist zwei- bis dreimal gefragt. Folgefragen zählen nicht mit.
- Gehört ein Schritt nicht dem Kind, macht ihn die Eule oder er wird zum Gespräch zwischen Eule und Gast. Ist ein Gast da, übernimmt er Sätze der Eule, bis beide etwa gleich viel reden.
- Schätzen (Z22) und was zuerst, was dann kommt (G6) spielt eine Station ebenso nur, wenn die Auswahl dem Kind den Schritt heute gibt. Erst vermutet das Kind, dann wird geprüft: Nach dem Schätzen zählt die Eule nach, nach der Reihenfolge zeigt sie die drei Schritte der Reihe nach. Code: `js/stationen/vorschule.js`.
- Szenen zum Stoff der ersten Klasse (Zahlen bis 20, Symmetrie, Körper, Wege, Geld, Uhr, Strichliste, Zufall, Gruppen) spielt eine Station nur, wenn die Auswahl dem Kind den Schritt heute gibt. Sonst läuft die Station wie immer. Code: `js/stationen/erstklasse*.js`.

## Kreuzung: K1 „Wer kommt mit?“

Code: `js/stationen/kreuzung/` (Szenen, Wegweiser, K1).

- **Anfang:** die leere Kreuzung, der Gast des Tages sitzt auf der Bank, Eule und Spieler kommen von links.
- **Ablauf:** ankommen und begrüßen; zählen, wie viele heute da sind (Z6·Er); jemand kommt vorbei und fragt nach dem Weg (Z9, Z16); die Eule zählt und verzählt sich vielleicht (Z3·Pr, Z4·Pr); wer vorbeikam, geht wieder, und zwar dorthin, wonach er gefragt hat (Z17 als Umkehrung: „Dann sind wir wieder so viele wie vorher“); das Kind zeigt den Weg nach links oder rechts (R3·An).
- **Ende:** Eule, Spieler und Gast stehen vor dem Wegweiser.
- **Am ersten Morgen** erzählt die Eule nach der Begrüßung einmal die Nestgeschichte ([Sprache](sprache.md#warum-die-eule-nachprüft)).
- **Ohne K1** begrüßt die Eule den Morgen kurz. Zwischen den Vorhaben zeigt der Wegweiser die Schilder; Plätze ohne gebautes Vorhaben sind grau. Hier sind auch die müde Eule, der Heimweg und die Einladung ins Baumhaus zu Hause.

## Picknickwiese: PK „Picknick“

Code: `js/stationen/picknick/verlauf.js`, `besuch.js`, `gespraech.js`, `teile/`.

- **Anfang:** leere Wiese mit Baum und Mülleimer. Alle warten links außerhalb des Bildes, jeder mit Rucksack, die Eule mit dem Korb, einer mit der gerollten Decke. Höchstens ein Gast.
- **Teile:** ankommen und Platz finden, Decke ausbreiten (weite Ansicht), auspacken, Saft einschenken, Tablett füllen und jedem ein Papiertuch (nahe Ansicht), **erste Frage** „Wie viele sind das?“ (10 bis 20 Stück, für Zehner bündeln 11 bis 19), **freies Verteilen** (das Kind zieht Stücke auf die Teller, es gibt keine falsche Verteilung), **Gespräch über die Verteilung**, einigen und essen, aufräumen, weitergehen.
- **Schätzen** (Z22, statt der ersten Frage): Gehört dem Kind heute das Schätzen, liegen ungefähr zehn (9 bis 12) oder ungefähr zwanzig (17 bis 20) Stück auf dem Tablett. „Bevor wir zählen, schätzen wir.“ Das Kind wählt fünf, zehn oder zwanzig, oder der Gast schätzt und das Kind prüft. Danach zählt die Eule nach.
- **Gespräche** (Teil 6) wählt das Spiel nach jedem Gespräch neu, passend zur Lage (gleich viele oder nicht, Rest oder nicht): wie viele auf einem Teller (`PK.teller`), wie viele noch auf dem Tablett (`PK.rest`), wer mehr hat (`PK.mehr`), einer bekommt etwas dazu (`PK.geben`), anders gelegt und doch gleich viele (`PK.gleich`), gerecht teilen und Rest (`PK.gerecht`). Fragen gehen an das Kind, an die ganze Runde (antwortet das Kind nicht, antwortet der Gast) oder die Figur des Spielers fragt den Gast. Kein Stück kommt dazu oder geht verloren.
- **Essen:** eine von sieben Sorten: Kekse, Weintrauben, Erdbeeren, Kirschen, Heidelbeeren, Apfelstücke oder Mandarinenstücke, nie dieselbe wie bei einem der zwei Besuche davor (`ESSEN` in `besuch.js`). Ablauf, Fragen und Gespräche sind bei jeder Sorte gleich; „einen“, „eine“ oder „eins“ richtet sich nach dem Essen. Wer isst, wischt sich mit dem Papiertuch ab.
- **Ende:** Die Wiese ist leer wie am Anfang, die Tücher sind im Mülleimer. Geht der Gast danach heim, sind Eule und Spieler allein.

### Ältere Picknick-Vorhaben (nur einzeln)

P1 „Decken für alle“ und die Keks-Vorhaben P2a bis P2d haben Skripte im älteren Format (Rahmen mit Lagen, die ein Skript ersetzt; `js/stationen/picknick/rahmen.js`, `P1.js`, `P2a.js` bis `P2d.js`, `kekse.js`). Sie laufen nicht im Tag, nur unter `?quer=P1` usw. In P2a steckt die frühere Einstufung als Vorspann (drei, fünf, acht Kekse geben; wer hat mehr).

## Bach: W1 „Brücke bauen“

Code: `js/stationen/bach/` (W1, Boden, Geländer, Treppe).

- **Anlass:** Das Hochwasser hat ein Stück der Brücke mitgenommen. Die Brücke ist kaputt, wenn W1 für das Kind etwas bietet und P5 heute nicht lief; sonst gehen alle ohne Halt hinüber.
- **Je Besuch ist ein Teil kaputt**: der Teil, in dem ein Schritt dem Kind gehört, möglichst nicht derselbe wie beim letzten Mal (`stand.welt.bach`).
  - *Boden*: Bretter fehlen. Messen, wie viele Bretter die Lücke lang ist (G5), das passende Brett wählen (G1), dazulegen und weiterzählen (Z18), auf der fertigen Brücke Stellen vergleichen (Z10), die lange Brücke zählen (Z21).
  - *Geländer*: Latten fehlen. Eine von neun Fassungen nach Lernstand: sortieren (M1), nach Bauplan nachlegen (M2), fortsetzen (M3, M5), Lücke oder Fehler finden (M4), mit anderen Farben übertragen (M6), das Stück finden, das sich wiederholt (M7), nach Formen (R4), aus zwei Teilen (R5), gedreht (R6), mit Punkten oder Ziffern (Z13, Z20), die dritte Latte wackelt (Z11).
  - *Treppe*: Die vier Pfosten kommen der Höhe nach an ihren Platz (G2).
- **Arbeitsteilung:** Auf der Brücke arbeitet die Eule, denn sie kann fliegen; der Gast holt die Teile aus der Kiste.
- **Ende:** Die Brücke ist ganz, die Kiste zu, alle sind hinübergegangen.

## Spielplatz

Code: `js/stationen/spielplatz/`. Je Besuch zwei bis drei Vorhaben nacheinander; nach dem letzten geht es über die Brücke zurück. Spielplatzkinder sind Nebenfiguren.

### S1 „Anstellen“ (Rutsche)

- Drei oder vier Spielplatzkinder stehen schon an. Die Gruppe stellt sich hinten an, die Eule gleich nach dem Spieler, und fragt von ihrem Platz aus.
- Fragen: wer ist der Erste, wer vor mir (Z11); an die dritte Stelle stellen (Z11·Ma); die Schlange rückt zusammen, sind es noch gleich viele (Z7); Kinder kommen und gehen (Z16, Z17); wer steht vor dir, hinter dir, zwischen wem (R2). Erste Klasse: Schmetterlinge am Zaun (E7), was rollt die Rutsche hinunter (E8), Strichliste fürs Rutschen (E12).
- Alle rutschen, auch die Eule.

### S2 „Eisstand“

- Der Eiswagen kommt; der Verkäufer ist der Bär (ist er Spieler oder Gast, der Igel, sonst der Fuchs). Lange Schlange ohne Nummern, aber nie alle Tiere: Mit Spieler, Gast und Verkäufer sind es jedes Mal fünf bis neun, mit der Eule höchstens zehn Figuren. Fragen nach Stufe: wer ist der Erste, der Letzte, wie viele vor uns (Z11).
- Bestellen: jeder wählt seine Sorte (offen); die Eule erklärt dabei nichts, sie nennt nur ihre eigene Sorte, Waffeln für alle (Z5), Kugeln gerecht verteilen (Z12), wie viele Kugeln mehr (Z19). Auf der Bank essen.
- Die kaputte Kette (M3 bis M5): Vorn am Kasten hängt eine Kette aus roten, gelben und blauen Ringen in einem Muster, und sie ist kaputt. Wenn die Gruppe vorn ist, sagt der Verkäufer: „Wer sie repariert, bekommt zwei Eis.“ (so viele, wie Spieler, Gast und Eule zusammen sind). Die Eule nimmt immer an: „Das machen wir.“ Die Ansicht kommt nah an die Kette heran. Kurz, mit zwei Stücken: Welcher Ring kommt als nächster? (M3). Lang, mit drei Stücken: Welcher kommt als nächster (M5), welcher gehört in die Lücke (M4, der Spieler zieht ihn hinein), welcher ist vertauscht (M4, der Verkäufer hat schon geflickt). Passt es nicht, spricht der Verkäufer das Muster und hängt den passenden Ring ein. Danach ist das Eis geschenkt, auch wenn das Kind nicht geantwortet hat: Die Gruppe hat zusammen repariert. Dann wird nicht bezahlt (E10). Die Kette fährt am Ende mit dem Wagen weiter.
- Erste Klasse: Verdoppeln, gerade und ungerade, Gruppen, Aufteilen, Rest (E5, E6, E14 bis E16), bezahlen (E10), Kaugummiglas: sicher, möglich, unmöglich (E13).
- Ende: Alle haben ihr Eis gegessen, Servietten im Mülleimer, der Wagen fährt weiter.

### S3 „Froschteich“

- Ein kleiner Teich am Rand des Spielplatzes. Auf jeder Seerose steht eine Zahl von 0 bis 10. Das Froschbaby kennt die Zahlen noch nicht und wohnt auf der Zehn bei seiner Mama. Es heißt jedes Mal anders; die Eule tut, als wüsste sie es genau, die anderen zweifeln erst und vermuten dann ein Muster ([Froschbaby](spielwelt.md#das-froschbaby)).
- Stufe 1 (Vorschule): eine Zahl finden und lesen (Z20), der Reihe nach zählen (Z3), größer und kleiner (Z10), ein Blatt deckt eine Zahl zu (Z18). Stufe 2 (erste Klasse): Sprünge nach vorne und zurück vorhersagen oder prüfen (Z10, Z17), wie viele Sprünge zur Fliege (Z15), bis zur Zehn (E2), Steine am Ufer bis 20 (E3, E4). Keine Rechenzeichen: „drei Blätter nach vorne“.
- Ende: Pip taucht mit seiner Mama ab.

### S4 „Wippe und Sandkasten“

- Braucht einen Gast; kommt der Spieler ohne, lädt der Besuch einen dazu.
- Wippen: wer ist schwerer, welche Seite geht runter (G3); die Wippe kippt nach der festen Gewichtsreihe, die Eule setzt sich auf die leichte Seite, dann wippt es kurz. Messlatte: groß genug für die Rutsche (G1); die Eule sitzt oben auf der Latte.
- Sandkasten: Die Ansicht fährt nah heran, die Eule sitzt auf ihrem Pfosten links vom Sandkasten. Eimer und Form sind durchsichtig, man sieht, wie hoch der Sand steht; die Form hat einen Strich für jedes Teil. Der kleine Eimer füllt ein Teil, der große zwei (Form mit vier Teilen). Je Besuch eine von drei Fragen zum Inhalt (G4):
  - **Welcher Eimer ist schneller?** Der Gast füllt die Form mit dem Eimer, den das Kind zeigt; die Eule zählt mit.
  - **Wie oft noch?** Der kleine Eimer schüttet einmal, ein Teil ist voll. Wie oft muss er noch schütten (drei)?
  - **Wie oft passt der kleine in den großen?** Der Gast schüttet den kleinen Eimer einmal in den großen; der große fasst zwei, drei oder vier kleine. Danach füllt der große die Form, die ebenso viele Teile hat, auf einmal.
- Aus der vollen Form werden vier oder sechs Sandkuchen, die der Gast verteilt (Z12). Wird das Kind weder zu den Eimern noch zu den Kuchen gefragt, geht niemand in den Sand. Ohne Eimerfrage füllt der Gast die Form still.
- Keine Frage ohne Folge: Die freie Frage „Was möchtest du im Sand bauen?“ ist weggefallen.
- Erste Klasse: Turm aus Klötzen (E8), Käfer auf Trittsteinen (E9).
- Ende: Wippe waagrecht, Eimer und Form leer an ihrem Platz, die Sandkuchen bleiben stehen.

## Teich

Code: `js/stationen/teich/`. Die Gruppe kommt von rechts; die Figuren stehen oben am Ufer, das Wasser liegt vor ihnen, eine Landzunge teilt zwei Buchten.

### T1 „Enten füttern“

- **Teile:** ankommen, erste Frage (wie viele Enten, Z6, Z4), reicht das Brot (Z5, Z8, Z19; Folgefrage: wie viele Stücke fehlen), füttern, zuschauen, weggehen.
- **Zuschauen:** Zwei- oder dreimal geschieht etwas auf dem Wasser, zuerst das, dessen Schritt dem Kind gehört: Enten tauchen auf und unter (Z2), landen oder fliegen weg (Z16, Z17), schwimmen hinter das Schilf (Z15), verteilen sich auf zwei Buchten (Z1, Z12, Z14), Küken schwimmen hinter der Mama (Z11) und auseinander (Z7), eine große Schar landet (Z21). Es bleiben immer mindestens zwei Enten, und es werden nie mehr, als der Zahlenraum erlaubt.
- **Schätzen** (Z22): Eine Schar Enten landet in beiden Buchten, ungefähr fünf, zehn oder zwanzig. Wie viele sind das ungefähr (Er)? Ungefähr fünf oder zehn sind da, noch einmal so viele kommen: wie viele dann (Vo)? Jemand schätzt, stimmt das (Pr)? Die Eule zählt nach, dann fliegt die Schar weiter.
- **Erste Klasse:** Strichliste (E12), Schmetterlinge (E7), Gruppen und Rest (E5, E6, E14 bis E16).
- **Ende:** Die Enten schwimmen wieder draußen, Brotbrett und Tüte sind weg.

### T2 „Über den Graben“

- Der Weg endet am Graben. Drei Bretter liegen auf dem Stapel: der Länge nach legen (G2), das passende hinüberlegen (G1), wie viele Schritte breit (G5). Jede Figur braucht eine andere Zahl Schritte über das Brett.
- Erste Klasse: Zahlensteine 11 bis 20 drüben (E3, E4), Käfer (E9).
- Nach T2 bleibt das längste Brett liegen; beim nächsten Besuch liegen die Bretter wieder auf dem Stapel, und jemand sagt: „Jemand hat die Bretter aufgeräumt.“

## Zuhause

Code: `js/stationen/zuhause/`. Das Zuhause ist das Haus des Spielers („Komm, wir spielen bei mir zu Hause.“). Ein oder zwei Vorhaben je Besuch: erst aufräumen, dann backen, das Essen immer zuletzt. Am Ende fragt die Eule: „Gehen wir noch einmal raus?“ Das Kinderzimmer sieht nach dem Geschlecht im Profil anders aus (Schloss oder Ritterburg, Wandfarbe); ohne Angabe gilt die Mädchen-Einrichtung.

### H3 „Eier für den Kuchen“ (Kuchen backen)

- **Angefangen** (gleich nach dem Hereinkommen): Der Spieler hat schon mit dem Teig angefangen. Mehl, Zucker, Butter und Salz liegen sichtbar in der Schüssel, es fehlen nur die Eier. So ist das Rezept vollständig, und Eier holen ist der erste Schritt, der noch fehlt.

- **Was zuerst, was dann** (G6, gleich nach dem Händewaschen): Eierkarton, Schüssel und Ofen. Was machen wir zuerst (Er)? Die Eier holen wir zuerst, was kommt als Nächstes (Vo)? Jemand sagt die Reihenfolge, manchmal vertauscht (Pr). Danach zeigt die Eule: Zuerst holen wir die Eier, dann rühren wir den Teig, zum Schluss backt der Kuchen im Ofen.
- Hereinkommen, Hände waschen, Eier nach dem Rezept holen (Z5, Z20), wie viele noch im Karton (Z6, Z13), zwei in die Schüssel (Z17), reichen die Eier (Z8; Folgefrage: wie viele fehlen), ein neuer Karton (Z16), Eier aus zwei Kartons (Z14, auch als Tauschaufgabe ohne Zeichen), alle zählen (Z21), was ist schwerer zu tragen (G3; die Schüssel ist dann schon an der Spüle, auf dem Tisch liegen nur Rezept und Eierkarton).
- Erste Klasse: ein voller und ein halber Karton (E1), wie viele bis voll (E2), der Kuchen braucht eine Stunde (E11).
- Der Kuchen kommt in den Ofen und wieder heraus. Folgt das Essen, bleiben alle da.

### H1 „Essen zu Hause“

- **Was zuerst, was dann** (G6, vor dem Tischdecken): Spüle, Teller im Schrank und das Essen. Hände waschen, Tisch decken, essen; gefragt wie bei H3.
- Hereinkommen, Hände waschen, Tisch decken: Teller aus dem Schrank (Z5, Z6), reichen die Stühle (Z8, Z19), Löffel rechts neben den Teller (R3), runde Teller, eckige Servietten (R4). Es klingelt, Besuch kommt (Z9; ein oder zwei Tiere als Nebenfiguren), ein Teil sitzt schon (Z15, Z16). Saft zum Essen: wo ist mehr, wie hoch steht er im breiten Glas, ist es nach dem Umschütten weniger (G4, Schwierigkeit nach der Schätzung im Bereich Größen). Kuchen gerecht teilen (Z12). Küchenuhr (E11).
- Ende: Der Tisch ist abgeräumt, der Besuch gegangen.

### H2 „Kinderzimmer aufräumen“

- Es ist das Zimmer des Spielers: Seine Figur bittet um Hilfe („Hilfst du mir beim Aufräumen?“, mit Gast „Helft ihr mir …“), Gast oder Eule sagen zu. Im Baumhaus dagegen sagt die Eule, dass erst aufgeräumt wird.
- Spielsachen nach Art in die Kisten (M1): neun Stück, drei Sorten zu je drei Farben. Die drei Sorten wechseln von Besuch zu Besuch unter sieben (Autos, Bälle, Kuscheltiere, Puppen, Dinos, Flugzeuge, Kreisel), möglichst ohne eine vom letzten Mal (`waehleSpielsachen` in `H2.js`, `stand.welt.zuhause.spielsachen`); jede Kiste zeigt vorn ihre Sorte. Ablauf, Fragen und Sätze bleiben gleich.
- Klötze in die Formenbox, manche nur gedreht (R4, R6), Bücher der Größe nach ins Regal (G2), Ball unter das Bett, Teddy zwischen die Kissen (R1, R2).
- **Verstecken:** Der Gast versteckt sich; zeig, wo er ist (R1·Er, R2·Er); die Eule sagt, wo sie etwas sieht (An); stimmt, was sie meint (Pr). Mehrere Versuche, die Figuren laufen hin.
- **Gleiches Bild finden** (manchmal): Eule und Spieler kriechen ins Zelt, das Licht geht an, die Ansicht kommt nah. 5, 7 oder 9 Bildkarten; je zwei liegen offen, genau ein Bild ist auf beiden. Ein Tipp auf dieses Bild reicht, egal auf welcher der beiden Karten; die Tippflächen der Bilder überdecken sich nicht. Die Karten sind so groß, wie der Bildschirm über der Leiste es erlaubt, die Bilder darauf so groß, dass sie sich gerade nicht berühren (`js/quer/bildkarte.js`). Wer mehr Karten hat, bekommt einen Stern an der Kreidetafel (volle Zehner kommen in einen Sternbeutel). Die Eule wird nach jeder Runde, die das Kind gewinnt, etwas schneller, sonst langsamer, sodass das Kind etwa sechs von zehn Spielen gewinnt. Gewertet wird nichts.
- Erste Klasse: Geld aus dem Sparschwein (E10), Murmelglas (E13).
- Ende: Der Boden ist frei.

## Baumhaus: B1 und B2

Code: `js/stationen/baumhaus/`, Regeln in `js/baumhaus.js`. Beschreibung der Spiele in [Spielwelt](spielwelt.md#das-baumhaus).

- **B1:** hinaufklettern, Kugeln, Karten und Perlen in ihre Kisten (M1), die Kisten ins Regal und unter das Bett (R1, R2), eine Kugel fehlt (Z15), ein Spiel, Abschied.
- **B2:** hinaufklettern, das Spiel aussuchen, spielen, danach reden: wer hat mehr Paare, wie viele mehr (Z8, Z19), wie viele Perlen hat die Eule geklaut (Z17·Vo), die Kugeln zurück in den Automaten (Z5; Folgefrage: wie viele fehlen), wegräumen, die Leiter hinunter.
- **Die Eule spielt mit**, wie beim „Gleichen Bild finden“ zu Hause: Am Kugelautomaten dreht jeder abwechselnd am Knopf, der Spieler fängt an; beim Memory deckt sie abwechselnd selbst zwei Karten auf; bei den Perlen versteckt sie und rät.
- **Tafeln:** An der Wand zwischen Regal und Fenster hängen drei Kreidetafeln, eine je Spiel in der Reihenfolge der Kisten, mit dem Zeichen des Spiels auf einem Holzschild. Links sammelt die Eule Sterne, rechts der Spieler. Am Ende jedes Spiels fliegt die Eule zur Tafel des Spiels, die Ansicht kommt nah heran, und wer gewonnen hat, bekommt einen Stern; bei gleich vielen beide. Volle Zehner kommen in einen Sternbeutel wie im Kinderzimmer. Gewertet wird nichts.

## Eine Station ausprobieren

Jede Station lässt sich einzeln spielen, ohne den Tag (siehe [Testen](testen.md#im-browser-ausprobieren)):

| Adresse | Was läuft |
| --- | --- |
| `?quer=picknick` | das Picknick, ein Besuch nach dem anderen |
| `?quer=T1`, `T2`, `W1`, `S1` bis `S4`, `H1` bis `H3`, `B1`, `B2` | dieser Besuch, immer wieder |
| `?quer=P1`, `P2a` bis `P2d` | die älteren Picknick-Vorhaben |
| `…&stelle=T1.landen&frage=Z16·Vo` | genau dieser Schritt in dieser Variante gehört dem Spieler |
