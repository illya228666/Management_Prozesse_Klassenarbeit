const pair = (ru, de) => ({ ru, de });
const textAnswer = (prompt, feedback) => ({ prompt, feedback });
const choice = (prompt, options, correct, feedback) => ({ prompt, options, correct, feedback });
const base = "../01-Einstieg_Management_Prozesse/";
const intro = "01-Einstieg_Management_Prozesse/";
const org = "02-Aufbau- und Ablauforganisation/";
const bpmn = "03-BPMN2.0/";
const pdf = (dir, name, page, end = page) => ({
  url: encodeURI(base + dir + name + ".pdf") + "#page=" + page,
  name: name.replaceAll("_", " ") + " · S. " + (end === page ? page : page + "–" + end)
});

const processTypes = pair(
  ["Основной", "Вспомогательный", "Управленческий"],
  ["Kernprozess", "Unterstützungsprozess", "Managementprozess"]
);

const topics = [
  {
    id: "incident",
    title: pair("Разбор инцидента", "Vorfälle analysieren"),
    theory: pair([
      "Отделите причину и гипотезы от технического эффекта. Затем назовите, что остановилось в проекте или бизнесе: например, сдвинулась сдача этапа или задержалась обработка заказов.",
      "Incident Management регистрирует сбой, определяет приоритет и восстанавливает работу. Problem Management ищет первопричину и снижает риск повторения. Укажите цель, действие и пользу каждого процесса для кейса."
    ], [
      "Trennen Sie Ursache und Vermutung von der technischen Folge. Benennen Sie danach die Auswirkung auf Projekt oder Betrieb, etwa einen verschobenen Meilenstein oder verzögerte Aufträge.",
      "Incident Management erfasst und priorisiert die Störung und stellt den Dienst wieder her. Problem Management sucht die Grundursache und reduziert Wiederholungen. Nennen Sie je Prozess Ziel, Aufgabe und konkreten Nutzen."
    ]),
    diagram: pair(
      ["Причина · устарели антивирусные сигнатуры", "Технический эффект · вирус удаляет документы", "Работа компании · обработка заказов задерживается"],
      ["Ursache · Beschäftigte geben Zugangsdaten preis", "Technische Folge · Unbefugte greifen auf das Konto zu", "Betriebliche Folge · Freigaben verzögern sich"]
    ),
    questions: [
      textAnswer(pair(
        "У поставщика давно не обновлялись сигнатуры антивируса. Почтовый вирус удалил документы, обработка заказов остановилась. Назовите причину, техническое и операционное последствия.",
        "Eine gefälschte Mail verleitet Mitarbeitende zur Weitergabe von Zugangsdaten. Unbefugte greifen auf ein Konto zu. Die Bearbeitung von Freigaben stockt. Benennen Sie Ursache, technische und betriebliche Folge."
      ), pair(
        "Три звена: устаревшие сигнатуры упростили распространение вируса, документы удалены, обработка заказов остановилась.",
        "Drei Glieder der Kette: preisgegebene Zugangsdaten, unbefugter Kontozugriff, verzögerte Freigaben."
      )),
      choice(pair(
        "Внутренний сервис снова работает через временное решение, но тот же сбой возвращается. Какой процесс проверяет первопричину?",
        "Nach einem Workaround läuft das Dokumentensystem wieder. Der Timeout tritt erneut auf. Welcher Prozess untersucht die Grundursache?"
      ), pair(["Incident Management", "Problem Management"], ["Incident Management", "Problem Management"]), 1, pair(
        "Problem Management проверяет общую причину и снижает риск повтора. Incident Management восстанавливает сервис при каждом сбое.",
        "Problem Management untersucht die gemeinsame Ursache und reduziert Wiederholungen. Incident Management stellt den Dienst bei der akuten Störung wieder her."
      )),
      textAnswer(pair(
        "На одном компьютере обнаружены признаки вредоносного ПО. Предложите немедленную меру и объясните её цель.",
        "An mehreren Arbeitsplätzen derselben Etage sind Intranet und Dokumentensystem ausgefallen. Nennen Sie je eine Aufgabe für Incident und Problem Management samt Nutzen."
      ), pair(
        "Назовите конкретное действие (изолировать затронутый компьютер от сети) и цель (ограничить распространение на соседние системы).",
        "Incident Management bündelt und priorisiert die Meldungen für eine rasche Wiederherstellung. Problem Management prüft etwa, ob eine kürzliche Konfigurationsänderung die gemeinsame Ursache war, um Wiederholungen zu vermeiden."
      ))
    ],
    sources: [pdf(intro, "AB0_Systemlösungen_sichere Abläufe_im_Unternehmen - Lösungen", 4), pdf(intro, "AB2_Prozess_der_IT-Landschaft_beleuchten", 3), pdf(intro, "AB2_Prozess_der_IT-Landschaft_beleuchten Lösungen", 9), pdf(intro, "AB5_Prozess_der_IT-Landschaft_beleuchten_Übung", 4)]
  },
  {
    id: "sla",
    title: pair("Доступность по SLA", "SLA und Verfügbarkeit"),
    theory: pair([
      "SLA закрепляет измеримые цели сервиса. При круглосуточной работе за 365 дней расчётный период составляет 365 × 24 × 60 = 525 600 минут.",
      "Допустимый простой = время за год × (1 − доступность / 100), где доступность подставляется как число процентов. Пересчитайте результат в требуемые единицы и округлите в конце."
    ], [
      "Ein SLA vereinbart messbare Serviceziele. Bei 24/7-Betrieb über 365 Tage umfasst der Bezugszeitraum 365 × 24 × 60 = 525 600 Minuten.",
      "Zulässige Ausfallzeit = Jahreszeit × (1 − Verfügbarkeit / 100), wobei die Verfügbarkeit als Prozentzahl eingesetzt wird. Einheiten umrechnen und erst am Ende runden."
    ]),
    questions: [
      { prompt: pair("Доступность 99,999 %, 365 дней, 24/7. Сколько простоя в год? Округлите до целой минуты.", "Verfügbarkeit 99,99 %, 365 Tage, 24/7. Wie viel Ausfallzeit ist im Jahr zulässig? Auf ganze Minuten runden."),
        minutes: pair(5, 53), feedback: pair("525 600 × 0,00001 = 5,256 мин ≈ 5 мин.", "525 600 × 0,0001 = 52,56 min ≈ 53 min.") },
      { prompt: pair("Доступность 99,9 %, 365 дней, 24/7. Вычислите годовой простой без округления.", "Verfügbarkeit 99,5 %, 365 Tage, 24/7. Berechnen Sie die jährliche Ausfallzeit ohne Rundung."),
        minutes: pair(525.6, 2628), feedback: pair("525 600 × 0,001 = 525,6 мин = 8,76 ч.", "525 600 × 0,005 = 2 628 min = 43,8 h.") },
      choice(pair("Поставщик обещает 99,99 % при 24/7 и утверждает, что простой за 365 дней меньше 30 минут. Верно ли это?", "Ein Anbieter garantiert 99,95 % bei 24/7. Liegt die zulässige Ausfallzeit in einem Jahr mit 365 Tagen unter vier Stunden?"),
        pair(["Да", "Нет"], ["Ja", "Nein"]), 1, pair("При 365 днях выходит 52,56 мин, что превышает 30 мин.", "Bei 365 Tagen sind es 262,8 min bzw. 4,38 h, also mehr als vier Stunden."))
    ],
    sources: [pdf(intro, "AB4_Prozess_der_IT-Landschaft - SLA", 1, 2), pdf(bpmn, "AB06_BPMN - IHK", 1)]
  },
  {
    id: "process",
    title: pair("Типы процессов", "Prozessarten"),
    theory: pair([
      "Основной процесс (Kernprozess) создаёт услугу или продукт, которые компания предлагает клиенту. Вспомогательный (Unterstützungsprozess) обеспечивает выполнение основной работы.",
      "Управленческий процесс (Managementprozess) задаёт цели, правила и решения или контролирует их выполнение. Определите, кто получает результат и обещала ли компания этот результат клиенту как услугу. Критичность работы сама по себе не определяет тип процесса."
    ], [
      "Ein Kernprozess liefert unmittelbar eine Leistung für die Kunden des Unternehmens. Ein Unterstützungsprozess ermöglicht oder erleichtert die Kernleistung.",
      "Ein Managementprozess bestimmt Ziele, Strategie oder Regeln und steuert die Umsetzung. Fragen Sie, wer das Ergebnis erhält und ob es die versprochene Kundenleistung ist. Die Dringlichkeit oder Wichtigkeit bestimmt die Prozessart nicht."
    ]),
    diagram: pair(
      ["Восстановление доступа к CAD", "Завод продаёт станки. Восстановленный доступ нужен конструктору для работы → вспомогательный процесс", "IT-подрядчику завод платит именно за поддержку CAD. Результат получает заказчик → основной процесс"],
      ["Nächtliche Serverüberwachung", "Maschinenfabrik · Die Frühschicht braucht Zugriff auf die Baupläne. Die Überwachung ermöglicht die Fertigung → Unterstützungsprozess", "IT-Dienstleister · Die Fabrik hat die Überwachung bestellt. Sie erhält genau diese Leistung → Kernprozess"]
    ),
    questions: [
      choice(pair("Автопроизводитель обслуживает внутреннюю систему учёта зарплат. Какой это процесс для него?", "Ein Fahrzeughersteller betreibt ein Ticketsystem für interne Druckerstörungen. Welche Prozessart ist das aus seiner Sicht?"), processTypes, 1,
        pair("Учёт зарплат обеспечивает работу компании. Её основной продукт — автомобили.", "Der Helpdesk ermöglicht interne Arbeit. Die Kundenleistung des Herstellers sind Fahrzeuge.")),
      choice(pair("Руководство автопроизводителя выбирает стратегию перехода на электромобили. Какой это процесс?", "Die Geschäftsführung entscheidet, das ERP künftig in der Cloud zu betreiben. Wie ist diese Entscheidung einzuordnen?"), processTypes, 2,
        pair("Стратегическое решение определяет направление развития компании.", "Die Entscheidung über die zukünftige Ausrichtung und Investition steuert das Unternehmen.")),
      textAnswer(pair("Завод обучает своих механиков. Учебный центр проводит тот же курс для клиентов. Определите тип процесса в каждой компании и обоснуйте.", "Eine Bäckerei repariert ihren Lieferwagen. Eine Werkstatt repariert denselben Wagen im Kundenauftrag. Ordnen Sie die Reparatur aus beiden Perspektiven ein und begründen Sie."),
        pair("Для завода обучение вспомогательное: оно готовит механиков к работе. Для учебного центра курс основной: это услуга, которую получает клиент. Важность обучения для завода не меняет ответ.", "Für die Bäckerei unterstützt die Reparatur die Auslieferung ihrer Backwaren. Für die Werkstatt ist die Reparatur die bestellte Kundenleistung und damit Kernprozess. Auch ein unentbehrlicher Lieferwagen macht die Reparatur bei der Bäckerei nicht zum Kernprozess.")),
      textAnswer(pair("Руководство завода выделяет бюджет на резервное копирование. Позже директор сам восстанавливает чертёж из копии. Как классифицировать эти два действия?", "Die Geschäftsführung legt das Budget für Datensicherungen fest. Später stellt der Geschäftsführer selbst einen internen Bauplan aus dem Backup wieder her. Ordnen Sie beide Tätigkeiten ein."),
        pair("Решение о бюджете — управленческий процесс: оно задаёт ресурсы и направление. Восстановление рабочего файла — вспомогательная работа: она позволяет продолжить проект. Должность исполнителя этого не меняет.", "Die Budgetentscheidung gehört zum Managementprozess: Sie steuert den Ressourceneinsatz. Die Wiederherstellung ist Unterstützung: Sie ermöglicht die Weiterarbeit am Bauplan. Die Position der ausführenden Person ändert die Zuordnung nicht."))
    ],
    sources: [pdf(org, "AB1_Arbeits_und_Geschäftsprozesse_im_Überblick", 1, 2), pdf(org, "AB2_Wertschöpfungskettendiagramm", 2), pdf(org, "AB3_Prozesszuordnungen", 1)]
  },
  {
    id: "bpmn",
    title: pair("Чтение BPMN", "BPMN lesen"),
    theory: pair([
      "Pool обозначает участника, Lane показывает ответственность внутри него. Проследите сплошные стрелки внутри пула: они показывают последовательность и могут пересекать границы дорожек.",
      "Пунктирная стрелка между пулами передаёт сообщение. Круг с тонкой рамкой обозначает старт, двойной круг — промежуточное событие, толстый круг — конец. Действие обозначают скруглённым прямоугольником, развилку — ромбом (× для выбора одного пути, + для параллельных ветвей)."
    ], [
      "Der Pool steht für einen Teilnehmer. Lanes zeigen Zuständigkeiten innerhalb des Pools. Durchgezogene Pfeile zeigen die Reihenfolge und dürfen Lane-Grenzen innerhalb eines Pools überschreiten.",
      "Ein gestrichelter Nachrichtenfluss verbindet Teilnehmer. Ein dünner Kreis steht für den Start, ein Doppelkreis für ein Zwischenereignis, ein dicker Kreis für das Ende. Aufgaben sind abgerundete Rechtecke, Gateways sind Rauten (× für eine Alternative, + für parallele Zweige)."
    ]),
    diagram: pair(
      ["Покупатель", "Склад", "Проверить остаток", "Закупки", "Отправить заказ", "Получить ответ", "Поставщик", "Заказ", "Подтверждение", "Сплошные стрелки показывают последовательность. Пунктирные передают сообщения."],
      ["Käufer", "Lager", "Bedarf prüfen", "Einkauf", "Anfrage senden", "Angebot empfangen", "Zulieferer", "Anfrage", "Angebot", "Durchgezogen: Sequenzfluss. Gestrichelt: Nachrichtenfluss."]
    ),
    questions: [
      textAnswer(pair("Опишите ответственность обеих дорожек покупателя и порядок действий по схеме.", "Beschreiben Sie die Zuständigkeiten beider Lanes und die Reihenfolge im Käuferpool."), pair(
        "Склад проверяет остаток. Затем закупки отправляют заказ и получают подтверждение. Назовите обе дорожки и три действия в этом порядке.",
        "Das Lager prüft den Bedarf. Danach sendet der Einkauf eine Anfrage und empfängt das Angebot. Nennen Sie beide Lanes und alle drei Schritte in dieser Reihenfolge.")),
      choice(pair("Что передаёт пунктирная стрелка от закупок к поставщику?", "Was zeigt der gestrichelte Pfeil vom Zulieferer zum Käufer?"),
        pair(["Подтверждение", "Заказ", "Передачу ответственности между дорожками"], ["Anfrage", "Angebot", "Übergang zur nächsten Lane"]), 1,
        pair("Стрелка из пула покупателя в пул поставщика передаёт заказ. Подтверждение идёт обратно.", "In dieser Richtung übermittelt der Zulieferer das Angebot. Die Anfrage läuft in Gegenrichtung.")),
      choice(pair("Какой символ на схеме обозначает завершение процесса покупателя?", "Welches Symbol steht im Diagramm für den Prozessstart des Käufers?"),
        pair(["Круг с тонкой рамкой", "Ромб", "Круг с толстой рамкой"], ["Kreis mit dünnem Rand", "Abgerundetes Rechteck", "Kreis mit dickem Rand"]), pair(2, 0),
        pair("Толстый круг после получения подтверждения завершает процесс покупателя.", "Der dünne Kreis vor der Bedarfsprüfung markiert den Start."))
    ],
    sources: [pdf(bpmn, "AB01_Einstieg_BPMN", 1, 4), pdf(bpmn, "AB0_Elemente_BPMN2.0", 1), pdf(bpmn, "AB06_BPMN - IHK", 2)]
  }
];
