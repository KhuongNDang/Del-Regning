import { test } from "node:test";
import assert from "node:assert/strict";
import { balances, formatAmount, parseAmount, settle, type Expense } from "../src/split.js";

const people = ["Anna", "Bo", "Carl"];
const paid = (payer: string, amount: number, participants = people): Expense => ({
  description: "test",
  amount,
  payer,
  participants,
});

test("beløb læses med komma eller punktum", () => {
  assert.equal(parseAmount("12,50"), 1250);
  assert.equal(parseAmount(" 12.5 "), 1250);
  assert.equal(parseAmount("300"), 30000);
  assert.equal(parseAmount("0,29"), 29);
});

test("ugyldige beløb afvises", () => {
  for (const text of ["", "abc", "0", "-5", "1,234", "1.000,50"]) {
    assert.equal(parseAmount(text), null, text);
  }
});

test("beløb vises med to decimaler", () => {
  assert.equal(formatAmount(1250), "12,50 kr.");
  assert.equal(formatAmount(-5), "-0,05 kr.");
});

test("udgiften deles ligeligt", () => {
  const result = balances(people, [paid("Anna", 30000)]);
  assert.deepEqual([...result.values()], [20000, -10000, -10000]);
});

test("kun deltagerne betaler", () => {
  const result = balances(people, [paid("Anna", 10000, ["Bo"])]);
  assert.deepEqual([...result.values()], [10000, -10000, 0]);
});

test("der forsvinder ingen øre, når beløbet ikke går op", () => {
  const result = balances(people, [paid("Anna", 10000)]);
  assert.deepEqual([...result.values()], [6666, -3333, -3333]);
});

test("afregningen bringer alle i nul", () => {
  const result = balances(people, [paid("Anna", 45000), paid("Bo", 15000)]);
  assert.deepEqual(settle(result), [{ from: "Carl", to: "Anna", amount: 20000 }, { from: "Bo", to: "Anna", amount: 5000 }]);
});

test("ingen overførsler, når alt går lige op", () => {
  assert.deepEqual(settle(balances(people, [])), []);
});
