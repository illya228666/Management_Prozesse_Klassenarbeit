const binary = (prompt, correct, feedback) => choice(prompt, pair(["Верно", "Неверно"], ["Richtig", "Falsch"]), correct ? 0 : 1, feedback);
const match = (prompt, rows, options, answers, reasons) => ({ prompt, rows, options, answers, reasons });

// Legacy IDs carry the previous version's outcomes. New questions use named IDs.
for (const topic of topics) {
  topic.questions.forEach((item, index) => { item.id = String(index); });
}
const [incident, sla, process, bpmnTopic] = topics;
incident.questions.splice(2, 0, {
  id: "match",
  ...match(
    pair("Сопоставьте наблюдения после сбоя с их ролью в анализе.", "Ordnen Sie die Beobachtungen nach der Störung ein."),
    pair(["Команда отложила отгрузку", "Журнал показывает отказ хранилища", "Предположительно отказ вызвало обновление"], ["Der Versand fiel für einen Vormittag aus", "Das Dateisystem meldete Schreibfehler", "Ein Speicherdefekt wird vermutet"]),
    pair(["Техническое последствие", "Гипотеза о причине", "Последствие для работы"], ["Technische Folge", "Hypothese zur Ursache", "Betriebliche Folge"]),
    [2, 0, 1],
    pair(["Отгрузка относится к работе компании.", "Отказ хранилища затронул техническую систему.", "Причину ещё нужно подтвердить."], ["Der Versand betrifft die Arbeit des Betriebs.", "Schreibfehler betreffen das technische System.", "Der Defekt muss als Ursache noch belegt werden."])
  )
});
incident.questions.push({
  id: "containment",
  ...binary(
    pair("Изоляция заражённой рабочей станции может ограничить распространение, даже если причина заражения ещё неизвестна.", "Ein vorläufiger Workaround kann den Betrieb wieder ermöglichen, obwohl die Ursache noch untersucht wird."),
    true,
    pair("Изоляция ограничивает контакт с другими системами. Расследование причины продолжается отдельно.", "Incident Management kann die Nutzung vorläufig ermöglichen. Problem Management untersucht parallel die Grundursache.")
  )
});
sla.diagram = pair(
  ["365 × 24 × 60 = 525 600 мин", "100 % − 99,6 % = 0,4 % = 0,004", "525 600 × 0,004 = 2 102,4 мин"],
  ["365 × 24 × 60 = 525 600 min", "100 % − 99,4 % = 0,6 % = 0,006", "525 600 × 0,006 = 3 153,6 min"]
);
sla.questions.splice(1, 0, {
  id: "calculation",
  ...textAnswer(
    pair("SLA обещает 99,95 % за 365 дней при работе 24/7. Покажите ход вычисления годового простоя и запишите результат в минутах и часах.", "Ein Service garantiert 99,97 % Verfügbarkeit über 365 Tage im 24/7-Betrieb. Zeigen Sie den Rechenweg bis zur zulässigen Ausfallzeit in Minuten und Stunden."),
    pair("Проверьте три шага: 365 × 24 × 60 = 525 600 мин. Доля простоя 0,05 % = 0,0005. 525 600 × 0,0005 = 262,8 мин, или 4,38 ч.", "Vergleichen Sie drei Schritte: 365 × 24 × 60 = 525 600 min. Ausfallanteil 0,03 % = 0,0003. 525 600 × 0,0003 = 157,68 min bzw. 2,628 h.")
  )
});
sla.questions.push({
  id: "scope",
  ...textAnswer(
    pair("Коллега умножил 525 600 минут на 0,2 для SLA с доступностью 99,8 %. Найдите ошибку и покажите исправление.", "Ein Kollege rechnet für 99,7 % Verfügbarkeit mit 525 600 × 0,3. Erklären Sie den Fehler und korrigieren Sie das Ergebnis."),
    pair("0,2 — число процентов. Доля равна 0,2 / 100 = 0,002, поэтому простой составляет 1 051,2 мин.", "0,3 ist die Prozentzahl. Der Anteil ist 0,3 / 100 = 0,003, also sind 1 576,8 min Ausfall zulässig.")
  )
});
process.questions.splice(1, 0, {
  id: "perspectives",
  ...match(
    pair("Сопоставьте действия с типом процесса для указанной компании.", "Ordnen Sie jede Tätigkeit aus Sicht des genannten Unternehmens zu."),
    pair(["Завод ремонтирует станок для собственного цеха", "Сервисная фирма ремонтирует станок клиента", "Руководство завода утверждает бюджет ремонта"], ["Die Werkstatt wartet ihre eigenen Diagnosegeräte", "Die Werkstatt repariert das Auto eines Kunden", "Die Geschäftsführung setzt das Jahresziel für den Betrieb"]),
    processTypes, [1, 0, 2],
    pair(["Ремонт обеспечивает выпуск продукции завода.", "Ремонт — услуга, которую заказал клиент.", "Утверждение бюджета распределяет ресурсы."], ["Die Wartung ermöglicht die Kundenarbeit.", "Die Reparatur ist die bestellte Kundenleistung.", "Die Entscheidung steuert den Betrieb."])
  )
});
bpmnTopic.questions.splice(1, 0, {
  id: "flow-match",
  ...match(
    pair("В пуле «Завод» закупки регистрируют заявку, а склад проверяет остаток. После проверки выбирают ровно одну ветку: выдать со склада или заказать. Поставщик находится в отдельном пуле. Сопоставьте три элемента с их обозначениями.", "Im Pool Hotel erfasst die Rezeption den Wäschebedarf, das Housekeeping prüft den Vorrat. Danach kommt genau eine Möglichkeit infrage: Wäsche ausgeben oder bestellen. Die externe Wäscherei hat einen eigenen Pool. Ordnen Sie die drei Elemente zu."),
    pair(["От регистрации заявки к проверке остатка", "Выбор между выдачей и заказом", "Заказ у поставщика"], ["Bestellung an die Wäscherei", "Von der Bedarfserfassung zur Vorratsprüfung", "Wahl zwischen Ausgabe und Bestellung"]),
    pair(["XOR-шлюз", "Поток сообщения", "Поток последовательности"], ["XOR-Gateway", "Nachrichtenfluss", "Sequenzfluss"]),
    pair([2, 0, 1], [1, 2, 0]),
    pair(["Закупки и склад — разные дорожки одного пула. Стрелка показывает порядок действий.", "XOR выбирает одну из взаимоисключающих ветвей.", "Заказ передаётся из пула завода в пул поставщика."], ["Die Bestellung überschreitet die Grenze zwischen Hotel und Wäscherei.", "Rezeption und Housekeeping sind Lanes im selben Pool. Der Pfeil zeigt die Reihenfolge.", "Am XOR-Gateway wird genau eine Alternative gewählt."])
  )
});
bpmnTopic.questions.push({
  id: "explain-flow",
  ...textAnswer(
    pair("Коллега предлагает провести сплошную стрелку от отправки заказа к поставщику. Объясните, что исправить и почему.", "Eine Kollegin möchte das Angebotsende beim Zulieferer mit dem Empfang im Einkauf durch einen Sequenzfluss verbinden. Was ändern Sie und warum?"),
    pair("Укажите оба пула, направление от закупок к поставщику и пунктирный поток сообщения «Заказ». Сплошная стрелка задаёт порядок внутри одного пула.", "Nennen Sie beide Pools, die Richtung vom Zulieferer zum Einkauf und den gestrichelten Nachrichtenfluss für das Angebot. Ein Sequenzfluss bleibt innerhalb eines Pools.")
  )
});
