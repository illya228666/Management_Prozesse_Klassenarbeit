const copy = {
  ru: {
    topics: "Темы",
    progress: "Заданий с ответом", review: "Повторить ошибки",
    sources: "Оригинальные материалы на немецком", tips: "Подсказки преподавателя", slider: "Открыть SLA-урок с ползунком",
    question: "Задание", empty: "Здесь появятся задания с ошибками и короткие ответы, которые стоит повторить.",
    check: "Проверить", criteria: "Показать критерии", next: "Дальше", done: "Конец списка",
    correct: "Верно", wrong: "Есть ошибка", self: "Сверьте свой ответ", good: "Ответ совпал по смыслу",
    answer: "Ответ", units: "Единица", minutes: "мин", hours: "ч", seconds: "с",
    invalid: "Введите число, например 8,76, и выберите единицу.", requirement: "Дайте ответ перед проверкой.",
    study: "Учебный материал"
  },
  de: {
    topics: "Themen",
    progress: "Bearbeitete Aufgaben", review: "Fehler wiederholen",
    sources: "Deutsche Originalunterlagen", tips: "Hinweise der Lehrkraft", slider: "SLA-Lektion mit Schieberegler öffnen",
    question: "Aufgabe", empty: "Hier erscheinen falsch beantwortete Aufgaben und offene Antworten zur Wiederholung.",
    check: "Prüfen", criteria: "Kriterien anzeigen", next: "Weiter", done: "Ende der Aufgabenliste",
    correct: "Richtig", wrong: "Das Ergebnis stimmt noch nicht", self: "Vergleichen Sie Ihre Antwort", good: "Sinngemäß getroffen",
    answer: "Antwort", units: "Einheit", minutes: "min", hours: "h", seconds: "s",
    invalid: "Geben Sie eine Zahl wie 8,76 ein und wählen Sie die Einheit.", requirement: "Geben Sie vor der Prüfung eine Antwort ein.",
    study: "Lernmaterial"
  }
};

const storageKey = "it-management-playground-v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
let lang = saved.lang === "de" ? "de" : "ru";
const progress = { ru: saved.progress?.ru || {}, de: saved.progress?.de || {} };
const drafts = { ru: saved.drafts?.ru || {}, de: saved.drafts?.de || {} };
const cursors = { ru: saved.cursors?.ru || {}, de: saved.cursors?.de || {} };
let topic = topics[0];
let review = false;
let queue = [];
let position = 0;
const $ = id => document.getElementById(id);
const local = value => value?.[lang] ?? value;
const t = () => copy[lang];
const key = (item, index) => item.id + "-" + item.questions[index].id;

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify({ lang, progress, drafts, cursors })); } catch {}
}


const labels = {
  ru: { expand:"Увеличить схему", close:"Закрыть", diagramTitle:"Схема BPMN", open:"Короткий ответ", matching:"Сопоставление", numeric:"Расчёт", choice:"Выбор ответа", resume:"Задания темы", unseen:"Без ответа", needsReview:"На повторение", solved:"Решено", diagram:"Схема BPMN: при необходимости прокрутите по горизонтали", language:"Язык", jump:"К заданию", all:"Все задания", previous:"Назад", select:"Выберите пару", retry:"Начать заново", optional:"Самооценка по желанию", expected:"Подходит" },
  de: { expand:"Diagramm vergrößern", close:"Schließen", diagramTitle:"BPMN-Diagramm", open:"Kurzantwort", matching:"Zuordnung", numeric:"Berechnung", choice:"Antwort auswählen", resume:"Aufgaben zum Thema", unseen:"Unbeantwortet", needsReview:"Zur Wiederholung", solved:"Gelöst", diagram:"BPMN-Diagramm: bei Bedarf horizontal scrollen", language:"Sprache", jump:"Zur Aufgabe", all:"Alle Aufgaben", previous:"Zurück", select:"Zuordnung wählen", retry:"Neu beginnen", optional:"Selbsteinschätzung freiwillig", expected:"Passend ist" }
};
const label = name => labels[lang][name];
const reviewed = index => ["wrong", "pending"].includes(progress[lang][key(topic, index)]);

