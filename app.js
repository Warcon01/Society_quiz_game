const gameData = [
  {
    category: "Общество",
    questions: [
      { points: 10, question: "Что такое общество?", answer: "Это все мы - люди." },
      { points: 20, question: "Как называют всех людей, живущих на Земле?", answer: "Человечество." },
      { points: 30, question: "Какую маленькую часть общества легче всего представить?", answer: "Свою семью." },
      {
        points: 40,
        question: "Человек - часть природы и одновременно часть общества. Почему это называют удивительной особенностью?",
        answer: "Потому что человек соединяет в себе природное и социальное начало.",
      },
      { points: 50, question: "Какие три главные части общества перечислены в учебнике?", answer: "Семья, народ, государство." },
    ],
  },
  {
    category: "Семья",
    questions: [
      { points: 10, question: "Кого объединяет семья?", answer: "Самых близких друг другу людей." },
      {
        points: 20,
        question: "Назови три дела, которые члены семьи делают вместе.",
        answer: "Живут под одной крышей, ведут совместное хозяйство, заботятся друг о друге.",
      },
      { points: 30, question: "Что такое родословная?", answer: "Перечень поколений одного рода; схема происхождения семьи." },
      { points: 40, question: "Как называется схема, на которой изображают предков?", answer: "Родословное древо." },
      {
        points: 50,
        question: "Почему семья - очень важная часть общества?",
        answer: "В семье формируется личность, передаются ценности, забота объединяет людей.",
      },
    ],
  },
  {
    category: "Народы",
    questions: [
      { points: 10, question: "Сколько народов живет в России?", answer: "Более 190 народов." },
      { points: 20, question: "Сколько всего народов на Земле?", answer: "До 4 тысяч." },
      {
        points: 30,
        question: "Назови три любых народа.",
        answer: "Например: русские, белорусы, китайцы. Также подходят аргентинцы, французы, итальянцы и другие.",
      },
      {
        points: 40,
        question: "Перечисли три признака, по которым народы отличаются друг от друга.",
        answer: "Язык, национальные костюмы, сказки и песни, танцы, цвет кожи, черты лица.",
      },
      {
        points: 50,
        question: "Как нужно относиться к традициям своего и других народов?",
        answer: "Уважать, проявлять интерес, беречь культурное наследие.",
      },
    ],
  },
  {
    category: "Государства",
    questions: [
      { points: 10, question: "Сколько государств на Земле?", answer: "Около 200." },
      {
        points: 20,
        question: "Что обязательно есть у любого государства? Назови четыре признака.",
        answer: "Своя территория, границы, столица, государственный язык. Также могут быть герб, флаг, гимн, правительство.",
      },
      { points: 30, question: "Как называется наша страна: полное официальное название?", answer: "Российская Федерация." },
      { points: 40, question: "Какой язык в России является государственным?", answer: "Русский." },
      { points: 50, question: "Кто является главой Российского государства?", answer: "Президент Российской Федерации." },
    ],
  },
  {
    category: "Россия",
    questions: [
      { points: 10, question: "Назови три государственных символа России.", answer: "Флаг, герб, гимн." },
      { points: 20, question: "Кто написал слова современного гимна России?", answer: "С. В. Михалков." },
      { points: 30, question: "Вставь пропущенное слово: “Россия - священная наша ...”", answer: "держава." },
      {
        points: 40,
        question: "О чем говорят данные слова гимна: “Славься, Отечество, наше свободное, братский народов союз вековой”?",
        answer: "О единстве народов России и свободе Отечества.",
      },
      {
        points: 50,
        question: "Как граждане России должны относиться к государственным символам и традициям разных народов?",
        answer: "Уважать, гордиться, бережно относиться.",
      },
    ],
  },
];

const initialTeams = [
  { name: "Команда 1", score: 0 },
  { name: "Команда 2", score: 0 },
  { name: "Команда 3", score: 0 },
];

let state = {
  teamCount: 2,
  teams: structuredClone(initialTeams),
  currentTeam: 0,
  used: {},
  finalResults: {},
  history: [],
  activeQuestion: null,
};

