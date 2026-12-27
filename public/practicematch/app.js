const matchProblem = createMatcher(practiceTechniques);
const query = document.getElementById("query");
const result = document.getElementById("result");
const counter = document.getElementById("counter");
let browserStorage;
try { browserStorage = window.localStorage; } catch { browserStorage = null; }
const notebook = createNotebook(browserStorage);
const exercises = practiceTechniques.flatMap(technique => technique.problems.map(problem => ({
  id: technique.id + "/" + problem[0], problem, technique
})));
let activeMatch = null;
let problemIndex = 0;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, action) {
  const node = element("button", text);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function disclosure(title, body) {
  const node = element("details", "", "disclosure");
  node.append(element("summary", title), element("p", body));
  return node;
}

function examplePanel(id, open = false) {
  const example = practiceExamples[id];
  if (!example) return document.createDocumentFragment();
  const panel = element("details", "", "example-panel");
  panel.open = open;
  panel.append(element("summary", "Try this example"), element("p", example.question));
  if (example.before) {
    const requirements = example.before.map(([first, second]) => first + " before " + second);
    panel.append(element("p", requirements.join(" · "), "order-constraints"));
  }
  const form = element("form", "", "answer-form");
  const label = element("label", example.before ? "Your order" : "Your answer");
  const input = element("input");
  input.type = "text";
  input.maxLength = 80;
  input.autocomplete = "off";
  input.spellcheck = false;
  input.placeholder = example.before ? "Letters in order" : "Whole number";
  if (!example.before && example.answer >= 0) input.inputMode = "numeric";
  label.append(input);
  const submit = element("button", "Check answer");
  submit.type = "submit";
  const feedback = element("p", "", "answer-feedback");
  feedback.setAttribute("role", "status");
  form.append(label, submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const checked = checkExample(example, input.value);
    feedback.textContent = checked.message;
    feedback.dataset.correct = String(checked.correct);
    input.setAttribute("aria-invalid", String(!checked.correct));
  });
  input.addEventListener("input", () => {
    feedback.textContent = "";
    input.removeAttribute("aria-invalid");
  });
  const answer = example.before ? "One valid order is " + [...example.answer].join(" → ") : String(example.answer);
  panel.append(form, feedback, disclosure("Show worked answer", answer + ". " + example.explanation));
  return panel;
}

function showCard(focusTitle = false) {
  result.dataset.state = "match";
  const [title, prompt, hint] = activeMatch.problems[problemIndex];
  const heading = element("h3", title);
  heading.tabIndex = -1;
  result.replaceChildren(heading, element("p", prompt));
  counter.textContent = (problemIndex + 1) + " of " + activeMatch.problems.length;
  const actions = element("div", "", "result-actions");
  if (activeMatch.problems.length > 1) {
    actions.append(button("Try another match →", () => {
      problemIndex = (problemIndex + 1) % activeMatch.problems.length;
      showCard(true);
    }));
  }
  const id = activeMatch.technique.id + "/" + title;
  result.append(examplePanel(id, true));
  const save = button("", () => {
    const { saved } = notebook.update(id, { saved: !notebook.read(id).saved });
    setSaveLabel(save, saved);
    refreshCount();
  });
  save.className = "save-button";
  setSaveLabel(save, notebook.read(id).saved);
  actions.append(save);
  result.append(actions);
  result.append(disclosure("Show a hint", hint),
    disclosure("Reveal the connection", activeMatch.technique.name + ". " + activeMatch.technique.connection));
  if (focusTitle) heading.focus();
}

function resetResult(state, title, message) {
  activeMatch = null;
  result.dataset.state = state;
  counter.textContent = "";
  result.replaceChildren(element("h3", title), element("p", message));
}

function search(focusTitle = false) {
  const assessment = matchProblem.assess(query.value);
  activeMatch = assessment.match;
  problemIndex = 0;
  if (activeMatch) showCard(focusTitle);
  else {
    const questions = {
      "bfs/dijkstra": "Does every move cost the same, or do some moves cost more? Add the costs you need to minimize.",
      "prefix/window": "Are the start and end positions given, or do you need to find the best stretch? Add that detail.",
      "bfs/union": "Do you need the fewest steps between two places, or do you need to know which places remain connected as links arrive?",
      "interval/topological": "Does each task have a fixed time slot, or does it have prerequisites that must finish first?"
    };
    const pair = (assessment.contenders || []).slice().sort().join("/");
    const guidance = {
      outside: "This looks outside the eight techniques in this bank. Browse the bank to choose a starting exercise.",
      "changing-range": "The range-sum exercises here assume fixed values. Can past values change between queries? Include that constraint and the required query time.",
      "route-objective": questions["bfs/dijkstra"]
    };
    const message = guidance[assessment.reason] || questions[pair] ||
      "Describe the allowed operations, their costs, and the result you need. These details help distinguish similar problems.";
    resetResult("empty", "No clear match yet", message);
    if (focusTitle) {
      const heading = result.querySelector("h3");
      heading.tabIndex = -1;
      heading.focus();
    }
  }
}

