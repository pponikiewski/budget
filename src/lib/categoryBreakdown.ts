import type { Transaction } from "../db/schema";

export interface CategoryRow {
  category: string;
  amount: number; // grosze
  pct: number;    // 0–100, względem największej kategorii
}

export function categoryBreakdown(transactions: ReadonlyArray<Transaction>): CategoryRow[] {
  const totals = new Map<string, number>();

  for (const t of transactions) {
    if (t.type !== "expense") continue;
    totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
  }

  if (totals.size === 0) return [];

  const max = Math.max(...totals.values());
  return Array.from(totals.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      pct: Math.round((amount / max) * 100),
    }))
    .sort((a, b) => b.amount - a.amount);
}