const els = {
  teams: document.querySelector("#teams"),
  board: document.querySelector("#board"),
  currentTeamName: document.querySelector("#currentTeamName"),
  modal: document.querySelector("#questionModal"),
  modalMeta: document.querySelector("#modalMeta"),
  modalTitle: document.querySelector("#modalTitle"),
  respondentName: document.querySelector("#respondentName"),
  questionText: document.querySelector("#questionText"),
  answerToggle: document.querySelector("#answerToggle"),
  answerBox: document.querySelector("#answerBox"),
  answerText: document.querySelector("#answerText"),
  missList: document.querySelector("#missList"),
  wrongBtn: document.querySelector("#wrongBtn"),
  correctBtn: document.querySelector("#correctBtn"),
  noScoreBtn: document.querySelector("#noScoreBtn"),
  undoBtn: document.querySelector("#undoBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  finalToggle: document.querySelector("#finalToggle"),
  finalContent: document.querySelector("#finalContent"),
  showFinalCriteria: document.querySelector("#showFinalCriteria"),
  finalCriteria: document.querySelector("#finalCriteria"),
  finalBets: document.querySelector("#finalBets"),
};

function cloneState() {
  return structuredClone({
    teamCount: state.teamCount,
    teams: state.teams,
    currentTeam: state.currentTeam,
    used: state.used,
    finalResults: state.finalResults,
  });
}

function pushHistory() {
  state.history.push(cloneState());
  if (state.history.length > 40) state.history.shift();
}

function restore(snapshot) {
  state = {
    ...state,
    ...structuredClone(snapshot),
    activeQuestion: null,
  };
  closeModal();
  render();
}

function activeTeams() {
  return state.teams.slice(0, state.teamCount);
}

function nextTeam(index = state.currentTeam) {
  return (index + 1) % state.teamCount;
}

function questionKey(categoryIndex, questionIndex) {
  return `${categoryIndex}-${questionIndex}`;
}

function render() {
  renderTeams();
  renderBoard();
  renderFinal();
  els.currentTeamName.textContent = state.teams[state.currentTeam].name;
  document.querySelectorAll("[data-team-count]").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.teamCount) === state.teamCount);
  });
  els.undoBtn.disabled = state.history.length === 0;
}

function renderTeams() {
  els.teams.innerHTML = "";
  activeTeams().forEach((team, index) => {
    const card = document.createElement("article");
    card.className = `team-card${index === state.currentTeam ? " active" : ""}`;

    const row = document.createElement("div");
    row.className = "team-name-row";

    const input = document.createElement("input");
    input.className = "team-name";
    input.value = team.name;
    input.setAttribute("aria-label", `Название команды ${index + 1}`);
    input.addEventListener("input", () => {
      state.teams[index].name = input.value.trim() || `Команда ${index + 1}`;
      els.currentTeamName.textContent = state.teams[state.currentTeam].name;
      renderFinal();
    });

    const controls = document.createElement("div");
    controls.className = "score-controls";
    controls.append(scoreButton("-10", () => adjustScore(index, -10)));
    controls.append(scoreButton("+10", () => adjustScore(index, 10)));

    const score = document.createElement("strong");
    score.className = "score";
    score.textContent = team.score;

    row.append(input, controls);
    card.append(row, score);
    els.teams.append(card);
  });
}

function scoreButton(label, handler) {
  const button = document.createElement("button");
  button.className = "mini-button";
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", handler);
  return button;
}

function renderBoard() {
  els.board.innerHTML = "";

  gameData.forEach((category) => {
    const header = document.createElement("div");
    header.className = "category";
    header.textContent = category.category;
    els.board.append(header);
  });

  for (let row = 0; row < 5; row += 1) {
    gameData.forEach((category, categoryIndex) => {
      const question = category.questions[row];
      const button = document.createElement("button");
      button.className = "cell";
      button.type = "button";
      button.textContent = question.points;
      button.disabled = Boolean(state.used[questionKey(categoryIndex, row)]);
      button.addEventListener("click", () => openQuestion(categoryIndex, row));
      els.board.append(button);
    });
  }
}

function renderFinal() {
  els.finalContent.hidden = !els.finalToggle.checked;
  els.finalBets.innerHTML = "";

  activeTeams().forEach((team, index) => {
    const result = state.finalResults[index];
    const scoreBefore = result ? result.scoreBefore : team.score;
    const row = document.createElement("div");
    row.className = `bet-row${result ? " final-locked" : ""}`;

    const info = document.createElement("div");
    info.className = "final-team-info";

    const name = document.createElement("strong");
    name.className = "final-team-name";
    name.textContent = team.name;

    const note = document.createElement("p");
    note.className = "final-score-note";
    if (result) {
      note.textContent = result.correct
        ? `Верно: ${scoreBefore} × 2 = ${team.score}`
        : `Неверно: очки сохранены, итог ${team.score}`;
    } else {
      note.textContent = `До финала: ${team.score}. При верном ответе станет ${team.score * 2}.`;
    }

    info.append(name, note);

    const actions = document.createElement("div");
    actions.className = "bet-actions";

    const wrong = document.createElement("button");
    wrong.className = "text-button danger";
    wrong.type = "button";
    wrong.textContent = "Неверно";
    wrong.disabled = Boolean(result);
    wrong.addEventListener("click", () => applyFinal(index, false));

    const correct = document.createElement("button");
    correct.className = "primary-button";
    correct.type = "button";
    correct.textContent = "Верно ×2";
    correct.disabled = Boolean(result);
    correct.addEventListener("click", () => applyFinal(index, true));

    actions.append(wrong, correct);
    row.append(info, actions);
    els.finalBets.append(row);
  });
}

