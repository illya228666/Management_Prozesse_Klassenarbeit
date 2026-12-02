"use strict";

const minutesPerYear = 365 * 24 * 60;
const germanNumber = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 8 });
const exercises = [
  { service: "Ein Kliniksystem", availability: 99.99 },
  { service: "Ein Bestellportal", availability: 99.95 },
];

const localeToggle = document.getElementById("locale-toggle");
const localeHelp = document.getElementById("locale-help");
const title = document.getElementById("practice-title");
const taskCount = document.getElementById("task-count");
const question = document.getElementById("question");
const form = document.getElementById("answer-form");
const answer = document.getElementById("answer");
const unit = document.getElementById("unit");
const hintButton = document.getElementById("hint-button");
const hint = document.getElementById("hint");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const summary = document.getElementById("summary");
const results = document.getElementById("results");
const restartButton = document.getElementById("restart-button");

const outcomes = [];
let index = 0;
let usedHelp = false;

function exerciseValues() {
  const { availability } = exercises[index];
  // The given SLA values have at most two decimal places. Compute the
  // complement in hundredths of a percentage point before converting it.
  const missingHundredths = 10000 - Math.round(availability * 100);
  return {
    availability,
    missingPercent: missingHundredths / 100,
    expected: minutesPerYear * missingHundredths / 10000,
  };
}

function showFeedback(heading, message, isError = false) {
  const notice = document.createElement("p");
  notice.className = isError ? "notice error" : "notice";
  const label = document.createElement("strong");
  label.textContent = heading;
  notice.append(label, message);
  feedback.replaceChildren(notice);
}

function showExercise() {
  const exercise = exercises[index];
  usedHelp = false;
  title.textContent = "Jetzt bist du dran";
  taskCount.textContent = `Aufgabe ${index + 1} von ${exercises.length}`;
  question.textContent = `${exercise.service} ist rund um die Uhr in Betrieb. Das SLA garantiert ${germanNumber.format(exercise.availability)} % Verfügbarkeit. Wie lang darf es in einem Jahr mit 365 Tagen ausfallen? Gib die Antwort in Minuten ein, ohne zu runden.`;
  form.reset();
  answer.removeAttribute("aria-invalid");
  unit.removeAttribute("aria-invalid");
  form.hidden = false;
  hint.hidden = true;
  hintButton.setAttribute("aria-expanded", "false");
  hintButton.textContent = "Tipp anzeigen";
  feedback.replaceChildren();
  summary.hidden = true;
  nextButton.hidden = false;
  nextButton.textContent = "Überspringen";
}

function showSummary() {
  title.textContent = "Übung abgeschlossen";
  taskCount.textContent = "";
  question.textContent = "";
  form.hidden = true;
  hint.hidden = true;
  feedback.replaceChildren();
  nextButton.hidden = true;
  results.replaceChildren(...outcomes.map((outcome, position) => {
    const item = document.createElement("li");
    item.textContent = `${exercises[position].service.replace(/^Ein /, "")} · ${outcome}`;
    return item;
  }));
  summary.hidden = false;
  title.focus();
}

function matches(value, expected) {
  return Math.abs(value - expected) < 0.00000001;
}

