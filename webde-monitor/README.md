# web.de-Topteaser-Monitor (Prototyp)

Erfasst 5× täglich die ersten 5 Teaser der **mobilen** web.de-Startseite und codiert die abgebildeten
Personen nach [CODEBUCH.md](CODEBUCH.md).

## Ablauf einer Erhebung

1. `npm install` (einmalig)
2. `node capture.mjs` → `data/runs/<run_id>/` mit `capture.json`, `bild-1..5.webp` (Bilder, 950 px),
   `teaser-1..5.png` und `seite.png` (Screenshots, nur lokal zur Kontrolle, nicht im Repo)
3. Prüfen mit `seite.png`, ob die richtigen 5 Teaser erfasst wurden (Heuristik; bei Fehlgriff `TEASER_SELECTOR` setzen)
4. Bilder + Headlines nach Codebuch auswerten → `data/runs/<run_id>/analysis.json`
5. `node record.mjs data/runs/<run_id>/analysis.json` → prüft die Werte und hängt an
   `data/teasers.csv` (1 Zeile je Teaser) und `data/persons.csv` (1 Zeile je Person) an
6. Commit + Push

## Automatische Erhebung

Geplante Aufgabe „web.de Topteaser-Erhebung“: 7, 10, 13, 17, 21 Uhr (Europe/Berlin), 21.10.–20.11.2026 (eine einmalige Aufgabe schaltet sie am 20.11. nach der 21-Uhr-Erhebung ab).
Seit 21.10. mittags laufen alle Erhebungen in derselben Sitzung (eine eigene Sitzung pro Lauf konnte nicht pushen). Jeder Lauf führt diese Schritte aus und veröffentlicht danach das Online-Dashboard
(https://claude.ai/artifact/JucmPLm9m8k9AAaCB3RbFz) mit den neuen CSV-Dateien neu.

## Vergleichslauf t-online (14.–20.11.2026)

Parallel zur web.de-Erhebung wird eine Woche lang (14.11., 7 Uhr, bis 20.11., 21 Uhr; 35 Erhebungen) der Hero der mobilen t-online-Startseite erfasst.
- `node capture-tonline.mjs` → `data-tonline/runs/<run_id>/` (gleiche Dateien wie bei web.de, Bilder als `bild-N.jpg`).
- Erfasst werden die ersten 5 Slides des Hero-Karussells. Als Anzeige gekennzeichnete Slides werden übersprungen, die nächsten rücken nach.
- Codiert wird nur das große Teaserbild (keine Autor*innen-Fotos), streng nach CODEBUCH.md.
- `node record.mjs data-tonline/runs/<run_id>/analysis.json` schreibt nach `data-tonline/teasers.csv` und `data-tonline/persons.csv`.
- Netzwerk-Freigabe zusätzlich: `t-online.de`, `www.t-online.de`, `images.t-online.de`.

## Erledigt 07.12.: Analytics-Abgleich (vorher offene Aufgabe 21.11.)

Die Nutzerin liefert Analytics-Zahlen (Geschlecht/Alter der Klickenden im Hero) aus WEB.DE und GMX zusammen. Dann:
- `NUTZENDE` in `dashboard.html` durch die neuen Zahlen ersetzen.
- Im Abgleich-Infotext „WEB.DE“ zu „WEB.DE/GMX“ ändern; Zeitraum, Quelle und Anteil unbekannter Angaben laut ihren Angaben anpassen.
- Commit, Push, Dashboard neu veröffentlichen.
- Umgesetzt mit Hero-Klicks WEB.DE/GMX, alle Geräte, November 2026 (Monatswerte; Erhebung lief 21.10.–20.11.).

## Status

- `capture.mjs` am 21.10.2026 gegen web.de getestet: Consent wird bestätigt, die 5 Topteaser (Aufmacher + 4 Listenteaser) werden korrekt erfasst.
- Benötigte Domains in der Netzwerk-Freigabe: `web.de`, `*.web.de`, `*.uicdn.com`.
- Dashboard: noch offen.

## Geplante Nachcodierung nach Abschluss (erst nach ausdrücklichem Go)

Nach dem 20.11.2026 sollen alle Teaser anhand der gespeicherten Texte (capture.json, CSV) und Bilder nachträglich ergänzt werden. Ziel: faktenbasiert zeigen, wo bei Themensetzung und Bebilderung Spielraum für eine ausgewogenere Verteilung von Geschlechtern und Altersgruppen bestand.

Geplante zusätzliche Felder je Teaser:
1. **Themensetzung:** aktuell/unvermeidbar (z. B. Regierung, Krieg, Krawalle, große Sportereignisse) vs. redaktionell gesetzt (z. B. Gesundheit, Ratgeber, Promis, Kurioses).
2. **Bildbindung:** zwingend (Person ist das Thema) / naheliegend / frei (Symbolbild).
3. **Vom Text vorgegebene Protagonist*innen** (falls vorhanden): wer, Geschlecht, Alter.

Auswertung: Kreuzung dieser Felder mit den vorhandenen Bild-Codierungen; die inhaltliche Analyse übernimmt die Projektverantwortliche.

Weitere geplante Auswertungen (mit der Projektverantwortlichen abgestimmt):
- **Frau allein vs. Frau mit Mann:** Bei Teasern mit Frauen im Bild prüfen, wie oft zusätzlich ein Mann zu sehen ist (und umgekehrt).
- **Aufmacher vs. Listenplätze:** Verteilung auf Position 1 im Vergleich zu Position 2–5; genaue Methode noch offen.
- **Vergleich web.de/GMX und t-online:** Gleiche Themen im Vergleichszeitraum gegenüberstellen – Unterschiede bei Bebilderung und Zuspitzung.
- **Klickzahlen (optional, Daten liefert die Projektverantwortliche):** Klicks bzw. Click-Through-Rate je Teaser, immer getrennt nach Position. Ggf. nur für eine Auswahl (z. B. eine Woche), um den Aufwand zu begrenzen. Ergebnisse als Zusammenhang, nicht als Ursache darstellen.

**Vorgehen:** Nach Abschluss der Erhebung NICHT selbstständig starten. Erst aktiv nachfragen, ob die Nachcodierung beginnen soll, und auf ein ausdrückliches Go warten.