function openQuestion(categoryIndex, questionIndex) {
  const category = gameData[categoryIndex];
  const question = category.questions[questionIndex];
  state.activeQuestion = {
    categoryIndex,
    questionIndex,
    respondent: state.currentTeam,
    missed: [],
  };

  els.modalMeta.textContent = `${category.category} / ${question.points} баллов`;
  els.modalTitle.textContent = `${question.points}`;
  els.questionText.textContent = question.question;
  els.answerText.textContent = question.answer;
  els.answerBox.hidden = true;
  els.answerToggle.textContent = "Показать ответ";
  updateQuestionControls();
  els.modal.hidden = false;
}

function updateQuestionControls() {
  const active = state.activeQuestion;
  if (!active) return;

  els.respondentName.textContent = state.teams[active.respondent].name;
  els.missList.innerHTML = "";
  active.missed.forEach((teamIndex) => {
    const chip = document.createElement("span");
    chip.className = "miss-chip";
    chip.textContent = `${state.teams[teamIndex].name}: неверно`;
    els.missList.append(chip);
  });

  els.wrongBtn.disabled = active.missed.length >= state.teamCount - 1;
  els.wrongBtn.textContent = active.missed.length >= state.teamCount - 1 ? "Больше нет команд" : "Неверно";
}

function closeModal() {
  els.modal.hidden = true;
  state.activeQuestion = null;
}

function answerCorrect() {
  const active = state.activeQuestion;
  if (!active) return;

  const question = gameData[active.categoryIndex].questions[active.questionIndex];
  pushHistory();
  state.teams[active.respondent].score += question.points;
  state.currentTeam = nextTeam(active.respondent);
  state.used[questionKey(active.categoryIndex, active.questionIndex)] = true;
  closeModal();
  render();
}

function answerWrong() {
  const active = state.activeQuestion;
  if (!active || active.missed.includes(active.respondent)) return;

  active.missed.push(active.respondent);
  let candidate = nextTeam(active.respondent);
  while (active.missed.includes(candidate) && active.missed.length < state.teamCount) {
    candidate = nextTeam(candidate);
  }
  active.respondent = candidate;
  updateQuestionControls();
}

function closeWithoutScore() {
  const active = state.activeQuestion;
  if (!active) return;

  pushHistory();
  state.currentTeam = nextTeam(state.currentTeam);
  state.used[questionKey(active.categoryIndex, active.questionIndex)] = true;
  closeModal();
  render();
}

function adjustScore(index, delta) {
  pushHistory();
  state.teams[index].score += delta;
  render();
}

function applyFinal(index, isCorrect) {
  if (state.finalResults[index]) return;

  pushHistory();
  const scoreBefore = state.teams[index].score;
  state.finalResults[index] = { correct: isCorrect, scoreBefore };
  if (isCorrect) {
    state.teams[index].score = scoreBefore * 2;
  }
  render();
}

document.querySelectorAll("[data-team-count]").forEach((button) => {
  button.addEventListener("click", () => {
    pushHistory();
    state.teamCount = Number(button.dataset.teamCount);
    if (state.currentTeam >= state.teamCount) state.currentTeam = 0;
    render();
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

els.answerToggle.addEventListener("click", () => {
  els.answerBox.hidden = !els.answerBox.hidden;
  els.answerToggle.textContent = els.answerBox.hidden ? "Показать ответ" : "Скрыть ответ";
});

els.correctBtn.addEventListener("click", answerCorrect);
els.wrongBtn.addEventListener("click", answerWrong);
els.noScoreBtn.addEventListener("click", closeWithoutScore);
els.undoBtn.addEventListener("click", () => {
  const snapshot = state.history.pop();
  if (snapshot) restore(snapshot);
});

els.resetBtn.addEventListener("click", () => {
  const confirmed = window.confirm("Начать новую игру и сбросить счет?");
  if (!confirmed) return;
  state = {
    teamCount: state.teamCount,
    teams: structuredClone(initialTeams),
    currentTeam: 0,
    used: {},
    finalResults: {},
    history: [],
    activeQuestion: null,
  };
  els.finalToggle.checked = false;
  els.finalCriteria.hidden = true;
  render();
});

els.finalToggle.addEventListener("change", renderFinal);
els.showFinalCriteria.addEventListener("click", () => {
  els.finalCriteria.hidden = !els.finalCriteria.hidden;
  els.showFinalCriteria.textContent = els.finalCriteria.hidden ? "Показать критерии" : "Скрыть критерии";
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !els.modal.hidden) closeModal();
});

render();