function usePrompt(prompt) {
  query.value = prompt;
  search(true);
}

document.getElementById("search").addEventListener("submit", event => {
  event.preventDefault();
  search(true);
});
query.addEventListener("input", () => {
  if (result.dataset.state !== "editing") {
    resetResult("editing", "Ready when you are", "Choose Find a match to search using your edited problem.");
  }
});

const examples = [
  ["Maze route", "I am in a maze with blocked cells. I can move up, down, left or right. How do I find the fewest steps to reach the exit?"],
  ["Daily deliveries", "Packages must be shipped in order within D days. What is the smallest daily capacity that works?"],
  ["Study streak", "I have a sequence of topics I studied. Find the longest contiguous stretch without repeating a topic."]
];
for (const [label, prompt] of examples) {
  document.getElementById("examples").append(button(label, () => usePrompt(prompt)));
}

const total = practiceTechniques.reduce((n, technique) => n + technique.problems.length, 0);
document.getElementById("bank-count").textContent = total + " exercises · " + practiceTechniques.length + " techniques";
for (const technique of practiceTechniques) {
  const section = element("div");
  const links = element("div", "", "bank-group");
  for (const [title, prompt] of technique.problems) {
    links.append(button(title, () => usePrompt(prompt)));
  }
  section.append(element("h4", technique.name), links);
  document.getElementById("bank").append(section);
}

query.value = examples[0][1];
search();

function setSaveLabel(node, saved) {
  node.textContent = saved ? "Saved to notebook" : "Save to notebook";
  node.setAttribute("aria-pressed", String(saved));
}

function refreshCount() {
  const saved = exercises.filter(ex => notebook.read(ex.id).saved);
  document.getElementById("saved-count").textContent = saved.length;
  const solved = saved.filter(ex => notebook.read(ex.id).solved).length;
  document.getElementById("notebook-summary").textContent = saved.length
    ? solved + " of " + saved.length + " saved exercises solved."
    : "Save a practice match to keep your reasoning and revisit it later.";
  document.getElementById("storage-warning").hidden = notebook.isPersistent();
  return saved;
}

function showNotebook() {
  const list = document.getElementById("notebook-entries");
  list.replaceChildren();
  const saved = refreshCount();
  if (!saved.length) {
    const link = element("a", "Find a practice problem →", "empty-link");
    link.href = "#practice";
    list.append(link);
  }
  for (const { id, problem, technique } of saved) {
    const record = notebook.read(id);
    const card = element("article", "", "panel notebook-card");
    const [title, prompt, hint] = problem;
    card.append(element("h2", title), element("p", prompt), examplePanel(id), disclosure("Show a hint", hint),
      disclosure("Reveal the technique", technique.name + ". " + technique.connection));
    const noteLabel = element("label", "My working notes");
    const notes = element("textarea");
    notes.rows = 3;
    notes.maxLength = 4000;
    notes.placeholder = "Record an approach or a question for next time.";
    notes.value = record.notes;
    notes.addEventListener("input", () => {
      notebook.update(id, { notes: notes.value });
      document.getElementById("storage-warning").hidden = notebook.isPersistent();
    });
    noteLabel.append(notes);
    const footer = element("div", "", "notebook-footer");
    const solvedLabel = element("label", "", "solved-label");
    const solved = element("input");
    solved.type = "checkbox";
    solved.checked = record.solved;
    solved.addEventListener("change", () => {
      notebook.update(id, { solved: solved.checked });
      refreshCount();
    });
    solvedLabel.append(solved, "Solved");
    footer.append(solvedLabel, button("Unsave", () => {
      notebook.update(id, { saved: false });
      showNotebook();
    }));
    card.append(noteLabel, footer);
    list.append(card);
  }
}

function showView() {
  const inNotebook = location.hash === "#notebook";
  document.getElementById("practice-view").hidden = inNotebook;
  document.getElementById("notebook-view").hidden = !inNotebook;
  for (const [id, active] of [["practice-link", !inNotebook], ["notebook-link", inNotebook]]) {
    const link = document.getElementById(id);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (inNotebook) showNotebook();
  else {
    refreshCount();
    if (activeMatch) {
      const problem = activeMatch.problems[problemIndex];
      setSaveLabel(result.querySelector(".save-button"), notebook.read(activeMatch.technique.id + "/" + problem[0]).saved);
    }
  }
}

window.addEventListener("hashchange", showView);
window.addEventListener("storage", event => {
  if (event.key === null || event.key.startsWith("practicematch.v1.")) showView();
});
showView();
