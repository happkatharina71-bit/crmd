# Codebuch: Personendarstellung in den web.de-Topteasern

Analyse-Einheit 1 = **Teaser** (immer 5 pro Erhebung). Analyse-Einheit 2 = **Person im Teaserbild**.
**Grundlage ist ausschließlich, was Lesende auf der Startseite sehen: Bild, Dachzeile, Headline.**
Keine Artikeltexte, Bildunterschriften, Dateinamen oder Vorwissen über abgebildete Personen.
**Ausnahme Name:** Ist eine in Dachzeile/Headline genannte Person auf dem Bild klar als bekannte Persönlichkeit erkennbar,
wird ihr Name vergeben (so wie Lesende sie erkennen). Geschlecht, Alter und Hautfarbe bleiben trotzdem rein visuell codiert.
Alle Merkmale sind **wahrgenommene** Merkmale. Im Zweifel `nicht_erkennbar` / `unklar` – lieber eine
ehrliche Lücke als eine geratene Zuordnung. **Ausnahme Alter:** Bei sichtbarem Gesicht wird immer geschätzt (siehe unten).

## Teaser-Ebene (jeder Teaser, auch ohne Personen)

| Feld | Werte | Regel |
|---|---|---|
| `bild_typ` | personen, landschaft_ort, objekt, tier, grafik_text, sonstiges | `personen`, sobald mind. eine Person erkennbar im Bild ist |
| `personen_anzahl` | Zahl | alle sichtbaren Personen (bei Menge: Schätzung) |
| `menschenmenge` | ja, nein | `ja` ab mehr als 5 Personen |
| `notiz` | Freitext | Besonderheiten, z.B. Archivbild, Symbolbild |

## Personen-Ebene (nur bei `bild_typ = personen`)

Codiert werden **höchstens 5 Personen pro Bild**: die im Vordergrund / am größten dargestellten.
Personen im Hintergrund einer Menge werden nur über `personen_anzahl` gezählt.

| Feld | Werte | Regel |
|---|---|---|
| `name` | Name oder leer | nur wenn die Person in Dachzeile/Headline genannt ist und eindeutig zugeordnet werden kann: aus Bild + Text oder weil sie als bekannte Persönlichkeit klar erkennbar ist. Im Zweifel leer. |
| `geschlecht` | weiblich, maennlich, nicht_erkennbar | nach Bildeindruck; keine Kategorie divers, da nur per Selbstauskunft feststellbar |
| `alter` | jung (unter 30, inkl. Kinder), mittel (30–59), alt (60+), nicht_erkennbar | Bei sichtbarem Gesicht **immer schätzen**, Unsicherheit über `sicherheit` markieren. `nicht_erkennbar` nur, wenn das Gesicht nicht zu sehen ist (verdeckt, abgewandt, zu klein). |
| `hautfarbe` | weiss, poc, nicht_erkennbar | rein visuelle Wahrnehmung; **nie** aus dem Namen ableiten |
| `bildrolle` | hauptperson, nebenperson | |
| `in_headline` | namentlich, indirekt, nein | `indirekt` = als Gruppe/Funktion gemeint ("Kanzler", "Rentnerin") |
| `headline_aktiv` | aktiv, passiv, nicht_thematisiert | aktiv = Person handelt/spricht/entscheidet; passiv = ihr widerfährt etwas, wird bewertet/beschrieben |
| `status` | reich_maechtig, arm_benachteiligt, neutral, unklar | laut Dachzeile/Headline/Bild, nicht nach Kleidung allein |
| `agenda` | ja, nein, unklar | ja = vertritt erkennbar eine Position, ein Ziel, eine Forderung |
| `sicherheit` | hoch, mittel, niedrig | Gesamtsicherheit der Codierung dieser Person |
| `begruendung` | Freitext, 1 Satz | woran die Zuordnung festgemacht wurde |

## Auswertungslogik (für das Dashboard)

Grundeinheit ist der **Teaser**, nicht die Person.

