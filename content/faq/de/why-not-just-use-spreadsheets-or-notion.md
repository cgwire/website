---
title: "Warum nicht einfach bei Tabellen oder Notion bleiben?"
slug: "why-not-just-use-spreadsheets-or-notion"
description: "Wo Tabellen und Notion bei Animations- und VFX-Produktionen an ihre Grenzen stoßen, vom Live-Status bis zum Medien-Review, und was ein spezialisierter Tracker wie Kitsu ergänzt."
subtitle: ""
summary: "Kitsu ist ein Tool für Produktionsmanagement, das den Flickenteppich aus generischen Tools ersetzen soll, auf den sich Animations- und VFX-Studios oft stützen: Tabellen, Notion und teure ShotGrid-Lizenzen. Tabellen fehlt es an Live-Statusverfolgung, Versionskontrolle und Abhängigkeiten, Notion stößt beim Medien-Review und bei der Echtzeit-Übersicht über die Pipeline an Grenzen, und ShotGrid bringt hohe Lizenzkosten und viel Komplexität mit. Diese „kostenlosen“ oder vertrauten Tools verursachen versteckte Kosten durch Überstunden der Koordination, Missverständnisse, übersehene Abhängigkeiten und chaotische Review-Abläufe. Kitsu schließt diese Lücken mit automatischer Versionierung, Abhängigkeiten zwischen Assets und Shots, strukturierten Freigabeprozessen und einer Sichtbarkeit passend zu jeder Rolle, als Open Source ohne Einstiegskosten und mit einer vollständigen API für die Pipeline-Integration."
image: "change-management-kitsu.png"
---

Wir verstehen das. Das Tool, das Sie haben, ist das Tool, das Sie kennen. Aber „gut genug“ hat seinen Preis: Überstunden, verpasste Lieferungen und Burnout.

## Die ehrliche Frage

Jedes Studio, mit dem wir sprechen, hat versucht, mit den vorhandenen Tools auszukommen. Tabellen für Shot-Listen. Notion für Aufgaben-Boards. Vielleicht ShotGrid, wenn man groß genug ist, um sich die Lizenzen und das IT-Team für die Wartung zu leisten. Und eine Zeit lang funktioniert das.

Dann wächst die Produktion. Die Deadlines rücken zusammen. Das Team verdoppelt sich. Und plötzlich wird „gut genug“ zu dem, was alles ausbremst.

### Tabellen: gebaut für Zahlen, nicht für Pipelines

Tabellen sind hervorragend für das, wofür sie gemacht wurden: statische Daten, Finanztabellen, einfache Listen.

Nicht gemacht sind sie für:

- Live-Statusverfolgung über mehr als 200 Shots mit jeweils mehreren Pipeline-Schritten
- Versionskontrolle: Wenn drei Personen am selben Tag dieselbe Zelle ändern, verschwindet die Arbeit von jemandem
- Abhängigkeiten: Eine Tabelle kann Ihnen nicht sagen, dass das Lighting blockiert ist, weil das Rigging nicht fertig ist
- Review-Abläufe: Sie können keinen Playblast an eine Zelle hängen und zeitgestempelte Annotationen von einem Supervisor in Paris sammeln

Die Notlösungen häufen sich. Farbcodes werden zur zweiten Sprache. Die Spalten vermehren sich. Die Datei wird langsam. Irgendwer arbeitet immer an der „falschen Version“. Ein einziges vergessenes Speichern erzeugt einen Konflikt, den niemand sauber lösen kann.

Die versteckten Kosten: Produktionskoordinatoren verbringen 30 bis 40 % ihrer Zeit damit, die Tabelle zu pflegen, statt die Produktion zu steuern.

### Notion: hervorragend für Dokumentation, nicht für Produktionsverfolgung

Notion ist ein wirklich gutes Tool. Für Wikis, interne Dokumentation und leichtes Projektmanagement. In der Produktion stößt es aber an harte Grenzen:

- Kein natives Medien-Review und keine Annotationen: Sie verlinken auf Frame.io, Vimeo oder E-Mail-Verläufe und verlieren dann den Faden
- Keine Abhängigkeiten zwischen Assets und Shots: Sie sehen nicht auf einen Blick, welche Shots auf ein Charakter-Rig warten
- Kein Echtzeit-Status der Pipeline: Ein Kanban-Board, das Artists von Hand pflegen, ist nur so aktuell wie ihr letzter Login
- Keine Quoten- oder Zeiterfassung, die auf die Arbeitsweise von Artists zugeschnitten ist

