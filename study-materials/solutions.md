# Lösungen und Besprechung

Die Musterlösungen aus dem Unterricht sind als solche gekennzeichnet. Die übrigen Antworten wurden für diese Zusammenstellung aus den verlinkten Aufgaben hergeleitet.

## Incident Management

### Übung A · E-Mail-Virus

- **Ursache und Schwachstelle.** Virensignaturen werden sporadisch aktualisiert und ein automatisierter Update-Mechanismus fehlt. Dadurch können die Schutzprogramme auf den neu gemeldeten Virus nicht schnell genug reagieren.
- **Technische Auswirkung.** Ausbreitung im internen Netz, Löschung von Office-Dokumenten, Abschaltung von Rechnern und Trennung der Mailserver vom Internet.
- **Betriebliche Auswirkung.** Der IT-Betrieb kommt fast vollständig zum Erliegen. Arbeiten mit den betroffenen Daten und Diensten können sich verzögern. Das Szenario benennt kein konkretes Projekt.
- **Incident Management.** Betroffene Systeme und Dienste erfassen, den Vorfall priorisieren, betroffene Rechner isolieren und eine sichere Wiederaufnahme des Betriebs koordinieren.
- **Problem Management.** Ermitteln, warum Updates und Eindämmung nicht rechtzeitig griffen, die Ursache belegen und Verbesserungen anstoßen. Das Arbeitsblatt nennt für den Rollout automatischer Updates zusätzlich Change Management.
- **Sofortmaßnahme.** Betroffene Rechner vom Netz trennen, um weitere Ausbreitung zu begrenzen. Falls ein Dienst vorläufig anders bereitgestellt wird, darf der Ersatzbetrieb keine kompromittierten Geräte wieder anbinden.