1. **Bildanteil**: Anteil Teaser mit Personen vs. ohne Personen.
2. **„x von 5“**: Wie viele Teaser pro Erhebung zeigen mindestens eine Person mit dem Merkmal (z.B. mindestens eine Frau).
3. **Verteilungen (Torten)**: Jeder Teaser mit Personen zählt genau 1. Dieses Gewicht wird gleichmäßig auf die
   codierten Personen im Bild verteilt (5 Personen, davon 2 PoC → 0,4 PoC, 0,6 weiß). Gruppenbilder zählen
   so nicht mehr als Einzelbilder.
4. **Framing** (vorerst experimentell, wird auf Aussagekraft geprüft): gleiche Gewichtung, z.B. Geschlecht × headline_aktiv.
5. `nicht_erkennbar` wird immer mit ausgewiesen, nie stillschweigend herausgerechnet.

## Format der Datei `analysis.json`

```json
{
  "run_id": "2026-10-21-05-00",
  "erfasst_am": "2026-10-21T05:00:12.000Z",
  "teaser": [
    {
      "position": 1, "headline": "...", "url": "...",
      "bild_typ": "personen", "personen_anzahl": 2, "menschenmenge": "nein",
      "notiz": "",
      "personen": [
        { "name": "...", "geschlecht": "weiblich", "alter": "mittel", "hautfarbe": "weiss",
          "bildrolle": "hauptperson", "in_headline": "namentlich",
          "headline_aktiv": "aktiv", "status": "reich_maechtig", "agenda": "ja",
          "sicherheit": "hoch", "begruendung": "..." }
      ]
    }
  ]
}
```

## Nachcodierung (nach Abschluss, ab 03.12.2026)

Codiert wird je Artikel (URL) einmal; der Wert gilt für alle Erhebungen, in denen der Teaser stand. Grundlage: Dachzeile, Headline, Ressort aus der URL sowie die vorhandene Bild-Codierung (Notiz, Hauptperson). Bilder werden nicht neu angesehen.

**themensetzung**
- `aktuell` – Anlass ist ein konkretes, aktuelles Ereignis (Politik, Krieg, Gipfel, Wahl, Verbrechen/Unglück, Spielergebnis, Tod/Erkrankung/Ereignis bei Prominenten, Rückruf, Unwetterwarnung). Analysen/Interviews/Kommentare zu einem solchen Ereignis zählen mit.
- `gesetzt` – kein zwingender Ereignisanlass: Ratgeber, Service, Gesundheit/Psychologie, Studien- und Featurethemen, Promi-Geschichten ohne harte Nachricht, Galerien, Kurioses, Rückblicke.
- `unklar` – nicht entscheidbar.

**bildbindung** (aus Sicht des Textes: Wie frei war die Bildwahl?)
- `zwingend` – der Text stellt eine bestimmte, benannte Person bzw. ein bestimmtes Paar/Gruppe namentlich in den Mittelpunkt; ein Bild dieser Person(en) ist erwartbar.
- `naheliegend` – der Text bezieht sich auf ein konkretes Ereignis, eine Institution oder eine Gruppe ohne Einzelperson (z. B. Koalition, DFB-Team, Unfallort); die Bildwahl ist eingeschränkt, aber nicht auf Personen festgelegt.
- `frei` – allgemeines Thema ohne konkreten Personen-/Ereignisbezug; das Bild ist ein Symbolbild bzw. frei wählbar.

**text_protagonisten** – im Text genannte oder eindeutig bezeichnete Hauptfiguren (Name oder Rolle), sonst `-`.
**text_geschlecht** – `w`, `m`, `gemischt`, `unklar`, `-` (keine Protagonist*innen).
**text_geschlecht_quelle** – `text` (grammatisch/inhaltlich markiert, z. B. „Ministerin“, „13-Jährige“, „Witwe“), `bild` (Person im Bild namentlich zugeordnet), `bekannt` (allgemein bekannte öffentliche Person, z. B. Regierungs- oder Staatschefs; transparent markiert), `-`.
**text_alter** – nur wenn der Text es nahelegt (`jung`, `mittel`, `alt`), sonst `unklar` bzw. `-`.
