# Aufgabe 2a · SLA und Verfügbarkeit

## Begriff und Rechenweg

Ein **Service Level Agreement (SLA)** vereinbart messbare Serviceziele zwischen Dienstleister und Kunde. Beispiele sind Verfügbarkeit und Reaktionszeiten bei Störungen. Die vereinbarte Verfügbarkeit gilt für einen definierten Zeitraum. [AB4_Prozess_der_IT-Landschaft - SLA, S. 1](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB4_Prozess_der_IT-Landschaft%20-%20SLA.pdf#page=1) · [AB06_BPMN - IHK, S. 1–2](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB06_BPMN%20-%20IHK.pdf#page=1)

1. Gesamtzeit bestimmen. Bei einem 365-Tage-Jahr im 24/7-Betrieb sind das `365 × 24 × 60 = 525 600 Minuten`.
2. Prozentwert in einen Anteil umrechnen. `V = Verfügbarkeit in Prozent / 100`.
3. Anteil der Nichtverfügbarkeit bestimmen. `1 − V`.
4. Maximale Ausfallzeit berechnen. `T_Ausfall = T_Gesamt × (1 − V)`.
5. Ergebnis in der verlangten Einheit angeben und erst am Schluss nach Vorgabe runden.

Der Hinweis der Lehrkraft zum Prozentanteil ist im Original ohne Rechenzeichen gesetzt. Gemeint ist `100 % − garantierte Verfügbarkeit`. Im Aufgabenblatt AB4 wird `V` in der Formel als Dezimalanteil eingesetzt. [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt) · [AB4_Prozess_der_IT-Landschaft - SLA, S. 2](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB4_Prozess_der_IT-Landschaft%20-%20SLA.pdf#page=2)

## Übungen

| Aufgabe | Gegebene Werte | Gefragtes Ergebnis |
| --- | --- | --- |
| AB4, Aufgabe bd | 99,999 % Verfügbarkeit, 365 Tage pro Jahr, ein Monat entspricht 1/12 Jahr | Maximale Ausfallzeit in Minuten pro Jahr, auf volle Minuten gerundet, mit Rechenweg |
| IHK, Aufgabe ba | 99,99 % garantierte Up-Time, 24/7-Betrieb | Rechnerisch prüfen, ob „weniger als eine halbe Stunde pro Jahr“ stimmt |
| AB4, Monatsaufgabe 1 | 97,8 %, vier Stunden geplante Wartung pro Tag, 30 Tage | Monatliche Ausfallzeit in Stunden |
| AB4, Monatsaufgabe 2 | 99,9 %, eine Stunde geplante Wartung pro Tag, 30 Tage | Monatliche Ausfallzeit in Stunden |

Für die Monatsaufgaben gibt AB4 die Summe aus geplanter und ungeplanter Ausfallzeit vor. Die Bezugszeit für den Prozentanteil ist nicht ausdrücklich festgelegt. Diese Aufgaben erst nach den beiden eindeutigen Jahresaufgaben bearbeiten und die Annahme zur Bezugszeit mit angeben. [AB4_Prozess_der_IT-Landschaft - SLA, S. 2](../01-Einstieg_Management_Prozesse/01-Einstieg_Management_Prozesse/AB4_Prozess_der_IT-Landschaft%20-%20SLA.pdf#page=2) · [AB06_BPMN - IHK, S. 1](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB06_BPMN%20-%20IHK.pdf#page=1)

[Решения и разборы](solutions.md#sla)
