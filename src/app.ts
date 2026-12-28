import { balances, formatAmount, parseAmount, settle, type Expense } from "./split.js";

interface State {
  people: string[];
  expenses: Expense[];
}

const KEY = "del-regningen";
const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const person = el<HTMLInputElement>("person");
const description = el<HTMLInputElement>("description");
const amount = el<HTMLInputElement>("amount");
const payer = el<HTMLSelectElement>("payer");

// Gemmes i browseren, så listen overlever, at siden genindlæses.
let state: State = JSON.parse(localStorage.getItem(KEY) ?? "null") ?? { people: [], expenses: [] };

function node<K extends keyof HTMLElementTagNameMap>(tag: K, ...children: (Node | string)[]) {
  const element = document.createElement(tag);
  element.append(...children);
  return element;
}

function withClass<E extends HTMLElement>(element: E, className: string) {
  element.className = className;
  return element;
}

const emptyRow = (text: string) => withClass(node("li", text), "empty");

function renderPeople() {
  el("people").replaceChildren(
    ...(state.people.length
      ? state.people.map((name) => withClass(node("span", name), "chip"))
      : [withClass(node("span", "Tilføj mindst to personer."), "empty")]),
  );

  payer.replaceChildren(...state.people.map((name) => new Option(name)));
  el("participants").replaceChildren(
    ...state.people.map((name) => {
      const box = node("input");
      box.type = "checkbox";
      box.value = name;
      box.checked = true;
      return withClass(node("label", box, name), "chip");
    }),
  );
  el<HTMLButtonElement>("add-expense").disabled = state.people.length < 2;
}

function renderResults() {
  el("total").textContent = formatAmount(state.expenses.reduce((sum, expense) => sum + expense.amount, 0));

  el("expenses").replaceChildren(
    ...(state.expenses.length
      ? state.expenses.map((expense, i) => {
          const remove = withClass(node("button", "×"), "remove");
          remove.setAttribute("aria-label", `Slet ${expense.description}`);
          remove.addEventListener("click", () => {
            state.expenses.splice(i, 1);
            save();
            renderResults();
          });
          const details = node("small", `${expense.payer} betalte · deles mellem ${expense.participants.join(", ")}`);
          return node("li", node("span", expense.description, details), node("strong", formatAmount(expense.amount)), remove);
        })
      : [emptyRow("Ingen udgifter endnu.")]),
  );

  const transfers = settle(balances(state.people, state.expenses));
  el("transfers").replaceChildren(
    ...(transfers.length
      ? transfers.map((t) => node("li", node("span", `${t.from} skylder ${t.to}`), node("strong", formatAmount(t.amount))))
      : [emptyRow("Ingen skylder noget.")]),
  );
}

const save = () => localStorage.setItem(KEY, JSON.stringify(state));

function render() {
  renderPeople();
  renderResults();
}

el("person-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = person.value.trim();
  const taken = state.people.some((p) => p.toLowerCase() === name.toLowerCase());
  if (!name || taken) return;
  state.people.push(name);
  person.value = "";
  save();
  render();
});

el("expense-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const ore = parseAmount(amount.value);
  const participants = [...el("participants").querySelectorAll<HTMLInputElement>("input:checked")].map((box) => box.value);

  const error =
    ore === null ? "Skriv et beløb over 0, fx 129,50." : participants.length === 0 ? "Vælg mindst én at dele med." : "";
  el("error").textContent = error;
  if (ore === null || error) return;

  state.expenses.push({ description: description.value.trim() || "Udgift", amount: ore, payer: payer.value, participants });
  description.value = "";
  amount.value = "";
  save();
  // Kun resultaterne tegnes igen, så "Betalt af" og afkrydsningerne bliver stående til næste udgift.
  renderResults();
});

el("reset").addEventListener("click", () => {
  if (!confirm("Slet alle personer og udgifter?")) return;
  state = { people: [], expenses: [] };
  el("error").textContent = "";
  save();
  render();
});

render();
