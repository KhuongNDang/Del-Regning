export interface Expense {
  description: string;
  /** Beløbet i øre, så der aldrig regnes med kommatal. */
  amount: number;
  payer: string;
  participants: string[];
}

export interface Transfer {
  from: string;
  to: string;
  amount: number;
}

export function parseAmount(text: string): number | null {
  const match = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const ore = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return ore > 0 && Number.isSafeInteger(ore) ? ore : null;
}

export function formatAmount(ore: number): string {
  return `${(ore / 100).toFixed(2).replace(".", ",")} kr.`;
}

export function balances(people: string[], expenses: Expense[]): Map<string, number> {
  const balance = new Map(people.map((person) => [person, 0]));
  const add = (person: string, ore: number) => balance.set(person, (balance.get(person) ?? 0) + ore);

  for (const { amount, payer, participants } of expenses) {
    const share = Math.floor(amount / participants.length);
    // Resten fordeles med én øre til hver af de første deltagere, så summen altid passer.
    const rest = amount % participants.length;
    add(payer, amount);
    participants.forEach((person, i) => add(person, -(share + (i < rest ? 1 : 0))));
  }
  return balance;
}

export function settle(balance: Map<string, number>): Transfer[] {
  const open = [...balance].map(([name, ore]) => ({ name, ore }));
  const transfers: Transfer[] = [];

  // Den der skylder mest, betaler til den der har mest til gode, indtil alle står i nul.
  while (true) {
    open.sort((a, b) => a.ore - b.ore);
    const debtor = open[0];
    const creditor = open[open.length - 1];
    if (!debtor || debtor.ore >= 0 || creditor.ore <= 0) return transfers;

    const amount = Math.min(-debtor.ore, creditor.ore);
    transfers.push({ from: debtor.name, to: creditor.name, amount });
    debtor.ore += amount;
    creditor.ore -= amount;
  }
}
