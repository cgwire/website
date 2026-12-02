---
title: "Sollten Sie Kitsu selbst hosten?"
slug: "should-you-self-host"
description: "Was das Selbsthosten von Kitsu ein Studio mit 50 Personen über zwei Jahre wirklich kostet, welche Risiken Durchschnittswerte verbergen und welche Option zu Ihrem Team passt."
subtitle: ""
summary: "Für ein Studio mit 50 Personen lautet die Frage nicht, ob eine kompetente IT-Kraft Kitsu im Durchschnitt am Laufen halten kann. Sondern was in den schlechten Wochen passiert. Ernsthaftes Selbsthosten in dieser Größe bedeutet zwei geschulte Administratoren, getestete Wiederherstellungen, geplante Updates und Speicherüberwachung: geschätzt 300 bis 600 Stunden Betrieb über zwei Jahre, plus Hardware. Kitsu Cloud im Production-Tarif kostet im selben Zeitraum 36.000 €. Bewertet man diese Stunden mit den realen Kosten qualifizierter Fachkräfte, kostet ein ernsthaft betriebenes, selbst gehostetes Setup meist mehr als das Abonnement. Die Kosten des Selbsthostens liegen weniger im Durchschnitt als in der Streuung: eine gescheiterte Migration, ein nie wiederhergestelltes Backup, ein Administrator, der geht, eine volle Preview-Festplatte oder ein Ausfall zwei Wochen vor der Lieferung. Die Seite beschreibt diese Szenarien und gibt eine Entscheidung mit drei Zweigen: keine IT heißt Cloud; ein Administrator heißt mindestens Partners und eine bewusst akzeptierte Abhängigkeit von dieser Person; zwei Administratoren mit dokumentierten Prozessen machen das Selbsthosten tragfähig, Partners wird empfohlen. Die Cloud ist eine Versicherung gegen die Streuung, keine Ersparnis bei IT-Stunden."
image: "self-hosting-cost-kitsu.png"
---

Kitsu ist kostenlos und Open Source, und rund 400 Studios betreiben es heute selbst gehostet. Die Lizenz kostet nichts. Ein guter Betrieb dagegen schon, und für ein Studio mit 50 Personen fällt die Rechnung höher aus, als die meisten Schätzungen vermuten lassen.

## Die kurze Antwort

Über zwei Jahre zahlt ein Studio mit 50 Personen für jede Option Folgendes:

| Option | Kosten über zwei Jahre | Was Ihr Team noch selbst macht |
|---|---|---|
| Kitsu Cloud, Production-Tarif | 36.000 € (30 € pro Nutzer und Monat, jährliche Abrechnung) | Nichts an der Infrastruktur |
| Kitsu Cloud, Studio-Tarif | 42.000 € (35 € pro Nutzer und Monat, jährliche Abrechnung) | Nichts an der Infrastruktur |
| Selbst gehostet, ernsthaft betrieben | Geschätzt 300 bis 600 Stunden Betrieb, plus Hardware | Alles |
| Selbst gehostet mit Partners (16 bis 100 Nutzer) | 7.000 € an Beiträgen, plus dieselben Stunden und dieselbe Hardware | Alles, mit einem direkten Draht zum CGWire-Team |

Die Zahl für das Selbsthosten setzt zwei geschulte Administratoren voraus, damit die Instanz nicht von einer Person abhängt, sowie getestete Wiederherstellungen.

Um beides zu vergleichen, teilen Sie den Cloud-Preis durch die Stunden. 36.000 € auf 300 Stunden sind 120 € pro Stunde; auf 600 Stunden sind es 60 € pro Stunde.

Liegen die Vollkosten eines qualifizierten Administrators in Ihrem Studio über diesem Wert, kostet ernsthaftes Selbsthosten mehr als die Cloud, noch bevor Sie einen einzigen Server gekauft haben. Das trifft auf die meisten Studios zu, die qualifiziertes IT-Personal beschäftigen.

Und dieser Vergleich schont das Selbsthosten noch, denn er misst nur den Durchschnitt. Der eigentliche Unterschied liegt in der Streuung.

## Warum die Durchschnittskosten die falsche Frage sind

Eine Tabelle der Gesamtbetriebskosten geht davon aus, dass jeder Monat wie der Durchschnittsmonat aussieht. In der Realität funktioniert Produktion nicht so.

