# Aufgabe 3 · BPMN-Diagramme lesen

BPMN steht für **Business Process Model and Notation**. Beim Lesen zuerst die Teilnehmer und ihre Zuständigkeiten bestimmen, dann den Ablauf und die Kommunikation verfolgen. [AB01_Einstieg_BPMN, S. 1–4](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB01_Einstieg_BPMN.pdf#page=1) · [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt)

| Element | Erkennungsmerkmal | Bedeutung beim Lesen |
| --- | --- | --- |
| Pool und Lane | Rahmen eines Teilnehmers und seine Unterteilungen | Der Pool steht für einen Teilnehmer. Eine Lane ordnet Aktivitäten darin einer Rolle, Abteilung oder einem System zu. |
| Startereignis | Kreis mit dünnem Rand | Auslöser des Ablaufs, etwa eine eintreffende Nachricht. |
| Zwischenereignis | Doppelkreis | Ereignis während des Ablaufs, etwa eine Nachricht oder ein Timer. |
| Endereignis | Kreis mit dickem Rand | Ende eines Pfades, gegebenenfalls mit benanntem Ergebnis. |
| Aktivität (Task) | Rechteck mit abgerundeten Ecken | Arbeitsschritt, zum Beispiel „Bestellung erfassen“. |
| Gateway | Raute, etwa mit ×, + oder ○ | XOR wählt genau einen Pfad, AND verzweigt parallel, OR wählt einen oder mehrere zutreffende Pfade. |
| Sequenzfluss | Durchgezogener Pfeil | Abfolge innerhalb eines Pools. Darf Lanes wechseln. |
| Nachrichtenfluss | Gestrichelter Pfeil mit offenem Pfeilkopf | Kommunikation zwischen unterschiedlichen Pools. |
| Datenobjekt | Blatt mit umgeknickter Ecke | Information, die verwendet oder erzeugt wird. |

![BPMN-Symbole mit Flüssen und Poolstruktur](assets/bpmn-symbols.png)

Quellen · [AB01_Einstieg_BPMN, S. 3–4](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB01_Einstieg_BPMN.pdf#page=3) · [AB0_Elemente_BPMN2.0, S. 1–4](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB0_Elemente_BPMN2.0.pdf#page=1)

**Vorgehen beim Lesen.** Je Lane die sichtbaren Aktivitäten sammeln und daraus einen Satz zur Zuständigkeit bilden. Anschließend vom Startereignis durch die Gateways bis zu den Enden gehen. Bei jeder Kommunikation Sender, Empfänger, Nachricht und Auswirkung auf den weiteren Ablauf benennen. [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt) · [AB01_Einstieg_BPMN, S. 2–4](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB01_Einstieg_BPMN.pdf#page=2)

## Übung A · Bestellung im Online-Shop

Der Pool **ONLINE-SHOP** enthält die Lanes **Bestellabwicklung** und **Lager**. Der Kunde ist als eigener Pool modelliert. Der Online-Shop ist hier das Gegenüber des Kunden. Im Hinweis zur Klassenarbeit wird ein Zulieferer als Gegenüber genannt. Das Prinzip des Nachrichtenaustauschs lässt sich an beiden Konstellationen prüfen. [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt) · [AB02_BPMN_modellieren, S. 2](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB02_BPMN_modellieren.pdf#page=2) · [Aufgabe_2_Bestellprozess_BPMN.drawio](../01-Einstieg_Management_Prozesse/03-BPMN2.0/Aufgabe_2_Bestellprozess_BPMN.drawio)

![BPMN eines Online-Shops mit Kundenpool, Bestellabwicklung und Lager](assets/online-shop.png)

1. Welche Aufgaben übernimmt jede Lane?
2. Welche Nachrichten gehen vom Kunden an den Shop und welche zurück?
3. Was entscheidet das XOR-Gateway „Alle Artikel vorrätig?“? Wie endet jeder Pfad aus Sicht des Kunden?

Diese Lesefragen greifen das vorliegende Modell und die Arbeitsschritte im Lehrerhinweis auf. Das Arbeitsblatt enthält auch den ursprünglichen Modellierungsauftrag. [AB02_BPMN_modellieren, S. 2](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB02_BPMN_modellieren.pdf#page=2) · [Tipps von der Lehrkraft.txt](../Tipps%20von%20der%20Lehrkraft.txt) · [Aufgabe_2_Bestellprozess_BPMN.drawio](../01-Einstieg_Management_Prozesse/03-BPMN2.0/Aufgabe_2_Bestellprozess_BPMN.drawio)

## Übung B · Workshop organisieren

![Workshop-Prozess mit Sekretariat, Teilnehmern, Hotel und Bildungsträger](assets/conference.png)

Identifizieren Sie die Akteure, Ereignisse, Aufgaben und Entscheidungspunkte. Erklären Sie den Ablauf und die Rolle von Tagungshotel und Bildungsträger. Die Beschriftung „Teilnehmerzahl feststellen“ steht in einem Aufgabenrechteck. Beschreiben Sie die anschließende Raute und ihre Bedingungen gesondert. [AB02_BPMN_modellieren, S. 1](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB02_BPMN_modellieren.pdf#page=1)

## Übung C · Support zwischen Klinik und Dienstleister

![Supportprozess zwischen Beschäftigten der Klinik, Krankenhaus-IT und externem Support](assets/clinic-support.png)

Die Krankenhaus-IT der FIT Medical GmbH ist erste Anlaufstelle. Folgen Sie im Diagramm einem Anliegen, das sie nicht selbst lösen kann. An welcher Stelle geht ein Ticket an AMAG Soft, wann wird es dort funktional eskaliert und an wen geht die Rückmeldung? Das Arbeitsblatt fragt auch nach dem Nutzen dieses Single Point of Contact für beide Unternehmen. [AB06_BPMN - IHK, S. 1–2](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB06_BPMN%20-%20IHK.pdf#page=1)

## Zwei Beispiele mit Schrittfolge

### Bestellung mit Bonitätsprüfung

![Bestellprozess mit den Lanes Verkauf, Finanzen und Warenlager](assets/order-ihk.png)

Verkauf erfasst die Bestellung. Finanzen prüft die Kreditwürdigkeit. Bei negativer Prüfung endet die Bestellung mit „fehlgeschlagen“. Nach positiver Prüfung verzweigt das Modell nach Lagerbestand. Bei verfügbarer Ware führt das Lager die Bestellung aus. Die Rechnung wird im dargestellten Ablauf auch auf dem Pfad ohne verfügbaren Lagerbestand verschickt. Dieser Pfad gehört zum abgebildeten Beispiel. [AB01_Einstieg_BPMN, S. 2](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB01_Einstieg_BPMN.pdf#page=2)

### Probetraining und Vertragsabschluss

![Probetraining mit Entscheidungsstellen und zwei Zeitereignissen](assets/trial-training.png)

Nach dem Erstkontakt führt ein Pfad zur Terminvereinbarung. Auf dem anderen Pfad folgt nach zwei Wochen ein erneutes Angebot. Danach zeigt das Modell den Abschluss eines Neuvertrags oder nach zwei Wochen das Streichen von der Liste. Verfolgen Sie jeden Pfad und erklären Sie die Rolle von Kreisen, Rauten und Pfeilen. [AB01_Einstieg_BPMN, S. 4](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB01_Einstieg_BPMN.pdf#page=4)

![Checkliste aus dem Unterricht zu Ereignissen, Gateways, Lanes und Flüssen](assets/bpmn-checklist.png)

Auf Seite 4 meldet Poppler einen Fehler beim Entpacken eines PDF-Datenstroms. Der hier verwendete Text, die Checkliste und das Diagramm wurden mit PyMuPDF gelesen und anhand der gerenderten Seite abgeglichen. Die Formulierung „genau ein Startereignis“ auf der Seite gilt für die Übung. [AB01_Einstieg_BPMN, S. 4](../01-Einstieg_Management_Prozesse/03-BPMN2.0/AB01_Einstieg_BPMN.pdf#page=4)

[Решения и разборы](solutions.md#bpmn) · [Резервные упражнения и схемы с ошибками](reserve.md)
