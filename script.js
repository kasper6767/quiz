const questions = [
  {
    type: "Jedna odpowiedź",
    text: "Czy szereg $\\sum_{n=1}^{\\infty}\\frac{1}{n^p}$ jest zbieżny dla $p=2$?",
    options: ["Tak, jest zbieżny", "Nie, jest rozbieżny"],
    answer: "Tak, jest zbieżny",
    explanation: "To szereg $p$-ty. Jest zbieżny dla $p>1$, a dla $p=2$ spełniony jest warunek $p>1$."
  },
  {
    type: "Prawda / fałsz",
    text: "Warunek konieczny zbieżności $a_n \\to 0$ wystarcza do stwierdzenia zbieżności szeregu $\\sum a_n$.",
    options: ["Prawda", "Fałsz"],
    answer: "Fałsz",
    explanation: "Warunek $a_n\\to0$ jest konieczny, ale nie wystarczający. Przykładem jest szereg harmoniczny $\\sum 1/n$, którego wyraz dąży do zera, lecz szereg jest rozbieżny."
  },
  {
    type: "Wielokrotnego wyboru",
    text: "Które kryteria badają zachowanie szeregu bezwzględnie?",
    options: ["Kryterium Cauchy'ego", "Kryterium d'Alemberta", "Kryterium Leibniza", "Kryterium porównawcze"],
    answer: ["Kryterium Cauchy'ego", "Kryterium d'Alemberta", "Kryterium porównawcze"],
    explanation: "Kryteria Cauchy'ego, d'Alemberta i porównawcze można stosować do badania zbieżności bezwzględnej. Kryterium Leibniza dotyczy szeregów naprzemiennych."
  },
  {
    type: "Kryterium d'Alemberta",
    text: "Dla szeregu o wyrazach dodatnich $\\lim_{n\\to\\infty}\\frac{a_{n+1}}{a_n}=L$. Jakie będzie rozstrzygnięcie, gdy $L=0{,}4$?",
    options: ["Szereg jest zbieżny", "Szereg jest rozbieżny", "Kryterium nie rozstrzyga"],
    answer: "Szereg jest zbieżny",
    explanation: "Granica ilorazu jest mniejsza od $1$, więc kryterium d'Alemberta rozstrzyga zbieżność szeregu o wyrazach dodatnich."
  },
  {
    type: "Kryterium Cauchy'ego",
    text: "Jeżeli $\\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}=2$, to szereg $\\sum a_n$:",
    options: ["jest zbieżny bezwzględnie", "jest rozbieżny", "może być zbieżny lub rozbieżny"],
    answer: "jest rozbieżny",
    explanation: "Gdy granica pierwiastka jest większa od $1$, wyrazy nie maleją do zera w sposób odpowiedni i szereg jest rozbieżny."
  },
  {
    type: "Porównanie",
    text: "Szereg $\\sum_{n=1}^{\\infty}\\frac{1}{n^2+n}$ jest zbieżny, ponieważ:",
    options: ["występuje kryterium Leibniza", "$0 \\le 1/(n^2+n) \\le 1/n^2$, a $\\sum 1/n^2$ jest zbieżny", "$1/(n^2+n) \\ge 1/n$, a $\\sum 1/n$ jest zbieżny"],
    answer: "$0 \\le 1/(n^2+n) \\le 1/n^2$, a $\\sum 1/n^2$ jest zbieżny",
    explanation: "Wyraz badany jest dodatni i nie większy od wyrazu zbieżnego szeregu $p=2$, dlatego kryterium porównawcze daje zbieżność."
  },
  {
    type: "Uzupełnij wynik",
    text: "Podaj granicę $L$ kryterium d'Alemberta dla $a_n=\\frac{3^n}{n!}$.",
    inputType: "text",
    answer: ["0", "0.0", "zero"],
    explanation: "Ponieważ $a_{n+1}/a_n=3/(n+1)$, granica wynosi $0<1$. Szereg $\\sum 3^n/n!$ jest zbieżny."
  },
  {
    type: "Kryterium Leibniza",
    text: "Który szereg naprzemienny spełnia warunki kryterium Leibniza?",
    options: [
      "$\\sum_{n=1}^{\\infty}(-1)^n\\frac1n$",
      "$\\sum_{n=1}^{\\infty}(-1)^n\\frac{n}{n+1}$",
      "$\\sum_{n=1}^{\\infty}(-1)^n n$"
    ],
    answer: "$\\sum_{n=1}^{\\infty}(-1)^n\\frac1n$",
    explanation: "W szeregu harmonicznym naprzemiennym ciąg $1/n$ jest malejący i dąży do zera, więc kryterium Leibniza zapewnia zbieżność warunkową."
  },
  {
    type: "Zbieżność bezwzględna",
    text: "Szereg $\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n^2}$ jest:",
    options: ["bezwzględnie zbieżny", "warunkowo zbieżny", "rozbieżny"],
    answer: "bezwzględnie zbieżny",
    explanation: "Po zastosowaniu wartości bezwzględnej otrzymujemy szereg $\\sum 1/n^2$, który jest zbieżny."
  },
  {
    type: "Kryterium całkowe",
    text: "Funkcja $f(x)=1/(x(\\ln x)^2)$ jest dodatnia i malejąca dla $x\\ge2$. Czy $\\sum_{n=2}^{\\infty}f(n)$ jest zbieżny?",
    options: ["Tak", "Nie"],
    answer: "Tak",
    explanation: "Całka $\\int_2^{\\infty}dx/[x(\\ln x)^2]$ jest skończona i wynosi $1/\\ln2$, dlatego kryterium całkowe rozstrzyga zbieżność."
  },
  {
    type: "Liczba",
    text: "W kryterium Cauchy'ego dla szeregu $\\sum (1/3)^n$ podaj granicę pierwiastka $\\lim_{n\\to\\infty}\\sqrt[n]{a_n}$.",
    inputType: "number",
    answer: ["0.3333333333333333", "1/3", "0.33"],
    explanation: "Tu $\\sqrt[n]{(1/3)^n}=1/3$. Ponieważ granica jest mniejsza od $1$, szereg jest zbieżny."
  },
  {
    type: "Dobór kryterium",
    text: "Które kryterium jest najbardziej naturalne dla badania szeregu $\\sum_{n=1}^{\\infty}\\frac{n^2}{2^n}$?",
    options: ["Kryterium d'Alemberta", "Kryterium Leibniza", "Kryterium Dirichleta", "Warunek $a_n\\to0$"],
    answer: "Kryterium d'Alemberta",
    explanation: "Iloraz kolejnych wyrazów zawiera czynnik geometryczny $2$ i łatwo z niego otrzymać granicę $L=1/2$."
  }
];

