# Aufgabe 1 · Sicherheitsvorfall und IT-Management

## Einen Vorfall auswerten

| Aspekt | Leitfrage |
| --- | --- |
| Auslöser und Ursache | Was ist passiert? Welche Schwachstelle hat es ermöglicht? Was ist belegt, was ist eine Hypothese? |
| Technische Auswirkungen | Welche Systeme, Dienste oder Daten sind betroffen? Was funktioniert weiterhin? |
| Auswirkungen auf Projekt und Betrieb | Welche Arbeiten stehen still oder verzögern sich? Welche Folgen sind tatsächlich beschrieben und welche sind möglich? |

Bei jeder Prozessnennung drei Punkte ausformulieren. **Ziel**, typische **Aufgaben** und **Nutzen im konkreten Fall**. Aus einer technischen Störung allein folgt noch kein bestätigter Sicherheitsangriff. [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt) · [AB0_Systemlösungen_sichere Abläufe_im_Unternehmen - Lösungen, S. 1](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB0_Systeml%C3%B6sungen_sichere%20Abl%C3%A4ufe_im_Unternehmen%20-%20L%C3%B6sungen.pdf#page=1) · [AB0_Systemlösungen_sichere Abläufe_im_Unternehmen - Lösungen, S. 4](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB0_Systeml%C3%B6sungen_sichere%20Abl%C3%A4ufe_im_Unternehmen%20-%20L%C3%B6sungen.pdf#page=4)

| Prozess | Ziel | Typische Aufgaben |
| --- | --- | --- |
| Incident Management | Den gestörten Dienst möglichst schnell und sicher wieder nutzbar machen | Meldung erfassen, Auswirkung und Dringlichkeit bewerten, Vorfall priorisieren, Betroffene informieren, bei Bedarf eskalieren und einen Workaround einsetzen. |
| Problem Management | Die zugrunde liegende Ursache ermitteln und Wiederholungen verhindern oder ihre Folgen verringern | Hinweise und Vorfälle auswerten, Hypothesen prüfen, Ursache und Workarounds dokumentieren und bei Bedarf eine dauerhafte Änderung anstoßen. |

Quellen · [AB0_Systemlösungen_sichere Abläufe_im_Unternehmen - Lösungen, S. 4](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB0_Systeml%C3%B6sungen_sichere%20Abl%C3%A4ufe_im_Unternehmen%20-%20L%C3%B6sungen.pdf#page=4) · [AB2_Prozess_der_IT-Landschaft_beleuchten Lösungen, S. 1](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB2_Prozess_der_IT-Landschaft_beleuchten%20L%C3%B6sungen.pdf#page=1) · [AB2_Prozess_der_IT-Landschaft_beleuchten Lösungen, S. 2](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB2_Prozess_der_IT-Landschaft_beleuchten%20L%C3%B6sungen.pdf#page=2)

**Sofortmaßnahme bei vermuteter Malware.** Einen betroffenen Rechner vom Netzwerk trennen, damit sich die Schadsoftware nicht auf weitere Systeme ausbreitet. Die Maßnahme wirkt unmittelbar und ersetzt die nachfolgende Analyse und sichere Wiederherstellung nicht. [AB2_Prozess_der_IT-Landschaft_beleuchten Lösungen, S. 9](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB2_Prozess_der_IT-Landschaft_beleuchten%20L%C3%B6sungen.pdf#page=9)

## Übung A · E-Mail-Virus beim Zulieferer

Ein Zulieferer der Automotive AG aktualisiert seine Virensignaturen unregelmäßig, meist mit Betriebssystem-Updates. Bei einem neuen, schnell verbreiteten E-Mail-Virus fehlt ein automatisierter Update-Mechanismus. Die Mailserver werden vom Internet getrennt. Der Virus hat sich bereits intern ausgebreitet und löscht Office-Dokumente. Die Rechner werden heruntergefahren, um sie anschließend manuell zu reinigen und zu aktualisieren. Der IT-Betrieb kommt fast vollständig zum Erliegen.

1. Arbeiten Sie die Fehler und ihre Ursachen heraus. Trennen Sie technische Folgen von betrieblichen Folgen.
2. Erläutern Sie, wie Incident Management und Problem Management in diesem Fall helfen.
3. Beschreiben Sie einen kurzfristigen Workaround und erklären Sie seinen Zweck.

Quellen · [AB2_Prozess_der_IT-Landschaft_beleuchten, S. 3](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB2_Prozess_der_IT-Landschaft_beleuchten.pdf#page=3) · [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt)

## Übung B · Ausfall interner Dienste im Verwaltungsgebäude

Bei der Automotive AG fällt gegen 08:15 Uhr der Intranet-Zugriff eines Mitarbeiters aus. Rund zehn Minuten später melden vier weitere Personen aus verschiedenen Bereichen denselben Timeout. Alle arbeiten auf derselben Etage. Das Internet ist erreichbar, Intranet und internes Dokumentenmanagement sind es nicht. Das Monitoring meldet Warnungen am Intranet-Server. Die Firewall-Konfiguration wurde in der Nacht automatisiert aktualisiert.

1. Welche Hinweise sprechen gegen einen einzelnen Arbeitsplatzfehler? Welche Ursachen kommen infrage?
2. Begründen Sie die Einordnung als Incident. Erläutern Sie, wann das Problem Management beteiligt wird.
3. Beschreiben Sie Auswirkungen und Priorität. Welche Maßnahmen würden Sie als Nächstes ergreifen?

Quelle · [AB0_Systemlösungen_sichere Abläufe_im_Unternehmen, S. 1–3](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB0_Systeml%C3%B6sungen_sichere%20Abl%C3%A4ufe_im_Unternehmen.pdf#page=1)

## Übung C · Zwei weitere Sicherheitsvorfälle

| Szenario | Ausgangslage |
| --- | --- |
| Phishing-Angriff | Beschäftigte geben Zugangsdaten über gefälschte E-Mails preis. Unbefugte erhalten Zugriff. |
| Ransomware in der Produktion | Produktionssysteme fallen aus. Ein Backup- oder Wiederherstellungsplan fehlt. Im Szenario wurde Lösegeld gezahlt. |

Ziehen Sie je Szenario aus den bekannten Fakten Schlüsse zu Ursache, Auswirkungen und passenden Prozessen. Die Quelle enthält Lösungshinweise zu beiden Fällen. [AB5_Prozess_der_IT-Landschaft_beleuchten_Übung, S. 4](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB5_Prozess_der_IT-Landschaft_beleuchten_%C3%9Cbung.pdf#page=4)

[Решения и разборы](solutions.md#incident-management)
