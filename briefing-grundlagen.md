# Briefing-Grundlagen (Übergabe aus dem Panorama-Briefing-Projekt)

Stand: 02.12.2026. Zusammenfassung der Erkenntnisse aus Aufbau und Tests des
automatischen Panorama-Morgenbriefings für WEB.DE. Grundlage für weitere Briefings
(andere Ressorts, Themen, Formate).

## Auftrag und Rahmen
- Zielgruppe: Ressort Panorama, WEB.DE. Werktags (Mo–Fr) fertig bis 06:00 Uhr.
- Zeitfenster: Meldungen der letzten 20 Stunden vor Laufstart (Europe/Berlin).
- **Ausschluss:** web.de und gmx.net/.de/.at/.ch sind eigene Portale der Redaktion –
  nie durchsuchen, nie als Quelle verwenden.
- Inhalt: 15–25 Meldungen, Bewertung ★★★/★★/★, Top 5 mit Begründung, Deutschland,
  International, Termine heute, Quellen-Check. Pro Meldung: Schlagzeile, 1–2 Sätze Fakten,
  Ort, Zeit, Quellenlinks, optional Dreh-Idee.

## Qualitätsregeln (bewährt)
- Nichts erfinden; jede Meldung mit echtem Link und Veröffentlichungszeit.
- Ohne unabhängige Bestätigung → „nur eine Quelle“. Zwei Berichte auf Basis derselben
  Agenturmeldung sind keine unabhängige Bestätigung.
- Fakten und Einschätzung trennen.
- Pressekodex Ziffer 12: keine Herkunfts-, Religions- oder Gruppenzuschreibungen bei
  Tatverdächtigen ohne nachgewiesene Relevanz; keine Stereotype; diskriminierungssensible Sprache.
- Vielfalt bei Regionen (Bundesländer, Kontinente inkl. Afrika, Lateinamerika, Asien) und
  dargestellten Menschen.
- Suizid-Meldungen nach Leitlinien behandeln oder weglassen; Opferschutz, Unschuldsvermutung.
- **Veraltete Meldungen:** Feed-Zeitstempel können bei Neuveröffentlichung frisch aussehen
  (Beispiel 23.11.: „Zweijährige in Wüste“ von Bild, eigentlich eine Woche alt). Nur
  Nachrecherche erkennt das – reine Zeitfilter nicht.

## Quellen
Geprüft erreichbar (RSS): tagesschau, Spiegel Panorama, Zeit Gesellschaft, SZ Panorama,
FAZ Gesellschaft, Welt Vermischtes, n-tv Panorama, stern Panorama, Bild, RND Panorama,
Merkur, Presseportal Polizei, NDR, WDR, MDR, SWR, rbb24, hessenschau, BBC World, ORF, SRF,
Al Jazeera, NHK, ABC Australia, France 24, El País, Sky News Strange; DWD-Warnungen (JSON).
Genaue URLs: `panorama-briefing/panorama_briefing/feeds.py`.

Probleme:
- AP, UPI, Reuters, CNN, Focus: blockieren automatische Abrufe → nur über Websuche.
- BR: keine funktionierende Feed-Adresse gefunden → Websuche.
- Guardian: Feed liefert teils HTTP 403 (je nach Netz); über Websuche erreichbar.
- France 24: gelegentlich HTTP 429 (zu viele Anfragen).
- lotto.de / eurojackpot.de: Quoten werden per JavaScript nachgeladen → Lotto über Websuche.
- Websuche (Anthropic) durchsucht das ganze Netz, unabhängig von der Netzfreigabe der
  Cloud-Umgebung. Die Freigabeliste („web“-Umgebung) gilt nur für direkte Abrufe (curl, Skripte).

## Technik und Kosten (gemessen, Listenpreise)
| Variante | Kosten/Lauf | Ergebnis |
|---|---|---|
| Agent (Claude Code, Opus), Feeds selbst suchen | 3,43 $ | gute Qualität |
| Agent mit fester Feed-Liste im Prompt | 2,07 $ | gute Qualität → aktuell gewählt |
| Agent mit Python-Vorfilter | 1,75 $ | 2 Lücken (DWD fehlte, veraltete Meldung) |
| Pipeline (Python + Haiku + 1 Opus-Aufruf mit Websuche) | geschätzt 0,40–0,80 $ | in Vorbereitung, ungetestet |

Kostentreiber beim Agenten (2,07 $): Einlesen neuer Inhalte 54 %, Ausgabe (HTML-Seite) 28 %,
Wiederlesen pro Arbeitsschritt 16 %, Websuche 2 %. Größter Hebel: die feste Feed-Liste im
Prompt (spart die Feed-Suche). HTML-Ausgabe statt schlichter Mail kostet zusätzlich.

Modelle/Preise (USD pro 1 Mio. Token): Opus 5.5 4/20 (Cache-Lesen 0,20), Haiku 5.5 0,10/0,50,
Sonnet 5.5 2/10. Websuche 0,01 $ pro Suche. Opus 5.5: Thinking immer an, „effort“ explizit
setzen (Standard „medium“).

## Betrieb und Fallstricke
- Geplante Aufgaben (claude.ai „Geplant“) starten ohne Connectoren, wenn sie aus einer
  Sitzung angelegt werden → Mail/Docs-Connector in der „Geplant“-Ansicht selbst hinzufügen.
- Cloud-Umgebung „web“ wählen (enthält die Netzfreigaben für die Feeds); Modell Opus.
- Ausgabe bisher als privates Artifact (claude.ai/code/artifacts); gewünscht: Mail mit Links.
- GitHub Actions: Cron läuft in UTC und startet oft verspätet → mehrere Ersatz-Trigger +
  Zeitfenster-Prüfung im Skript + Tagesmarker gegen Doppelläufe.
- Testmethode, die sich bewährt hat: zwei Varianten zur selben Uhrzeit parallel laufen lassen,
  danach Kosten, gemeinsame/fehlende Meldungen, Links, Zeitfenster, Bias vergleichen.

## Wo was liegt
- Repo `happkatharina71-bit/crmd`, Branch `ccr-56711276-ixeunp`
- `panorama-briefing/`: Pipeline-Prototyp (Stufe 1 Feeds, 2 Haiku-Triage, 3 Opus-Redaktion,
  4 Prüfung/Mail), Prompts in `prompts/`, Schemas in `schema/`, Mail-Vorlagen in `templates/`.
  Identisch mit der Firmen-Version in GitHub Copilot (Stand 27.11.).
- Geplante Aufgabe „Panorama-Briefing Web.de“ (pausiert): Agent-Variante mit fester Feed-Liste.

## Social Media (für spätere Briefings)
Gut zugänglich: YouTube (offizielle Schnittstelle), Google-Trends-Feed, Reddit, Bluesky,
Mastodon, Telegram-Kanäle. Praktisch nicht: TikTok, Instagram/Facebook (keine offene
Schnittstelle), X (teuer). Sauberster Weg: lizenziertes Monitoring-Werkzeug der Firma
(z. B. NewsWhip, Talkwalker, Brandwatch, Meltwater, Dataminr) als Datenquelle.
