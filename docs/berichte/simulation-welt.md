# Simulation der neuen Welt

Erzeugt mit `node werkzeuge/simuliere-welt.mjs --md` mit festem Zufall. Jedes der sieben Kinder aus `werkzeuge/kindmodell.mjs` ([Testen](../testen.md#simulationen)) spielt je Stand drei Mal, einmal mit gemischter Vorliebe (zu 60 % der Lieblingsort, die Picknickwiese) und einmal **treu** (wählt immer die Wiese, wenn es darf). Die Zahlen sind Mediane. Die Kinder sind ein Rechenmodell; die Simulation zeigt, ob die Regeln zusammenpassen, nicht wie schnell echte Kinder lernen. Das Tempo ist vorerst kein Ziel.

**Kein Lauf ist abgebrochen.** Geprüft wird in jedem Lauf: kein Festhängen (40 Tage nichts Neues), jede offene erreichbare Fähigkeit kommt binnen 15 Spieltagen als Schritt des Kindes, keine Zwillinge und keine Fähigkeit in zwei Gewändern an einem Tag, nie zweimal derselbe Platz hintereinander, kein Vorhaben ohne Schritt des Kindes, keine Wiederholung am Platz ([Entscheidung A27](../entscheidungen.md#welt-und-tag)).

„Kern“ ist der Teil der Kernfähigkeiten, der mit den gebauten Vorhaben erreichbar ist. „Tage“ und „Antworten“ zählen bis dieser Kern gemeistert ist (zwei Gewänder, wo zwei gebaut sind).

## Schritt 1

| Kind | Vorliebe | Kern | Tage | Antworten | je Tag | richtig | Anteil Kind | Sekunden je Vorhaben | Folgefragen | Brücke kaputt | Besuche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 Jahre, Anfang, lernt mittel | gemischt | 10 | 57 | 56 | 0.9 | 63 % | 4 % | 44 | 0 | 0 | picknick 295 |
| 3 Jahre, Anfang, lernt langsam | gemischt | 10 | 72 | 68 | 0.9 | 54 % | 4 % | 44 | 0 | 0 | picknick 390 |
| 4 Jahre, altersgemäß, lernt mittel | gemischt | 10 | 32 | 32 | 1.0 | 53 % | 4 % | 44 | 0 | 0 | picknick 177 |
| 4 Jahre, weit voraus, lernt schnell | gemischt | 10 | 13 | 13 | 1.0 | 100 % | 4 % | 44 | 0 | 0 | picknick 67 |
| 5 Jahre, altersgemäß, lernt mittel | gemischt | 10 | 20 | 20 | 1.0 | 90 % | 4 % | 44 | 0 | 0 | picknick 103 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | gemischt | 10 | 44 | 44 | 1.0 | 55 % | 4 % | 44 | 0 | 0 | picknick 207 |
| 6 Jahre, altersgemäß, lernt schnell | gemischt | 10 | 12 | 15 | 1.3 | 100 % | 5 % | 44 | 0 | 0 | picknick 60 |
| 3 Jahre, Anfang, lernt mittel | treu | 10 | 65 | 60 | 0.9 | 65 % | 4 % | 44 | 0 | 0 | picknick 307 |
| 3 Jahre, Anfang, lernt langsam | treu | 10 | 76 | 72 | 0.9 | 56 % | 4 % | 44 | 0 | 0 | picknick 382 |
| 4 Jahre, altersgemäß, lernt mittel | treu | 10 | 27 | 27 | 1.0 | 61 % | 4 % | 44 | 0 | 0 | picknick 127 |
| 4 Jahre, weit voraus, lernt schnell | treu | 10 | 13 | 13 | 1.0 | 100 % | 4 % | 44 | 0 | 0 | picknick 67 |
| 5 Jahre, altersgemäß, lernt mittel | treu | 10 | 21 | 21 | 1.0 | 86 % | 4 % | 44 | 0 | 0 | picknick 103 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | treu | 10 | 30 | 30 | 1.0 | 63 % | 4 % | 44 | 0 | 0 | picknick 172 |
| 6 Jahre, altersgemäß, lernt schnell | treu | 10 | 12 | 15 | 1.3 | 100 % | 5 % | 44 | 0 | 0 | picknick 60 |

## Schritte 1–2

| Kind | Vorliebe | Kern | Tage | Antworten | je Tag | richtig | Anteil Kind | Sekunden je Vorhaben | Folgefragen | Brücke kaputt | Besuche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 Jahre, Anfang, lernt mittel | gemischt | 26 | 74 | 168 | 2.2 | 62 % | 9 % | 44 | 0 | 0 | picknick 387, teich 155 |
| 3 Jahre, Anfang, lernt langsam | gemischt | 26 | 117 | 229 | 2.0 | 54 % | 9 % | 44 | 0 | 0 | picknick 560, teich 224 |
| 4 Jahre, altersgemäß, lernt mittel | gemischt | 26 | 67 | 149 | 2.3 | 64 % | 10 % | 44 | 0 | 0 | picknick 322, teich 129 |
| 4 Jahre, weit voraus, lernt schnell | gemischt | 26 | 33 | 97 | 2.9 | 90 % | 11 % | 44 | 0 | 0 | picknick 180, teich 72 |
| 5 Jahre, altersgemäß, lernt mittel | gemischt | 26 | 39 | 97 | 2.5 | 78 % | 10 % | 44 | 0 | 0 | picknick 197, teich 79 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | gemischt | 26 | 82 | 187 | 2.1 | 54 % | 10 % | 44 | 0 | 0 | picknick 422, teich 169 |
| 6 Jahre, altersgemäß, lernt schnell | gemischt | 26 | 27 | 75 | 2.8 | 95 % | 11 % | 44 | 0 | 0 | picknick 127, teich 51 |
| 3 Jahre, Anfang, lernt mittel | treu | 26 | 79 | 168 | 2.0 | 63 % | 9 % | 44 | 0 | 0 | picknick 402, teich 161 |
| 3 Jahre, Anfang, lernt langsam | treu | 26 | 106 | 234 | 2.2 | 53 % | 9 % | 44 | 0 | 0 | picknick 485, teich 194 |
| 4 Jahre, altersgemäß, lernt mittel | treu | 26 | 66 | 161 | 2.2 | 61 % | 10 % | 44 | 0 | 0 | picknick 360, teich 144 |
| 4 Jahre, weit voraus, lernt schnell | treu | 26 | 32 | 92 | 2.6 | 93 % | 11 % | 44 | 0 | 0 | picknick 165, teich 66 |
| 5 Jahre, altersgemäß, lernt mittel | treu | 26 | 45 | 106 | 2.4 | 79 % | 10 % | 44 | 0 | 0 | picknick 207, teich 83 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | treu | 26 | 86 | 169 | 2.1 | 51 % | 10 % | 44 | 0 | 0 | picknick 448, teich 179 |
| 6 Jahre, altersgemäß, lernt schnell | treu | 26 | 26 | 73 | 2.8 | 93 % | 11 % | 44 | 0 | 0 | picknick 135, teich 54 |

## Schritte 1–3

| Kind | Vorliebe | Kern | Tage | Antworten | je Tag | richtig | Anteil Kind | Sekunden je Vorhaben | Folgefragen | Brücke kaputt | Besuche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 Jahre, Anfang, lernt mittel | gemischt | 37 | 78 | 233 | 3.0 | 62 % | 10 % | 44 | 0 | 0 | picknick 502, teich 153, bach 22 |
| 3 Jahre, Anfang, lernt langsam | gemischt | 37 | 103 | 328 | 3.2 | 51 % | 11 % | 44 | 0 | 0 | picknick 699, teich 213, bach 25 |
| 4 Jahre, altersgemäß, lernt mittel | gemischt | 37 | 63 | 191 | 2.9 | 66 % | 11 % | 44 | 0 | 0 | picknick 436, teich 131, bach 14 |
| 4 Jahre, weit voraus, lernt schnell | gemischt | 37 | 31 | 121 | 3.9 | 93 % | 12 % | 44 | 0 | 0 | picknick 202, teich 62, bach 13 |
| 5 Jahre, altersgemäß, lernt mittel | gemischt | 37 | 49 | 151 | 3.1 | 81 % | 11 % | 44 | 0 | 0 | picknick 322, teich 97, bach 10 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | gemischt | 37 | 95 | 332 | 2.7 | 51 % | 11 % | 44 | 0 | 0 | picknick 668, teich 206, bach 25 |
| 6 Jahre, altersgemäß, lernt schnell | gemischt | 37 | 28 | 108 | 3.9 | 92 % | 12 % | 44 | 0 | 0 | picknick 177, teich 55, bach 8 |
| 3 Jahre, Anfang, lernt mittel | treu | 37 | 81 | 231 | 3.0 | 62 % | 10 % | 44 | 0 | 0 | picknick 520, teich 157, bach 18 |
| 3 Jahre, Anfang, lernt langsam | treu | 37 | 119 | 325 | 2.7 | 51 % | 10 % | 44 | 0 | 0 | picknick 793, teich 241, bach 28 |
| 4 Jahre, altersgemäß, lernt mittel | treu | 37 | 92 | 225 | 2.5 | 63 % | 10 % | 44 | 0 | 0 | picknick 549, teich 165, bach 17 |
| 4 Jahre, weit voraus, lernt schnell | treu | 37 | 33 | 142 | 4.3 | 90 % | 12 % | 44 | 0 | 0 | picknick 218, teich 67, bach 12 |
| 5 Jahre, altersgemäß, lernt mittel | treu | 37 | 30 | 121 | 4.0 | 86 % | 12 % | 44 | 0 | 0 | picknick 217, teich 66, bach 9 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | treu | 37 | 115 | 266 | 2.2 | 51 % | 10 % | 44 | 0 | 0 | picknick 949, teich 286, bach 32 |
| 6 Jahre, altersgemäß, lernt schnell | treu | 37 | 25 | 99 | 3.8 | 97 % | 12 % | 44 | 0 | 0 | picknick 167, teich 51, bach 7 |

## Schritte 1–4

| Kind | Vorliebe | Kern | Tage | Antworten | je Tag | richtig | Anteil Kind | Sekunden je Vorhaben | Folgefragen | Brücke kaputt | Besuche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 Jahre, Anfang, lernt mittel | gemischt | 53 | 101 | 415 | 4.2 | 60 % | 23 % | 53 | 0 | 14 | zuhause 106, picknick 273, spielplatz 138, teich 136, bach 14 |
| 3 Jahre, Anfang, lernt langsam | gemischt | 53 | 136 | 559 | 3.8 | 50 % | 23 % | 57 | 0 | 14 | zuhause 139, picknick 357, spielplatz 185, teich 183, bach 16 |
| 4 Jahre, altersgemäß, lernt mittel | gemischt | 53 | 57 | 297 | 5.0 | 66 % | 25 % | 56 | 0 | 6 | zuhause 65, picknick 149, spielplatz 79, teich 81, bach 6 |
| 4 Jahre, weit voraus, lernt schnell | gemischt | 53 | 33 | 183 | 5.5 | 91 % | 25 % | 53 | 0 | 6 | zuhause 38, picknick 94, spielplatz 47, teich 47, bach 5 |
| 5 Jahre, altersgemäß, lernt mittel | gemischt | 53 | 33 | 200 | 6.1 | 80 % | 26 % | 53 | 0 | 4 | zuhause 36, picknick 80, spielplatz 45, teich 44, bach 3 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | gemischt | 53 | 87 | 468 | 5.4 | 50 % | 26 % | 63 | 0 | 11 | zuhause 99, picknick 258, spielplatz 127, teich 130, bach 14 |
| 6 Jahre, altersgemäß, lernt schnell | gemischt | 53 | 22 | 129 | 6.0 | 93 % | 27 % | 53 | 0 | 2 | zuhause 24, picknick 55, spielplatz 33, teich 33, bach 3 |
| 3 Jahre, Anfang, lernt mittel | treu | 53 | 99 | 408 | 3.8 | 60 % | 21 % | 53 | 0 | 12 | zuhause 35, picknick 441, spielplatz 178, teich 175, bach 9 |
| 3 Jahre, Anfang, lernt langsam | treu | 53 | 127 | 507 | 4.1 | 50 % | 21 % | 53 | 0 | 14 | zuhause 34, picknick 532, spielplatz 213, teich 212, bach 13 |
| 4 Jahre, altersgemäß, lernt mittel | treu | 53 | 72 | 299 | 4.6 | 66 % | 23 % | 53 | 0 | 8 | zuhause 28, picknick 280, spielplatz 113, teich 109, bach 5 |
| 4 Jahre, weit voraus, lernt schnell | treu | 53 | 34 | 181 | 5.5 | 92 % | 23 % | 53 | 0 | 7 | zuhause 13, picknick 130, spielplatz 57, teich 49, bach 3 |
| 5 Jahre, altersgemäß, lernt mittel | treu | 53 | 47 | 220 | 5.0 | 76 % | 23 % | 53 | 0 | 5 | zuhause 16, picknick 199, spielplatz 84, teich 78, bach 2 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | treu | 53 | 106 | 407 | 3.8 | 51 % | 22 % | 53 | 0 | 12 | zuhause 38, picknick 469, spielplatz 182, teich 182, bach 10 |
| 6 Jahre, altersgemäß, lernt schnell | treu | 53 | 23 | 125 | 5.4 | 97 % | 24 % | 53 | 0 | 1 | zuhause 10, picknick 96, spielplatz 38, teich 36, bach 3 |

## alle 23 gebaut

| Kind | Vorliebe | Kern | Tage | Antworten | je Tag | richtig | Anteil Kind | Sekunden je Vorhaben | Folgefragen | Brücke kaputt | Besuche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 Jahre, Anfang, lernt mittel | gemischt | 53 | 101 | 415 | 4.2 | 60 % | 23 % | 53 | 0 | 14 | zuhause 106, picknick 273, spielplatz 138, teich 136, bach 14 |
| 3 Jahre, Anfang, lernt langsam | gemischt | 53 | 136 | 559 | 3.8 | 50 % | 23 % | 57 | 0 | 14 | zuhause 139, picknick 357, spielplatz 185, teich 183, bach 16 |
| 4 Jahre, altersgemäß, lernt mittel | gemischt | 53 | 57 | 297 | 5.0 | 66 % | 25 % | 56 | 0 | 6 | zuhause 65, picknick 149, spielplatz 79, teich 81, bach 6 |
| 4 Jahre, weit voraus, lernt schnell | gemischt | 53 | 33 | 183 | 5.5 | 91 % | 25 % | 53 | 0 | 6 | zuhause 38, picknick 94, spielplatz 47, teich 47, bach 5 |
| 5 Jahre, altersgemäß, lernt mittel | gemischt | 53 | 33 | 200 | 6.1 | 80 % | 26 % | 53 | 0 | 4 | zuhause 36, picknick 80, spielplatz 45, teich 44, bach 3 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | gemischt | 53 | 87 | 468 | 5.4 | 50 % | 26 % | 63 | 0 | 11 | zuhause 99, picknick 258, spielplatz 127, teich 130, bach 14 |
| 6 Jahre, altersgemäß, lernt schnell | gemischt | 53 | 22 | 129 | 6.0 | 93 % | 27 % | 53 | 0 | 2 | zuhause 24, picknick 55, spielplatz 33, teich 33, bach 3 |
| 3 Jahre, Anfang, lernt mittel | treu | 53 | 99 | 408 | 3.8 | 60 % | 21 % | 53 | 0 | 12 | zuhause 35, picknick 441, spielplatz 178, teich 175, bach 9 |
| 3 Jahre, Anfang, lernt langsam | treu | 53 | 127 | 507 | 4.1 | 50 % | 21 % | 53 | 0 | 14 | zuhause 34, picknick 532, spielplatz 213, teich 212, bach 13 |
| 4 Jahre, altersgemäß, lernt mittel | treu | 53 | 72 | 299 | 4.6 | 66 % | 23 % | 53 | 0 | 8 | zuhause 28, picknick 280, spielplatz 113, teich 109, bach 5 |
| 4 Jahre, weit voraus, lernt schnell | treu | 53 | 34 | 181 | 5.5 | 92 % | 23 % | 53 | 0 | 7 | zuhause 13, picknick 130, spielplatz 57, teich 49, bach 3 |
| 5 Jahre, altersgemäß, lernt mittel | treu | 53 | 47 | 220 | 5.0 | 76 % | 23 % | 53 | 0 | 5 | zuhause 16, picknick 199, spielplatz 84, teich 78, bach 2 |
| 5 Jahre, wenig Vorerfahrung, lernt langsam | treu | 53 | 106 | 407 | 3.8 | 51 % | 22 % | 53 | 0 | 12 | zuhause 38, picknick 469, spielplatz 182, teich 182, bach 10 |
| 6 Jahre, altersgemäß, lernt schnell | treu | 53 | 23 | 125 | 5.4 | 97 % | 24 % | 53 | 0 | 1 | zuhause 10, picknick 96, spielplatz 38, teich 36, bach 3 |

## Abwechslung in 20 Tagen

Verschiedene Läufe (Vorhaben, Anlass und Schritte des Kindes) je Platz für das Kind „4 Jahre, altersgemäß, lernt mittel“ mit allen 23 Vorhaben:

kreuzung 6, picknick 31, zuhause 21, teich 19, bach 8, spielplatz 23.
