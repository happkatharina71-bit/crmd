# Auswertung Nachcodierung – WEB.DE/GMX (Stand 03.12.2026)

Datenbasis: Topteaser WEB.DE/GMX, 21.10.–20.11.2026, 154 Erhebungen × 5 Positionen = 770 Teaser (725 verschiedene Artikel).
Dateien: `data/teasers.csv`, `data/persons.csv`, `data/nachcodierung.csv`; Regeln in `CODEBUCH.md`.
t-online (nur eine Woche) ist bewusst nicht Teil der tieferen Analyse.

Nachrechnen (im Ordner `webde-monitor`):
`node auswertung/bildbindung-geschlecht.mjs` und `node auswertung/rollen-geschlecht.mjs`

## Verteilung der neuen Felder (je Erhebung)
- Themensetzung: 544 aktuell, 226 gesetzt
- Bildbindung: 402 zwingend, 223 naheliegend, 145 frei

## 1. Bildbindung × Geschlecht im Bild (je Erhebung)

| Bildbindung | Teaser | nur Männer | nur Frauen | gemischt | nicht erkennbar | keine Person |
|---|---|---|---|---|---|---|
| zwingend | 402 | 239 (59 %) | 71 (18 %) | 63 | 8 | 21 |
| naheliegend | 223 | 76 (34 %) | 14 (6 %) | 24 | 29 | 80 |
| frei | 145 | 11 (8 %) | 28 (19 %) | 11 | 22 | 73 |

Abgebildete Personen: naheliegend 215 Männer / 61 Frauen; frei 30 Männer / 48 Frauen.

## 2. Rollen nach Geschlecht (nur naheliegend/frei, Personen mit erkennbarem Geschlecht)

| | nahel. Männer (215) | nahel. Frauen (61) | frei Männer (30) | frei Frauen (48) |
|---|---|---|---|---|
| Hauptperson im Bild | 40 % | 41 % | 43 % | 73 % |
| Headline aktiv | 44 % | 41 % | 27 % | 10 % |
| Headline passiv | 15 % | 11 % | 17 % | 33 % |
| reich/mächtig | 28 % | 20 % | 3 % | 0 % |
| Agenda ja | 32 % | 52 % | 10 % | 6 % |
| Symbolbild | 1 % | 5 % | 67 % | 75 % |

## Befunde (vorläufig)
- Naheliegend: Wo Spielraum bestand, wurde er stark männlich genutzt (rund 5:1 bei reinen Männer- vs. Frauenbildern). Frauen, wenn gezeigt, nicht in schwächeren Rollen – das Problem ist die Menge.
- Frei: Häufig gar keine Person; wenn doch, eher Frauen – meist als Symbolbild-Hauptperson und laut Headline doppelt so oft passiv wie Männer. Möglicher Hinweis auf Klischee (Frau als Bild für Krankheit, Psyche, Beziehung).

## Grenzen
- Nachcodierung (Themensetzung, Bildbindung) von einer codierenden Instanz, einmalig, ohne Zweitcodierung – Zuverlässigkeit ungeprüft; Stichprobe empfohlen.
- Geschlecht im Bild ist wahrgenommen, nicht gesichert.
- „Symbolbild“ nur gezählt, wo das Wort in der Bildnotiz steht – tatsächlicher Anteil vermutlich höher.
- Aktiv/passiv bezieht sich auf die Headline; bei Symbolbildfiguren eine Übertragung.
- Kleine Fallzahlen bei „frei“: Prozente sind Hinweise, keine harten Befunde.