function controls() {
  const total = topics.reduce((sum, item) => sum + item.questions.length, 0);
  const done = item => item.questions.filter((_, i) => progress[lang][key(item, i)]).length;
  const completed = topics.reduce((sum, item) => sum + done(item), 0);
  $("languageLabel").textContent = label("language");
  $("topicsTitle").textContent = t().topics;
  $("topics").setAttribute("aria-label", t().topics);
  $("topics").innerHTML = topics.map(item =>
    `<button type="button" data-topic="${item.id}" aria-pressed="${item === topic}">
      <span>${local(item.title)}</span><small>${done(item)}/${item.questions.length}</small></button>`
  ).join("");
  $("progressLabel").textContent = t().progress + " · " + completed + "/" + total;
  $("progress").max = total;
  $("progress").value = completed;
}

function diagram() {
  const labels = local(topic.diagram);
  if (!labels) return "";
  if (topic.id !== "bpmn") {
    const arrow = topic.id !== "process" ? '<span class="arrow" aria-hidden="true">→</span>' : "";
    const steps = labels.map(text => {
      const separator = text.indexOf(" · ");
      return topic.id === "incident" && separator >= 0
        ? '<div><strong>' + text.slice(0, separator) + '</strong>' + text.slice(separator + 3) + '</div>'
        : '<div>' + text + '</div>';
    });
    return '<figure class="flow ' + topic.id + '">' + steps.join(arrow) + '</figure>';
  }
  const [buyer, warehouse, inspect, purchasing, send, receive, supplier, outbound, inbound, legend] = labels;
  return `<div class="diagram-tools"><button type="button" data-expand-diagram>${label("expand")} ↗</button></div>
    <figure class="bpmn-frame"><div class="bpmn-diagram" tabindex="0" role="region" aria-label="${label("diagram")}"><svg viewBox="0 0 700 286" role="img" aria-label="${buyer}, ${warehouse}, ${inspect}, ${purchasing}, ${send}, ${receive}, ${supplier}. ${legend}">
    <defs><marker id="sequence" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker><marker id="message" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10Z" fill="white" stroke="currentColor"/></marker></defs>
    <g fill="white" stroke="currentColor"><rect x="5" y="6" width="690" height="166"/><rect x="5" y="245" width="690" height="35"/><path d="M5 37H695M5 102H695M107 37V172"/></g>
    <g fill="currentColor" font-size="14"><text x="16" y="27">${buyer}</text><text x="16" y="74">${warehouse}</text><text x="16" y="142">${purchasing}</text><text x="16" y="267">${supplier}</text></g>
    <g fill="white" stroke="currentColor"><circle cx="134" cy="70" r="10"/><rect x="170" y="53" width="150" height="34" rx="8"/><rect x="345" y="119" width="135" height="34" rx="8"/><rect x="510" y="119" width="140" height="34" rx="8"/><circle cx="676" cy="136" r="10" stroke-width="4"/></g>
    <g fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#sequence)"><path d="M144 70H170"/><path d="M320 70H333V136H345"/><path d="M480 136H510"/><path d="M650 136H666"/></g>
    <g fill="white" stroke="currentColor"><circle cx="400" cy="157" r="4"/><circle cx="570" cy="249" r="4"/></g>
    <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#message)"><path d="M400 161V245"/><path d="M570 245V153"/></g>
    <g fill="currentColor" font-size="13" text-anchor="middle"><text x="245" y="75">${inspect}</text><text x="412" y="141">${send}</text><text x="580" y="141">${receive}</text><text x="447" y="212">${outbound}</text><text x="632" y="212">${inbound}</text></g>
    </svg></div><figcaption>${legend}</figcaption></figure>
    <dialog class="diagram-dialog" aria-labelledby="diagram-title"><header><h2 id="diagram-title">${label("diagramTitle")}</h2>
      <form method="dialog"><button autofocus>${label("close")}</button></form></header></dialog>`;
}