Eine Instanz, die an einem Dienstag ausfällt, kostet ein paar Stunden Administrationszeit. Derselbe Ausfall zwei Wochen vor einer Lieferung stoppt aber die Reviews, friert die Aufgabenstatus ein und zieht den Administrator von allem anderen ab, während die Supervisoren warten. Die Stunden auf der Rechnung sind dieselben, aber die Kosten für die Produktion steigen schnell.

Selbsthosten lässt sich gut betreiben. Die Frage ist, ob Ihr Studio darauf eingestellt ist, die schlechten Wochen abzufedern, und was es kostet, so aufgestellt zu sein.

## Wohin die Stunden gehen

Die folgenden Zahlen sind unsere Schätzungen für ein Studio mit 50 Personen über zwei Jahre, auf Basis der in der [Dokumentation zum Selbsthosten](https://dev.kitsu.cloud/self-hosting/setup) beschriebenen Schritte. Ihre tatsächlichen Zahlen hängen von Ihrer Infrastruktur, Ihrem Update-Rhythmus und davon ab, wie viel davon Ihr Team bereits automatisiert.

| Aufgabe | Geschätzte Stunden über zwei Jahre | Grundlage |
|---|---|---|
| Erstinstallation und Härtung | 40 bis 80 | Manuelle Einrichtung von Python, Node, PostgreSQL, Redis, Webserver, Job-Queue und Volltextsuche |
| Updates und Schemamigrationen von Zou | 50 bis 100 | Aktualisieren des Zou-Pakets, Ausführen von `zou upgrade-db`, Aktualisieren des Kitsu-Frontends, vorheriges Testen auf Staging; ausgehend von einem geplanten Zyklus pro Quartal |
| Backups und Wiederherstellungstests | 50 bis 100 | Automatisieren der Datenbank-Dumps und der Sicherung des Preview-Ordners, dann ein monatlicher Test-Restore auf eine separate PostgreSQL-Instanz |
| Preview-Speicher | 20 bis 40 | Kapazitätsplanung und Volume-Erweiterungen; die Dokumentation empfiehlt das 2,5- bis 3-Fache der Größe aller hochgeladenen Dateien |
| SSO | 10 bis 30 | Konfiguration von LDAP, SAML oder OIDC, dann Pflege, wenn sich Ihr Identity Provider ändert |
| Sicherheitspatches | 50 bis 100 | Betriebssystem, PostgreSQL, Redis, Python- und Node-Abhängigkeiten, TLS-Zertifikate |
| Monitoring und Log-Rotation | 40 bis 80 | Alarmierung, Log-Verwaltung, Routineprüfungen, Erstreaktion auf Vorfälle |
| Zweiter Administrator und Runbooks | 40 bis 80 | Schulung einer zweiten Person, Aktualisierung der Abläufe, beide führen Updates und Wiederherstellungen durch |
| **Gesamt** | **300 bis 600** | |

Die Hardware kommt noch hinzu. Für 31 bis 80 Nutzer nennt die Dokumentation als empfohlenes Minimum 4 Kerne und 15 GB RAM, mit der Datenbank auf einer separaten VM und dem Preview-Ordner auf einem eigenen Volume.

Zwei Posten fehlen in internen Schätzungen oft: Wiederherstellungstests und der zweite Administrator. Genau diese beiden Posten entscheiden, ob der Rest der Tabelle bei einem Vorfall standhält.

## Risikoszenarien

Die Situationen, die in keinem Monatsdurchschnitt auftauchen. Keine davon erfordert mehr Pech, als eine Produktion über zwei Jahre normalerweise mit sich bringt.

### Eine Migration schlägt fehl

Ein Update von Zou beinhaltet eine Migration des Datenbankschemas. Bricht sie mittendrin ab oder verhält sich die neue Version mit Ihren Daten oder Ihren eigenen Integrationen anders, beschreibt die Update-Anleitung kein Downgrade. Ihr Weg zurück ist der Datenbank-Dump, den Sie vor dem Update erstellt haben, wiederhergestellt mit der vorherigen Zou-Version. Wurde dieser Dump nicht erstellt oder mit der falschen Version erstellt, wird aus dem Rollback eine Rekonstruktion.

### Ein Backup wurde nie wiederhergestellt

Die Dokumentation weist darauf hin, dass bei einer Datenbank-Wiederherstellung die API-Versionen von Quelle und Ziel übereinstimmen müssen, sonst passt das Schema womöglich nicht. Ein Studio, das ein Jahr lang über mehrere Updates hinweg jede Nacht seine Datenbank sichert, ohne je eine Sicherung wiederherzustellen, weiß nicht, ob seine Backups funktionieren. Preview-Dateien werden separat gesichert, mit Tools, die die Dokumentation Ihnen überlässt. Die erste echte Wiederherstellung ist oft der Moment, in dem eine Lücke entdeckt wird.

### Der Administrator geht

In einer selbst gehosteten Kitsu-Instanz stecken Entscheidungen: wo die Umgebungsdatei liegt, wie die Dienste gestartet werden, welches Speicher-Backend genutzt wird, was angepasst wurde und warum. Hat eine einzige Person diese Entscheidungen getroffen, gehen sie mit ihr. Die öffentliche Discord-Community ist aktiv und hilfsbereit, aber sie kann einer neuen Kraft nicht sagen, wie Ihre Instanz aufgebaut wurde.

### Die Preview-Festplatte läuft beim Rendern voll

Das Preview-Volumen wächst nicht linear. Es erreicht seinen Höhepunkt, wenn eine Produktion am meisten Arbeit hochlädt, und das ist meist kurz vor der Lieferung. Ist das Preview-Volume voll, stoppen Uploads und Transcoding, und Artists können keine Arbeit mehr zum Review einreichen. Ein Volume zu erweitern ist an einem ruhigen Tag Routine und stressig, wenn fünfzig Leute darauf warten.

### Ein Vorfall trifft auf eine Deadline

Die Wiederherstellungszeit setzt sich zusammen aus Diagnose, Datenbank-Wiederherstellung, Preview-Dateien und der Prüfung, ob sich die Integrationen wieder verbinden. In dieser Zeit können Supervisoren keine Reviews machen, Producer sehen keinen Status, und Artists arbeiten ohne Feedback. Diese Kosten misst man in Produktionstagen.

## Welche Option zu Ihrem Studio passt

Die Antwort hängt von Ihrem Team ab, nicht von Ihren Vorlieben in Sachen Infrastruktur.

- **Sie haben keine eigene IT.** Nutzen Sie Kitsu Cloud. Selbsthosten ohne verantwortliche Person bedeutet, dass die obigen Szenarien eintreten, ohne dass jemand darauf vorbereitet ist.
- **Sie haben einen Administrator.** Selbsthosten ist möglich, aber die Instanz hängt von der Verfügbarkeit und dem Gedächtnis einer Person ab. Wenn Sie diesen Weg gehen, treten Sie mindestens dem [Partners-Programm](/partners) bei (3.500 € pro Jahr für 16 bis 100 Nutzer), damit es einen direkten Draht zum CGWire-Team gibt, wenn etwas kaputtgeht, und akzeptieren Sie die Abhängigkeit bewusst statt stillschweigend. Partners ist kein Supportvertrag mit SLA; es ist der Zugang zu den Menschen, die Kitsu entwickeln.
- **Sie haben zwei geschulte Administratoren und dokumentierte Prozesse.** Selbsthosten ist tragfähig. „Dokumentiert“ heißt: schriftliche Runbooks für Updates und Wiederherstellungen, regelmäßige Wiederherstellungstests und beide Personen haben jeden Ablauf tatsächlich selbst durchgeführt. Partners wird trotzdem empfohlen, für den Zugang zum Team bei Problemen, die über Ihr eigenes Setup hinausgehen.

Wenn Ihr Studio seine Daten auf eigenen Servern braucht, aber nicht zum dritten Zweig passt, **ist das verwaltete On-Premise genau für diesen Fall gedacht**: CGWire betreibt Kitsu auf Ihrer Infrastruktur.

## Die Cloud ist eine Versicherung, keine Ersparnis

Kitsu Cloud nimmt Ihnen Arbeit ab, weil IT-Arbeit schon im Durchschnittsmonat teuer ist. Vor allem aber nimmt sie Ihnen die Risiken des Selbsthostens ab: die gescheiterte Migration, das ungetestete Backup, den Weggang, die volle Festplatte, den Ausfall vor einer Deadline. Diese Risiken gehen an ein Team über, das viele Instanzen betreibt und sich laufend darum kümmert.

Wenn Ihr Studio diese Streuung selbst tragen kann, ist Selbsthosten eine legitime Wahl, und viele Studios machen das gut. Wenn Sie ernsthaft selbst hosten, ist Partners das Minimum.

Der Vergleich aller vier Optionen steht auf der Seite [Cloud, Partner oder selbst gehostet](/self-hosted).