const questionsContainer = document.getElementById("questions");
const quizForm = document.getElementById("quizForm");
const submitButton = document.getElementById("submitButton");
const restartButton = document.getElementById("restartButton");
const resultSection = document.getElementById("result");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

function normalize(value) {
  return value.trim().toLowerCase()
    .replace(",", ".")
    .replace(/\s+/g, " ");
}

function renderQuestions() {
  questionsContainer.innerHTML = "";
  questions.forEach((question, index) => {
    const card = document.createElement("section");
    card.className = "question-card";
    card.dataset.index = index;

    let controls = "";
    if (question.options) {
      const multiple = question.answer instanceof Array;
      const inputType = multiple ? "checkbox" : "radio";
      controls = `<div class="options">${question.options.map((option) => `
        <label class="option">
          <input type="${inputType}" name="q${index}" value="${escapeAttribute(option)}">
          <span>${option}</span>
        </label>
      `).join("")}</div>`;
    } else {
      const inputType = question.inputType || "text";
      controls = `<input class="${inputType === "number" ? "numeric-input" : "text-input"}"
        type="${inputType}" name="q${index}" aria-label="Odpowiedź do pytania ${index + 1}"
        ${inputType === "number" ? 'step="any" inputmode="decimal"' : ""} placeholder="Wpisz odpowiedź">`;
    }

    card.innerHTML = `
      <div class="question-head">
        <div class="question-number">${index + 1}</div>
        <div>
          <span class="question-type">${question.type}</span>
          <p class="question-text">${question.text}</p>
        </div>
      </div>
      ${controls}
      <div class="explanation"></div>
    `;
    questionsContainer.appendChild(card);
  });

  if (window.MathJax) {
    window.MathJax.typesetPromise?.();
  }
  bindProgress();
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function bindProgress() {
  quizForm.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", updateProgress);
    input.addEventListener("change", updateProgress);
  });
}