function renderTopic() {
  const ui = t();
  document.documentElement.lang = lang;
  $("language").value = lang;
  $("title").textContent = local(topic.title);
  controls();
  $("concept").innerHTML = `<div class="concept-head"><h2 id="concept-title">${ui.study}</h2>
    <a class="mobile-jump" href="#exercise-title">${label("jump")} ↓</a></div>
    ${local(topic.theory).map(line => "<p>" + line + "</p>").join("")}${diagram()}
    ${topic.figure ? `<details class="worksheet-figure"><summary>${label("expand")}</summary><figure><a href="${topic.figure.url}" target="_blank" rel="noopener"><img src="${topic.figure.url}" alt="${local(topic.figure.alt)}" loading="lazy"></a><figcaption>${local(topic.figure.alt)}</figcaption></figure></details>` : ""}
    ${topic.id === "sla" ? `<p><a href="../sla-lesson/index.html">${ui.slider}</a></p>` : ""}
    `;
  const expand = $("concept").querySelector("[data-expand-diagram]");
  if (expand) {
    const dialog = $("concept").querySelector("dialog");
    const figure = $("concept").querySelector(".bpmn-frame");
    expand.addEventListener("click", () => {
      dialog.append(figure);
      dialog.showModal();
    });
    dialog.addEventListener("close", () => {
      expand.parentElement.after(figure);
      expand.focus({ preventScroll: true });
    });
  }
  $("sources").innerHTML = `<h2>${ui.sources}</h2>${topic.sources.map(source => `<a lang="de" href="${source.url}" target="_blank" rel="noopener">${source.name}</a>`).join("")}<a href="../Tipps%20von%20der%20Lehrkraft.txt" target="_blank" rel="noopener">${ui.tips}</a>`;
  resetQueue(false);
}

function resetQueue(errorsOnly, restart = false) {
  review = errorsOnly;
  queue = topic.questions.map((_, index) => index);
  if (review) queue = queue.filter(reviewed);
  const current = cursors[lang][topic.id];
  position = !review && !restart && Number.isInteger(current) ? Math.min(Math.max(current, 0), Math.max(queue.length - 1, 0)) : 0;
  if (restart && !review) rememberPosition();
  renderExercise();
}

function rememberPosition() {
  if (!review && position < queue.length) {
    cursors[lang][topic.id] = position;
    save();
  }
}

function renderExercise(focus = false) {
  const ui = t();
  const panel = $("panel");
  const bounds = panel.getBoundingClientRect();
  const header = `<header class="exercise-head"><h2 id="exercise-title" tabindex="-1">${ui.question}${position < queue.length ? " " + (position + 1) + "/" + queue.length : ""}</h2>
    <button type="button" class="quiet" data-review>${review ? label("all") : ui.review}</button></header>`;
  const pager = queue.length ? `<nav class="question-pager" aria-label="${label("resume")}">${queue.map((index, i) => {
    const state = progress[lang][key(topic, index)];
    const tone = state === "correct" ? "solved" : state === "wrong" || state === "pending" ? "needsReview" : "unseen";
    return `<button type="button" class="${tone}" data-position="${i}" aria-label="${ui.question} ${index + 1}: ${label(tone)}" aria-current="${i === position ? "step" : "false"}">${index + 1}</button>`;
  }).join("")}</nav>` : "";
  if (position >= queue.length) {
    panel.innerHTML = header + pager + `<p>${queue.length ? ui.done : ui.empty}</p><button type="button" data-restart>${label("retry")}</button>`;
  } else {
    const index = queue[position];
    const item = topic.questions[index];
    const type = item.rows ? "matching" : item.options ? "choice" : item.minutes !== undefined ? "numeric" : "open";
    panel.innerHTML = header + pager + `<p class="question-type">${label(type)}</p><p class="question ${type}" id="question">${local(item.prompt)}</p>
      <form aria-labelledby="question">${fields(item)}
      <button class="primary" type="submit">${item.options || item.minutes !== undefined ? ui.check : ui.criteria}</button></form>
      <div id="reply" aria-live="polite"></div>
      <div class="exercise-nav">
        <button type="button" data-step="-1" ${position === 0 ? "disabled" : ""}>${label("previous")}</button>
        <button type="button" data-step="1">${ui.next} →</button>
      </div>`;
    const form = panel.querySelector("form");
    const draftKey = key(topic, index);
    for (const [name, value] of Object.entries(drafts[lang][draftKey] || {})) {
      const field = form.elements.namedItem(name);
      if (field && typeof value === "string") field.value = value;
    }
    const saveDraft = () => {
      drafts[lang][draftKey] = Object.fromEntries(new FormData(form));
      save();
    };
    form.addEventListener("input", saveDraft);
    form.addEventListener("change", saveDraft);
    form.addEventListener("submit", event => {
      event.preventDefault();
      saveDraft();
      check(form, item, index);
    });
  }
  if (focus) {
    const heading = $("exercise-title");
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().top < 0 || bounds.top >= innerHeight) {
      heading.scrollIntoView({ block: "start" });
    }
  }
}