function diagnose(value, selectedUnit, { availability, missingPercent, expected }) {
  const minutes = germanNumber.format(expected);
  if (selectedUnit !== "min") {
    const selectedHours = selectedUnit === "h";
    const converted = selectedHours ? value * 60 : value / 60;
    if (matches(converted, expected)) {
      return selectedHours
        ? "Dein Wert stimmt in Stunden. Multipliziere ihn mit 60 und wähle Minuten."
        : "Dein Wert stimmt in Sekunden. Teile ihn durch 60 und wähle Minuten.";
    }
    if (matches(value, expected)) {
      return `Der Zahlenwert ${minutes} stimmt. Wähle als Einheit Minuten.`;
    }
    return "Gesucht sind Minuten. Rechne zuerst das gesamte Jahr in Minuten um und verwende diese Einheit für dein Ergebnis.";
  }
  if (matches(value, expected / 60)) {
    return "Dein Wert entspricht der Ausfallzeit in Stunden. Multipliziere ihn mit 60, um Minuten zu erhalten.";
  }
  if (matches(value, expected * 60)) {
    return "Dein Wert entspricht der Ausfallzeit in Sekunden. Teile ihn durch 60, um Minuten zu erhalten.";
  }
  if (matches(value, expected * 100)) {
    return "Vermutlich hast du den Prozentwert direkt multipliziert. Teile den Prozentwert der Nichtverfügbarkeit zuerst durch 100.";
  }
  if (matches(value, expected / 100)) {
    return "Dein Ergebnis ist um den Faktor 100 zu klein. Wandle die Nichtverfügbarkeit genau einmal von Prozent in einen Dezimalanteil um.";
  }
  if (matches(value, minutesPerYear * availability / 100)) {
    return "Du hast wahrscheinlich die verfügbare Zeit berechnet. Ziehe die garantierte Verfügbarkeit zuerst von 100 % ab.";
  }
  if (matches(value, minutesPerYear)) {
    return "Das ist die Gesamtzeit des Jahres. Multipliziere sie noch mit dem Anteil der Nichtverfügbarkeit.";
  }
  if (matches(value, Math.round(expected))) {
    return "Dein Ergebnis sieht gerundet aus. Gib hier auch die Nachkommastellen ein.";
  }
  return `Rechne als Nächstes ${germanNumber.format(missingPercent)} % Nichtverfügbarkeit in einen Dezimalanteil um. Multipliziere diesen Anteil mit 525.600 Minuten.`;
}

localeToggle.addEventListener("click", () => {
  localeHelp.hidden = !localeHelp.hidden;
  localeToggle.setAttribute("aria-expanded", String(!localeHelp.hidden));
});

hintButton.addEventListener("click", () => {
  const { availability } = exerciseValues();
  hint.hidden = !hint.hidden;
  hintButton.setAttribute("aria-expanded", String(!hint.hidden));
  hintButton.textContent = hint.hidden ? "Tipp anzeigen" : "Tipp ausblenden";
  if (!hint.hidden) {
    usedHelp = true;
    hint.textContent = `Beginne mit (100 − ${germanNumber.format(availability)}) ÷ 100. Multipliziere den Anteil anschließend mit 365 × 24 × 60 Minuten.`;
  }
});

answer.addEventListener("input", () => answer.removeAttribute("aria-invalid"));
unit.addEventListener("change", () => unit.removeAttribute("aria-invalid"));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (outcomes[index]) return;
  const raw = answer.value.trim();
  if (!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw)) {
    answer.setAttribute("aria-invalid", "true");
    showFeedback("Zahl eingeben", "Nutze eine Zahl mit Komma oder Punkt und lass Tausendertrennzeichen weg.", true);
    answer.focus();
    return;
  }
  if (!unit.value) {
    unit.setAttribute("aria-invalid", "true");
    showFeedback("Einheit auswählen", "Wähle die Einheit zu deinem Zahlenwert.", true);
    unit.focus();
    return;
  }

  const value = Number(raw.replace(",", "."));
  const calculation = exerciseValues();
  if (unit.value !== "min" || !matches(value, calculation.expected)) {
    usedHelp = true;
    showFeedback("Noch nicht richtig", diagnose(value, unit.value, calculation), true);
    nextButton.textContent = index + 1 < exercises.length ? "Neue Aufgabe" : "Übung beenden";
    return;
  }

  const outcome = usedHelp ? "Mit Hilfe gelöst" : "Selbstständig gelöst";
  outcomes[index] = outcome;
  const portion = germanNumber.format(calculation.missingPercent / 100);
  const minutes = germanNumber.format(calculation.expected);
  showFeedback(outcome, `525.600 min × ${portion} = ${minutes} min pro Jahr.`);
  form.hidden = true;
  hint.hidden = true;
  nextButton.textContent = index + 1 < exercises.length ? "Neue Aufgabe" : "Ergebnis ansehen";
  nextButton.focus();
});

nextButton.addEventListener("click", () => {
  outcomes[index] ??= "Übersprungen";
  index += 1;
  if (index === exercises.length) {
    showSummary();
  } else {
    showExercise();
    title.focus();
  }
});

restartButton.addEventListener("click", () => {
  index = 0;
  outcomes.length = 0;
  showExercise();
  title.focus();
});

showExercise();