function updateProgress() {
  let answered = 0;
  questions.forEach((question, index) => {
    const controls = quizForm.querySelectorAll(`[name="q${index}"]`);
    const hasAnswer = Array.from(controls).some(control =>
      control.type === "checkbox" || control.type === "radio" ? control.checked : normalize(control.value) !== ""
    );
    if (hasAnswer) answered++;
  });
  progressText.textContent = `${answered} / ${questions.length}`;
  progressBar.style.width = `${answered / questions.length * 100}%`;
}

function getAnswer(index) {
  const controls = Array.from(quizForm.querySelectorAll(`[name="q${index}"]`));
  if (!controls.length) return [];
  if (controls[0].type === "checkbox") {
    return controls.filter(control => control.checked).map(control => control.value);
  }
  if (controls[0].type === "radio") {
    const selected = controls.find(control => control.checked);
    return selected ? [selected.value] : [];
  }
  return [controls[0].value];
}

function isCorrect(question, given) {
  if (question.answer instanceof Array) {
    if (question.options) {
      if (given.length !== question.answer.length) return false;
      return question.answer.every(answer => given.includes(answer));
    }
    if (!given.length) return false;
    const input = normalize(given[0]);
    if (question.answer.some(answer => normalize(answer) === input)) return true;
    if (question.inputType === "number") {
      const typed = Number(input);
      return Number.isFinite(typed) && Math.abs(typed - 1 / 3) < 1e-9;
    }
    return false;
  }
  return given.length > 0 && normalize(given[0]) === normalize(question.answer);
}

quizForm.addEventListener("submit", event => {
  event.preventDefault();
  let score = 0;

  questions.forEach((question, index) => {
    const card = questionsContainer.querySelector(`[data-index="${index}"]`);
    const given = getAnswer(index);
    const correct = isCorrect(question, given);
    if (correct) score++;

    card.classList.remove("correct", "incorrect");
    card.classList.add(correct ? "correct" : "incorrect");
    const explanation = card.querySelector(".explanation");
    explanation.innerHTML = `<strong>${correct ? "Poprawnie." : "Odpowiedź do sprawdzenia."}</strong> ${question.explanation}`;
    explanation.classList.add("visible");
  });

  if (window.MathJax) {
    window.MathJax.typesetPromise?.();
  }

  const percent = Math.round(score / questions.length * 100);
  let message = "Warto wrócić do kryteriów i spróbować ponownie.";
  if (percent >= 85) message = "Świetny wynik — masz bardzo dobrą znajomość kryteriów!";
  else if (percent >= 65) message = "Dobry wynik — wystarczy jeszcze uzupełnić kilka luk.";

  resultSection.innerHTML = `
    <p class="eyebrow">Wynik testu</p>
    <p class="result-score">${score}/${questions.length} · ${percent}%</p>
    <p class="result-message">${message}</p>
  `;
  resultSection.hidden = false;
  submitButton.hidden = true;
  restartButton.hidden = false;
  resultSection.scrollIntoView({ behavior: "smooth", block: "center" });
});

restartButton.addEventListener("click", () => {
  quizForm.reset();
  resultSection.hidden = true;
  submitButton.hidden = false;
  restartButton.hidden = true;
  progressText.textContent = "0 / 12";
  progressBar.style.width = "0";
  renderQuestions();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderQuestions();