function fields(item) {
  const ui = t();
  if (item.rows) {
    const options = local(item.options).map((option, i) => `<option value="${i}">${option}</option>`).join("");
    return local(item.rows).map((row, i) => `<label class="match-row">
      <span>${row}</span><select name="match-${i}"><option value="">${label("select")}</option>${options}</select></label>`).join("");
  }
  if (item.options) {
    return local(item.options).map((option, i) => `<label class="option"><input type="radio" name="answer" value="${i}">${option}</label>`).join("");
  }
  if (item.minutes !== undefined) {
    return `<div class="number-fields"><label>${ui.answer}<input name="answer" inputmode="decimal" autocomplete="off"></label>
      <label>${ui.units}<select name="unit"><option value="1">${ui.minutes}</option><option value="60">${ui.hours}</option><option value="0.016666666666666666">${ui.seconds}</option></select></label></div>`;
  }
  return `<label>${ui.answer}<textarea name="answer" rows="4"></textarea></label>`;
}

function updateQuestionBadge(state) {
  const badge = document.querySelector(".question-pager [aria-current=step]");
  if (!badge) return;
  const tone = state === "correct" ? "solved" : "needsReview";
  badge.className = tone;
  badge.setAttribute("aria-label", t().question + " " + (queue[position] + 1) + ": " + label(tone));
}

function check(form, item, index) {
  const ui = t();
  const reply = $("reply");
  const data = new FormData(form);
  const answer = data.get("answer")?.trim() || "";
  let state = "pending";
  let feedback = local(item.feedback);
  if (item.rows) {
    const choices = item.rows[lang].map((_, i) => data.get("match-" + i));
    if (choices.includes("")) {
      reply.textContent = ui.requirement;
      return;
    }
    const rows = local(item.rows);
    const options = local(item.options);
    const answers = local(item.answers);
    state = choices.every((value, i) => Number(value) === answers[i]) ? "correct" : "wrong";
    feedback = "<ul>" + choices.map((value, i) => {
      const ok = Number(value) === answers[i];
      return `<li><strong>${rows[i]}</strong> — ${ok ? ui.correct : ui.wrong + ". " + label("expected") + " «" + options[answers[i]] + "»"}. ${local(item.reasons)[i]}</li>`;
    }).join("") + "</ul>";
  } else {
    if (!answer) {
      reply.textContent = ui.requirement;
      return;
    }
    if (item.options) state = Number(answer) === local(item.correct) ? "correct" : "wrong";
    if (item.minutes !== undefined) {
      const decimal = answer.replace(/[ \u202f\u00a0]/g, "").replace(",", ".");
      if (!/^\d+(?:\.\d+)?$/.test(decimal)) {
        reply.textContent = ui.invalid;
        return;
      }
      const minutes = Number(decimal) * Number(data.get("unit"));
      state = Math.abs(minutes - local(item.minutes)) < 0.005 ? "correct" : "wrong";
    }
    feedback = "<p>" + feedback + "</p>";
  }
  progress[lang][key(topic, index)] = state;
  save();
  controls();
  updateQuestionBadge(state);
  if (state !== "wrong") {
    for (const control of form.elements) control.disabled = true;
  }
  reply.className = state;
  reply.innerHTML = `<strong>${state === "pending" ? ui.self : ui[state]}</strong>${feedback}
    ${state === "pending" ? `<p class="meta">${label("optional")}</p><button type="button" data-rating>${ui.good}</button>` : ""}`;
  if (state !== "wrong") $("panel").querySelector('[data-step="1"]').focus({ preventScroll: true });
}

$("topics").addEventListener("click", event => {
  const button = event.target.closest("[data-topic]");
  if (!button) return;
  topic = topics.find(item => item.id === button.dataset.topic);
  renderTopic();
  $("topics").querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
});

$("panel").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-review")) {
    resetQueue(!review);
    $("exercise-title").focus({ preventScroll: true });
  }
  if (button.hasAttribute("data-restart")) {
    resetQueue(review && queue.length > 0, true);
    $("exercise-title").focus({ preventScroll: true });
  }
  if (button.hasAttribute("data-rating")) {
    progress[lang][key(topic, queue[position])] = "correct";
    save();
    controls();
    updateQuestionBadge("correct");
    button.disabled = true;
    $("panel").querySelector('[data-step="1"]').focus({ preventScroll: true });
  }
  if (button.dataset.position !== undefined || button.dataset.step) {
    position = button.dataset.position !== undefined ? Number(button.dataset.position) : position + Number(button.dataset.step);
    rememberPosition();
    renderExercise(true);
  }
});
$("language").addEventListener("change", event => {
  lang = event.target.value;
  save();
  renderTopic();
});
renderTopic();
