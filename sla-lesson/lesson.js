(function lesson(catalog) {
  "use strict";
  const minutesPerYear = 365 * 24 * 60;
  const variants = {
    de: [["Ein Kliniksystem", 99.99], ["Ein Bestellportal", 99.95]],
    ru: [["Банковский сервис", 99.97], ["Портал поддержки", 99.92]],
  };
  const formats = Object.fromEntries(["de", "ru"].map(lang => [
    lang, new Intl.NumberFormat(lang, { maximumFractionDigits: 8 }),
  ]));
  const get = id => document.getElementById(id);
  const title = get("practice-title");
  const taskCount = get("task-count");
  const question = get("question");
  const form = get("answer-form");
  const answer = get("answer");
  const unit = get("unit");
  const hintButton = get("hint-button");
  const hint = get("hint");
  const feedback = get("feedback");
  const nextButton = get("next-button");
  const summary = get("summary");
  const results = get("results");
  const languageButtons = document.querySelectorAll("[data-lang]");
  const fresh = () => ({ index: 0, outcomes: [], help: false, hint: false, entry: "", unit: "", notice: null, invalid: "" });
  const progress = { de: fresh(), ru: fresh() };
  const settingsKey = "sla-lesson-languages-v1";
  let lang = "de";
  try {
    const saved = JSON.parse(localStorage.getItem(settingsKey) || "null");
    if (saved && Object.hasOwn(variants, saved.lang)) {
      lang = saved.lang;
      for (const key of ["de", "ru"]) {
        const trial = saved.progress?.[key];
        if (trial && Number.isInteger(trial.index) && trial.index >= 0 &&
            trial.index <= variants[key].length && Array.isArray(trial.outcomes)) {
          progress[key] = { ...fresh(), ...trial };
        }
      }
    }
  } catch { /* The lesson also runs without local storage. */ }

  function save() {
    try { localStorage.setItem(settingsKey, JSON.stringify({ lang, progress })); }
    catch { /* Keep this session usable when storage is disabled. */ }
  }

  function t(key, args = {}) {
    return catalog[key][lang === "de" ? 0 : 1].replace(/\{(\w+)\}/g, (_, name) => args[name] ?? "");
  }

  function fmt(value) { return formats[lang].format(value); }

  function exerciseValues(index) {
    const [service, availability] = variants[lang][index];
    const missingHundredths = 10000 - Math.round(availability * 100);
    return {
      service, availability, missingPercent: missingHundredths / 100,
      expected: minutesPerYear * missingHundredths / 10000,
    };
  }

  const availabilitySlider = get("example-availability");

  function renderExample() {
    // Use thousandths of a percentage point to avoid subtraction drift.
    const availability = Number(availabilitySlider.value);
    const missing = (100000 - Math.round(availability * 1000)) / 1000;
    const portion = missing / 100;
    const minutes = minutesPerYear * missing / 100;
    const unitLabel = t("minuteAbbr");
    get("example-percent").textContent = fmt(availability);
    availabilitySlider.setAttribute("aria-valuetext", fmt(availability) + " %");
    get("example-missing").textContent = "100 % − " + fmt(availability) + " % = " + fmt(missing) + " %";
    get("example-portion").textContent = fmt(missing) + " ÷ 100 = " + fmt(portion);
    get("example-work").textContent = fmt(minutesPerYear) + " " + unitLabel + " × " + fmt(portion) + " = ";
    get("example-result").textContent = fmt(minutes) + " " + unitLabel;
    get("example-scale").setAttribute("aria-label", t("scaleAria", { minutes: fmt(minutes) }));
    document.querySelector(".scale-fill").style.width = (minutes / 60 * 100) + "%";
  }

  availabilitySlider.addEventListener("input", renderExample);

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = `SLA · ${t("title")}`;
    document.querySelectorAll("[data-text]").forEach(node => { node.textContent = t(node.dataset.text); });
    document.querySelectorAll("[data-aria]").forEach(node => node.setAttribute("aria-label", t(node.dataset.aria)));
    document.querySelectorAll("[data-placeholder]").forEach(node => node.setAttribute("placeholder", t(node.dataset.placeholder)));
    languageButtons.forEach(node => node.setAttribute("aria-pressed", String(node.dataset.lang === lang)));
    renderExample();
  }

  function showFeedback(notice) {
    if (!notice) { feedback.replaceChildren(); return; }
    const box = document.createElement("p");
    box.className = notice.error ? "notice error" : "notice";
    const label = document.createElement("strong");
    label.textContent = t(notice.heading);
    box.append(label, t(notice.body, notice.args));
    feedback.replaceChildren(box);
  }

  function render() {
    const state = progress[lang];
    const count = variants[lang].length;
    const complete = state.index === count;
    const solved = Boolean(state.outcomes[state.index]);
    title.textContent = t(complete ? "done" : "practice");
    taskCount.textContent = complete ? "" : t("task", { i: state.index + 1, n: count });
    form.hidden = complete || solved;
    nextButton.hidden = complete;
    summary.hidden = !complete;
    if (complete) {
      question.textContent = "";
      hint.hidden = true;
      showFeedback(null);
      results.replaceChildren(...state.outcomes.map((outcome, position) => {
        const item = document.createElement("li");
        const service = variants[lang][position][0].replace(/^Ein /, "");
        item.textContent = `${service} · ${t(outcome)}`;
        return item;
      }));
      return;
    }
    const { service, availability } = exerciseValues(state.index);
    question.textContent = t("question", { service, availability: fmt(availability) });
    answer.value = state.entry;
    unit.value = state.unit;
    for (const [field, key] of [[answer, "answer"], [unit, "unit"]]) {
      if (state.invalid === key) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
    hint.hidden = !state.hint || solved;
    hint.textContent = hint.hidden ? "" : t("hint", { availability: fmt(availability) });
    hintButton.setAttribute("aria-expanded", String(!hint.hidden));
    hintButton.textContent = t(hint.hidden ? "hintShow" : "hintHide");
    showFeedback(state.notice);
    const last = state.index + 1 === count;
    nextButton.textContent = t(solved ? (last ? "results" : "next") :
      state.notice?.heading === "wrong" ? (last ? "finish" : "next") : "skip");
  }

  function matches(value, expected) { return Math.abs(value - expected) < 0.00000001; }

  function diagnose(value, selectedUnit, { availability, missingPercent, expected }) {
    if (selectedUnit !== "min") {
      const hours = selectedUnit === "h";
      if (matches(hours ? value * 60 : value / 60, expected)) return [hours ? "selectedHours" : "selectedSeconds"];
      if (matches(value, expected)) return ["changeUnit", { minutes: fmt(expected) }];
      return ["needMinutes"];
    }
    if (matches(value, expected / 60)) return ["gotHours"];
    if (matches(value, expected * 60)) return ["gotSeconds"];
    if (matches(value, expected * 100)) return ["percentHigh"];
    if (matches(value, expected / 100)) return ["percentLow"];
    if (matches(value, minutesPerYear * availability / 100)) return ["gotAvailable"];
    if (matches(value, minutesPerYear)) return ["gotYear"];
    if (matches(value, Math.round(expected))) return ["rounded"];
    return ["fallback", { missing: fmt(missingPercent), year: fmt(minutesPerYear) }];
  }

  languageButtons.forEach(button => button.addEventListener("click", () => {
    lang = button.dataset.lang;
    applyLanguage();
    render();
    save();
  }));

  hintButton.addEventListener("click", () => {
    const state = progress[lang];
    state.hint = !state.hint;
    state.help ||= state.hint;
    render();
    save();
  });

  for (const [field, key, stateKey, event] of [[answer, "answer", "entry", "input"], [unit, "unit", "unit", "change"]]) {
    field.addEventListener(event, () => {
      const state = progress[lang];
      state[stateKey] = field.value;
      if (state.invalid === key) state.invalid = "";
      field.removeAttribute("aria-invalid");
      save();
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const state = progress[lang];
    if (state.outcomes[state.index]) return;
    state.entry = answer.value;
    state.unit = unit.value;
    state.invalid = "";
    const raw = state.entry.trim();
    const numeric = /^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw);
    if (!numeric || !state.unit) {
      state.invalid = numeric ? "unit" : "answer";
      const heading = numeric ? "invalidUnit" : "invalidNumber";
      state.notice = { heading, body: `${heading}Body`, error: true };
      render();
      (numeric ? unit : answer).focus();
      save();
      return;
    }

    const value = Number(raw.replace(",", "."));
    const calculation = exerciseValues(state.index);
    if (state.unit !== "min" || !matches(value, calculation.expected)) {
      state.help = true;
      const [body, args] = diagnose(value, state.unit, calculation);
      state.notice = { heading: "wrong", body, args, error: true };
    } else {
      const outcome = state.help ? "assisted" : "independent";
      state.outcomes[state.index] = outcome;
      state.notice = { heading: outcome, body: "correct", args: {
        year: fmt(minutesPerYear), portion: fmt(calculation.missingPercent / 100), minutes: fmt(calculation.expected),
      } };
    }
    render();
    if (state.outcomes[state.index]) nextButton.focus();
    save();
  });

  nextButton.addEventListener("click", () => {
    const state = progress[lang];
    state.outcomes[state.index] ??= "skipped";
    progress[lang] = { ...fresh(), index: state.index + 1, outcomes: state.outcomes };
    render();
    title.focus();
    save();
  });

  get("restart-button").addEventListener("click", () => {
    progress[lang] = fresh();
    render();
    title.focus();
    save();
  });

  applyLanguage();
  render();
})({
  "course": [
    "IT-Service-Management",
    "Управление ИТ-услугами"
  ],
  "meta": [
    "SLA & Verfügbarkeit · ca. 5 Minuten",
    "SLA и доступность · около 5 минут"
  ],
  "title": [
    "Maximal zulässige Ausfallzeit berechnen",
    "Как рассчитать допустимое время простоя"
  ],
  "intro": [
    "Wie lange darf ein Dienst laut Service Level Agreement (SLA) ausfallen?",
    "Сколько времени сервис может не работать по соглашению об уровне обслуживания (SLA)?"
  ],
  "method": [
    "Der Rechenweg",
    "Как считать"
  ],
  "methodBody": [
    "Ein SLA legt fest, wie viel Prozent der vereinbarten Zeit ein Dienst verfügbar sein muss. Der Rest ist die erlaubte Ausfallzeit.",
    "SLA задаёт долю времени, в течение которой сервис должен работать. Оставшаяся доля — допустимый простой."
  ],
  "step1": [
    "Zeitraum in Minuten umrechnen",
    "Переведи весь период в минуты"
  ],
  "step1Body": [
    "365 Tage × 24 Stunden × 60 Minuten = 525.600 Minuten",
    "365 дней × 24 часа × 60 минут = 525 600 минут"
  ],
  "step2": [
    "Nichtverfügbarkeit als Anteil berechnen",
    "Переведи процент недоступности в долю"
  ],
  "step2Body": [
    "(100 − Verfügbarkeit in Prozent) ÷ 100",
    "(100 − доступность в процентах) ÷ 100"
  ],
  "step3": [
    "Gesamtzeit mit dem Anteil multiplizieren",
    "Умножь время периода на эту долю"
  ],
  "step3Body": [
    "Erst am Ende runden, wenn die Aufgabe es verlangt.",
    "Округляй только в конце и только если этого требует задача."
  ],
  "example": [
    "Rechenbeispiel",
    "Разбор примера"
  ],
  "exampleAvailability": [
    "Verfügbarkeit im 365-Tage-Jahr bei 24/7-Betrieb",
    "Доступность за 365 дней при круглосуточной работе"
  ],
  "missing": [
    "Nicht verfügbar",
    "Недоступность"
  ],
  "portion": [
    "Als Anteil",
    "Доля времени"
  ],
  "downtime": [
    "Ausfallzeit",
    "Время простоя"
  ],
  "scale": [
    "Ausfallzeit im Detail",
    "Время простоя на шкале"
  ],
  "scaleLimit": [
    "Skala bis 60 min",
    "Шкала до 60 минут"
  ],
  "scaleEnd": [
    "60 min",
    "60 мин"
  ],
  "scaleAria": [
    "Zulässige Ausfallzeit: {minutes} Minuten pro Jahr.",
    "Допустимое время простоя за год, в минутах: {minutes}."
  ],
  "unit": [
    "Einheit",
    "Единица измерения"
  ],
  "choose": [
    "Auswählen",
    "Выбери единицу"
  ],
  "min": [
    "Minuten",
    "Минуты"
  ],
  "h": [
    "Stunden",
    "Часы"
  ],
  "s": [
    "Sekunden",
    "Секунды"
  ],
  "check": [
    "Antwort prüfen",
    "Проверить ответ"
  ],
  "again": [
    "Noch einmal üben",
    "Пройти ещё раз"
  ],
  "source": [
    "Unterrichtsmaterial zu SLA und Verfügbarkeit",
    "Учебные материалы по SLA и доступности (на немецком)"
  ],
  "placeholder": [
    "Zahl eingeben",
    "Введи число"
  ],
  "language": [
    "Sprache des Lernmoduls",
    "Язык урока"
  ],
  "practice": [
    "Jetzt bist du dran",
    "Теперь твоя очередь"
  ],
  "done": [
    "Übung abgeschlossen",
    "Тренировка завершена"
  ],
  "task": [
    "Aufgabe {i} von {n}",
    "Задание {i} из {n}"
  ],
  "question": [
    "{service} läuft rund um die Uhr. Das SLA garantiert {availability} % Verfügbarkeit. Wie lang darf der Dienst in einem Jahr mit 365 Tagen ausfallen? Gib die Antwort in Minuten ein, ohne zu runden.",
    "{service} работает круглосуточно. SLA гарантирует доступность {availability} %. Какой простой допустим за год из 365 дней? Введи ответ в минутах без округления."
  ],
  "hintShow": [
    "Tipp anzeigen",
    "Показать подсказку"
  ],
  "hintHide": [
    "Tipp ausblenden",
    "Скрыть подсказку"
  ],
  "hint": [
    "Berechne zuerst (100 − {availability}) ÷ 100. Multipliziere diese Zahl dann mit 365 × 24 × 60 Minuten.",
    "Сначала вычисли (100 − {availability}) ÷ 100. Затем умножь результат на 365 × 24 × 60 минут."
  ],
  "skip": [
    "Überspringen",
    "Пропустить"
  ],
  "skipped": [
    "Übersprungen",
    "Пропущено"
  ],
  "next": [
    "Neue Aufgabe",
    "Следующая задача"
  ],
  "finish": [
    "Übung beenden",
    "Завершить тренировку"
  ],
  "results": [
    "Ergebnis ansehen",
    "Посмотреть результат"
  ],
  "independent": [
    "Selbstständig gelöst",
    "Решено самостоятельно"
  ],
  "assisted": [
    "Mit Hilfe gelöst",
    "Решено с помощью"
  ],
  "correct": [
    "{year} min × {portion} = {minutes} min pro Jahr.",
    "{year} мин × {portion} = {minutes} мин в год."
  ],
  "invalidNumber": [
    "Zahl eingeben",
    "Введи число"
  ],
  "invalidNumberBody": [
    "Nutze eine Zahl mit Komma oder Punkt und lass Tausendertrennzeichen weg.",
    "Можно использовать запятую или точку. Разделители тысяч не нужны."
  ],
  "invalidUnit": [
    "Einheit auswählen",
    "Выбери единицу измерения"
  ],
  "invalidUnitBody": [
    "Wähle die Einheit zu deinem Zahlenwert.",
    "Укажи, в каких единицах записано число."
  ],
  "wrong": [
    "Noch nicht richtig",
    "Пока не сходится"
  ],
  "selectedHours": [
    "Dein Wert stimmt in Stunden. Multipliziere ihn mit 60 und wähle Minuten.",
    "В пересчёте на часы ответ верный. Умножь число на 60 и выбери минуты."
  ],
  "selectedSeconds": [
    "Dein Wert stimmt in Sekunden. Teile ihn durch 60 und wähle Minuten.",
    "В пересчёте на секунды ответ верный. Раздели число на 60 и выбери минуты."
  ],
  "changeUnit": [
    "Der Zahlenwert {minutes} stimmt. Wähle als Einheit Minuten.",
    "Число {minutes} верное. Выбери минуты."
  ],
  "needMinutes": [
    "Gesucht sind Minuten. Rechne zuerst das ganze Jahr in Minuten um und verwende diese Einheit für dein Ergebnis.",
    "Ответ нужен в минутах. Начни с пересчёта всего года в минуты."
  ],
  "gotHours": [
    "Das Ergebnis entspricht der Ausfallzeit in Stunden. Multipliziere es mit 60, um Minuten zu erhalten.",
    "Это простой в часах. Умножь на 60, чтобы получить минуты."
  ],
  "gotSeconds": [
    "Das Ergebnis entspricht der Ausfallzeit in Sekunden. Teile es durch 60, um Minuten zu erhalten.",
    "Это простой в секундах. Раздели на 60, чтобы получить минуты."
  ],
  "percentHigh": [
    "Vermutlich hast du mit dem Prozentwert direkt multipliziert. Teile den Prozentwert der Nichtverfügbarkeit zuerst durch 100.",
    "Похоже, ты умножил сразу на процент недоступности. Сначала раздели этот процент на 100."
  ],
  "percentLow": [
    "Dein Ergebnis ist um den Faktor 100 zu klein. Teile den Prozentwert der Nichtverfügbarkeit nur einmal durch 100.",
    "Ответ в 100 раз меньше нужного. Чтобы перевести процент недоступности в долю, дели на 100 только один раз."
  ],
  "gotAvailable": [
    "Du hast wahrscheinlich die verfügbare Zeit berechnet. Ziehe die garantierte Verfügbarkeit zuerst von 100 % ab.",
    "Похоже, ты посчитал время работы, а не простой. Сначала вычти гарантированную доступность из 100 %."
  ],
  "gotYear": [
    "Das ist die Gesamtzeit des Jahres. Multipliziere sie noch mit dem Anteil der Nichtverfügbarkeit.",
    "Это все минуты года. Умножь их на долю времени, когда сервис может не работать."
  ],
  "rounded": [
    "Dein Ergebnis sieht gerundet aus. Gib hier auch die Nachkommastellen ein.",
    "Похоже, ты округлил ответ. Введи и знаки после запятой."
  ],
  "fallback": [
    "Wandle {missing} % Nichtverfügbarkeit in einen Dezimalanteil um. Multipliziere diesen Anteil mit {year} Minuten.",
    "Переведи {missing} % недоступности в десятичную дробь. Затем умножь её на {year} минут."
  ],
  "rangeLabel": [
    "Verfügbarkeit einstellen",
    "Измени доступность"
  ],
  "minuteAbbr": [
    "min",
    "мин"
  ]
});