Herleitung und Musterlösung · [AB2_Prozess_der_IT-Landschaft_beleuchten, S. 3](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB2_Prozess_der_IT-Landschaft_beleuchten.pdf#page=3) · [AB2_Prozess_der_IT-Landschaft_beleuchten Lösungen, S. 4](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB2_Prozess_der_IT-Landschaft_beleuchten%20L%C3%B6sungen.pdf#page=4) · [AB2_Prozess_der_IT-Landschaft_beleuchten Lösungen, S. 9](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB2_Prozess_der_IT-Landschaft_beleuchten%20L%C3%B6sungen.pdf#page=9) · [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt)

### Übung B · Ausfall interner Dienste

Mindestens fünf bekannte Betroffene aus unterschiedlichen Abteilungen auf derselben Etage und zwei gestörte interne Dienste sprechen für eine gemeinsame Störung. Das Internet bleibt erreichbar. Die Serverwarnung und die nächtliche Firewalländerung sind Hinweise. Als mögliche Ursachen kommen unter anderem Webdienst, interne Netzverbindung oder Firewallregel infrage.

Der Ausfall ist ein Incident. Das Problem Management prüft die zugrunde liegende Ursache. Die Musterlösung schlägt **P2 – Hoch** vor, weil mehrere Abteilungen und Dienste betroffen sind. Geschäftliche Auswirkungen auf den Dokumentenaustausch sind plausibel, der vollständige Stillstand ganzer Abteilungen ist aus dem Bericht nicht ableitbar.

Vorgehen aus der Musterlösung. Meldungen zusammenführen, Erreichbarkeit prüfen, Server- und Monitoringdaten auswerten, Firewalländerung und Protokolle kontrollieren, Ursache eingrenzen und eine abgestimmte Maßnahme dokumentieren. [AB0_Systemlösungen_sichere Abläufe_im_Unternehmen - Lösungen, S. 1–7](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB0_Systeml%C3%B6sungen_sichere%20Abl%C3%A4ufe_im_Unternehmen%20-%20L%C3%B6sungen.pdf#page=1) · [AB0_Systemlösungen_sichere Abläufe_im_Unternehmen, S. 1–3](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB0_Systeml%C3%B6sungen_sichere%20Abl%C3%A4ufe_im_Unternehmen.pdf#page=1)

### Übung C · Phishing und Ransomware

Beim Phishing sind die preisgegebenen Zugangsdaten der direkte Einfallspunkt. Ein möglicher erster Schritt ist, betroffene Konten zu sperren und den Zugriff einzugrenzen. Beim Ransomware-Fall sind Produktionsausfall und fehlende Wiederanlaufplanung die zentralen betrieblichen Probleme. Die Quelle nennt Incident Management beim Phishing sowie IT Service Continuity Management und Problem Management beim Ransomware-Fall. [AB5_Prozess_der_IT-Landschaft_beleuchten_Übung, S. 4](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB5_Prozess_der_IT-Landschaft_beleuchten_%C3%9Cbung.pdf#page=4)

## SLA

| Aufgabe | Rechnung | Ergebnis |
| --- | --- | --- |
| Jahresaufgabe AB4 | `525 600 × (1 − 0,99999) = 5,256 min` | **5 Minuten pro Jahr**, nach Aufgabenstellung auf volle Minuten gerundet |
| Jahresaufgabe IHK | `525 600 × (1 − 0,9999) = 52,56 min` | **52,56 Minuten pro Jahr**. Die Behauptung „weniger als eine halbe Stunde“ ist falsch. |

Quellen · [AB4_Prozess_der_IT-Landschaft - SLA, S. 2](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB4_Prozess_der_IT-Landschaft%20-%20SLA.pdf#page=2) · [AB06_BPMN - IHK, S. 1](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB06_BPMN%20-%20IHK.pdf#page=1)

Bei den Monatsaufgaben zählt die Aufgabenstellung geplante und ungeplante Ausfälle zusammen. Wird die Verfügbarkeit auf die Zeit **außerhalb** des täglichen Wartungsfensters bezogen, lauten die Rechnungen wie folgt.

| Aufgabe | Geplante Wartung | Ungeplanter Ausfall | Summe |
| --- | --- | --- | --- |
| 97,8 % | `30 × 4 h = 120 h` | `(720 h − 120 h) × 0,022 = 13,2 h` | **133,2 h** |
| 99,9 % | `30 × 1 h = 30 h` | `(720 h − 30 h) × 0,001 = 0,69 h` | **30,69 h** |

Wird laut Vertrag stattdessen der ganze 30-Tage-Monat als Bezugszeit für den **ungeplanten** Anteil verwendet, ergeben sich `120 h + 720 h × 0,022 = 135,84 h` bzw. `30 h + 720 h × 0,001 = 30,72 h`. Entscheidend ist, welche Ausfallarten und Zeiträume der Prozentwert umfasst. [AB4_Prozess_der_IT-Landschaft - SLA, S. 2](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB4_Prozess_der_IT-Landschaft%20-%20SLA.pdf#page=2)

## Prozessarten

### Übung A · Gemischte Szenarien

| Nr. | Beispielzuordnung | Begründung |
| --- | --- | --- |
| 1 | Managementprozess bei Automotive AG | Die Entscheidung zur Verlagerung der gesamten ERP-Lösung ist eine strategische Weichenstellung. |
| 2 | Unterstützungsprozess bei Automotive AG, Kernprozess beim beauftragten IT-Dienstleister | Die Lösung hält die Fertigung technisch aufrecht und ist auf Anbieterseite eine Kundenleistung. |
| 3 | Unterstützungsprozess bei Automotive AG | Die Bearbeitung der Passwortmeldung ermöglicht die interne Arbeit. |
| 4 | Managementprozess bei Automotive AG | Die Geschäftsführung legt die langfristige Ausrichtung fest. |
| 5 | Kernprozess beim IT-Dienstleister, sofern Kundenserver betreut werden | Das Einspielen von Updates ist dann Teil der angebotenen Betriebsleistung. Geht es um eigene Server, ist es interne Unterstützung. |
| 6 | Unterstützungsprozess bei Automotive AG, wenn die technische Schnittstelle betrachtet wird | Die Schnittstelle unterstützt den Bestell- bzw. Beschaffungsablauf. Wird der gesamte wertschöpfende Logistikablauf betrachtet, kann die Schnittstelle darin liegen. |
| 7 | Unterstützungsprozess bei Automotive AG | Zeiterfassung und Urlaubsplanung sind interne Personalfunktionen. |
| 8 | Managementprozess bei Automotive AG, Kernprozess beim IT-Dienstleister als vertragliche Beratung | Auf Kundenseite steuert die Strategie den Umgang mit Informationssicherheit, auf Anbieterseite ist ihre Erstellung eine Kundenleistung. |

Quellen · [AB2_Wertschöpfungskettendiagramm, S. 1–2](../01-Einstieg_Management_Prozesse/02-Aufbau-%20und%20Ablauforganisation/AB2_Wertsch%C3%B6pfungskettendiagramm.pdf#page=1) · [AB1_Arbeits_und_Geschäftsprozesse_im_Überblick, S. 1–2](../01-Einstieg_Management_Prozesse/02-Aufbau-%20und%20Ablauforganisation/AB1_Arbeits_und_Gesch%C3%A4ftsprozesse_im_%C3%9Cberblick.pdf#page=1) · [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt)

### Übung B · Automotive AG

| Prozess | Einordnung und Grund |
| --- | --- |
| ERP-System betreiben | Unterstützungsprozess. Der IT-Betrieb ermöglicht die Produktionsplanung. Die Fertigung selbst ist ein Kernprozess. |
| Drucker-Ticketsystem betreiben | Unterstützungsprozess. Das System unterstützt interne Arbeitsplätze. |
| IT-Sicherheitsstrategie entwickeln | Managementprozess. Sie bestimmt Sicherheitsziele und Vorgaben. |
| IPsec-VPN betreiben | Unterstützungsprozess. Die Verbindung ermöglicht den Datenaustausch mit Zulieferern. |
| Lohnbuchhaltungssystem einführen | Unterstützungsprozess. Das System dient der internen Lohnabrechnung. Eine darüberliegende strategische Investitionsentscheidung wäre gesondert zu beurteilen. |

Quellen · [AB3_Prozesszuordnungen, S. 1](../01-Einstieg_Management_Prozesse/02-Aufbau-%20und%20Ablauforganisation/AB3_Prozesszuordnungen.pdf#page=1) · [AB1_Arbeits_und_Geschäftsprozesse_im_Überblick, S. 1–2](../01-Einstieg_Management_Prozesse/02-Aufbau-%20und%20Ablauforganisation/AB1_Arbeits_und_Gesch%C3%A4ftsprozesse_im_%C3%9Cberblick.pdf#page=1) · [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt)

## BPMN

### Übung A · Online-Shop

- **Bestellabwicklung** erfasst die Bestellung und bearbeitet sie bei vollständiger Verfügbarkeit. Bei Fehlbestand informiert sie den Kunden. **Lager** prüft den Bestand und versendet die Ware im Erfolgsfall.
- Die Bestellung geht vom Kunden an den Shop. Vom Shop zurück geht eine Absage oder Versandbestätigung. Die gestrichelten Pfeile verbinden die getrennten Pools.
- Das XOR „Alle Artikel vorrätig?“ entscheidet über Bearbeitung und Versand oder Absage. Der Kunde wartet an einem ereignisbasierten Gateway auf die Antwort und erreicht im gezeigten Modell abhängig von der Nachricht einen der beiden Endpunkte.

Quellen · [Aufgabe_2_Bestellprozess_BPMN.drawio](../01-Einstieg_Management_Prozesse/03-BPMN2.0/Aufgabe_2_Bestellprozess_BPMN.drawio) · [AB02_BPMN_modellieren, S. 2](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB02_BPMN_modellieren.pdf#page=2)

### Übung B · Workshop

Das Sekretariat prüft die Rückmeldung und führt bei Bedarf eine telefonische Rücksprache mit dem Teilnehmer. Danach stellt es die Teilnehmerzahl fest. Bei **mehr als 25** bucht das Sekretariat ein Tagungshotel, bei **bis zu 25** legt es den Veranstaltungsort beim Bildungsträger fest. Hotel bzw. Bildungsträger bestätigen die jeweilige Wahl. Anschließend organisiert das Sekretariat das Catering.

Das Diagramm ordnet alle vier Beteiligten als Lanes im Pool „Workshop“ an und zeigt durchgezogene Sequenzflüsse. In einem Kollaborationsmodell mit eigenem Pool für Hotel oder Bildungsträger wären die Kommunikation über Poolgrenzen und die internen Ablaufpfade getrennt zu modellieren. [AB02_BPMN_modellieren, S. 1](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB02_BPMN_modellieren.pdf#page=1) · [AB01_Einstieg_BPMN, S. 3–4](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB01_Einstieg_BPMN.pdf#page=3)

### Übung C · Klinik und Dienstleister

Die Krankenhaus-IT holt eine Beschreibung ein und prüft, ob sie den Fall selbst lösen kann. Wenn das nicht möglich ist, legt sie ein Ticket für den externen Support an. AMAG Soft bearbeitet es im First Level und leitet das Anliegen funktional an eine fachlich zuständige Stelle weiter, wenn der erste Lösungsversuch scheitert. Sobald eine Lösung vorliegt, geht die Rückmeldung an die Krankenhaus-IT. Diese informiert den Beschäftigten. Die Klinik hat damit eine zentrale Anlaufstelle, während AMAG Soft über einen definierten Kontakt Anfragen und Rückmeldungen bündeln kann. [AB06_BPMN - IHK, S. 1–2](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB06_BPMN%20-%20IHK.pdf#page=1)