Am Ende haben Sie eine Dokumentationsebene, die die Produktion beschreibt, sie aber nicht steuert. Sie brauchen trotzdem ein weiteres System, oder fünf, um die Lücken zu füllen.

### ShotGrid: leistungsstark, aber zu welchem Preis?

ShotGrid (oder Shotgun, oder Flow) ist ein ernstzunehmendes Produktionstool. Es bringt aber echte Kompromisse mit sich, die Studios uns gegenüber immer wieder ansprechen:

- Lizenzkosten, die stark steigen und es für mittelgroße Studios und Schulen unerreichbar machen
- Konfigurationsaufwand: ShotGrid an Ihre Pipeline anzupassen, erfordert eine umfangreiche Einrichtung, oft mit einem eigenen Pipeline-TD
- Vendor-Lock-in: Ihre Daten liegen im Ökosystem von Autodesk, zu den Bedingungen von Autodesk
- Komplexität für Artists: Die Oberfläche ist dicht, und die Akzeptanz bei Artists ist ein wiederkehrendes Problem

ShotGrid wurde für große VFX-Häuser mit eigenen Infrastruktur-Teams gebaut. Wenn das auf Sie zutrifft, kann es Ihnen gute Dienste leisten. Wenn nicht, zahlen Sie Enterprise-Preise für Funktionen, die Sie nicht brauchen, und kämpfen mit einer Oberfläche, die nicht für Ihre Arbeitsweise gemacht wurde.

::customer-story-content-block{slug="ryff"}
::

## Die versteckten Kosten von „gut genug“

Der Listenpreis kostenloser Tools ist nie der wahre Preis. Überlegen Sie, was Sie tatsächlich ausgeben:

| Kosten | Wie sie sich zeigen |
|---|---|
| Zeit der Koordination | Stunden, um kaputte Tabellen zu reparieren und Statusmeldungen von Hand einzusammeln |
| Missverständnisse | Überarbeitungen an der falschen Version; Freigabeschleifen beginnen von vorn |
| Übersehene Abhängigkeiten | Ein Artist stellt einen Shot fertig, der nicht gerendert werden kann, weil ein Asset nicht freigegeben ist |
| Review-Chaos | Feedback verstreut über E-Mail, Slack und Haftnotizen auf Bildschirmaufnahmen |
| Zähes Onboarding | Jeder Neuzugang lernt Ihr selbstgebautes Tabellensystem von Grund auf |
| Kein Änderungsprotokoll | Wenn eine Lieferung schiefgeht, gibt es keine klare Aufzeichnung, was wann passiert ist |

All diese Kosten zeigen sich als Crunch, Fluktuation und gesprengte Budgets.

## Die konkreten Probleme, für die Kitsu gebaut wurde

- Versionierung: Jeder Preview-Upload in Kitsu wird automatisch versioniert. Supervisoren reviewen die neueste Version. Artists wissen immer, welches Feedback zu welcher Iteration gehört. Es gibt kein „Moment, welche Datei sehen wir uns gerade an?“
- Abhängigkeiten: Mit den Breakdown- und Casting-Tools von Kitsu legen Sie fest, welche Assets für welche Shots benötigt werden. Verzögert sich ein Charakter-Rig, sehen Sie sofort, welche Shots gefährdet sind, bevor die Pipeline es auf die harte Tour herausfindet.
- Freigaben: Retakes und Freigaben laufen über ein definiertes Statussystem mit vollständiger Kommentarhistorie. Nichts geht in einem Slack-Verlauf verloren. Nichts wird als erledigt markiert, bevor es tatsächlich reviewt wurde.
- Übersicht: Producer, Regisseure und Kunden bekommen die Ansicht, die sie brauchen, ohne dass Koordinatoren den halben Tag mit dem Zusammenstellen von Präsentationen verbringen.

## Warum also jetzt wechseln?

Weil die Kosten eines Wechsels begrenzt sind, die Kosten des Bleibens aber laufend anfallen.

Die Migration zu Kitsu dauert in der Regel Tage, nicht Monate. Die Open-Source-Version kostet zum Ausprobieren nichts. Und weil Ihre Daten über eine vollständige REST- und Python-API zugänglich sind, lässt sich Kitsu mit allen Pipeline-Tools verbinden, die Sie bereits nutzen.

Studios, die den Wechsel hinauszögern, tun das, weil er sich riskant anfühlt. Wir haben Kitsu so gebaut, dass dieses Risiko so klein wie möglich bleibt.

::quote-content-block{slug="mdhr"}
::
