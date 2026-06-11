import type { Transaction } from "../db/schema";

export interface Balance {
  /** Suma przychodów w groszach. */
  income: number;
  /** Suma wydatków w groszach. */
  expense: number;
  /** Bilans = income − expense (grosze). */
  balance: number;
}

/** Liczy bilans z listy transakcji. Czysta funkcja — bez zależności od Tauri. */
export function calculateBalance(
  transactions: ReadonlyArray<Pick<Transaction, "type" | "amount">>,
): Balance {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, balance: income - expense };
}
