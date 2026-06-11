import type { Transaction } from "../db/schema";

export interface YearMonth {
  year: number;
  month: number; // 1–12
}

export function filterByMonth(
  transactions: ReadonlyArray<Transaction>,
  { year, month }: YearMonth,
): Transaction[] {
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  return transactions.filter((t) => t.date.startsWith(prefix));
}

export function prevMonth({ year, month }: YearMonth): YearMonth {
  return month === 1 ? { year: year - 1, month: 12 } : { year, month: month - 1 };
}

export function nextMonth({ year, month }: YearMonth): YearMonth {
  return month === 12 ? { year: year + 1, month: 1 } : { year, month: month + 1 };
}

export function currentYearMonth(): YearMonth {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

export function isCurrentOrPast(ym: YearMonth, now: YearMonth): boolean {
  return ym.year < now.year || (ym.year === now.year && ym.month <= now.month);
}
