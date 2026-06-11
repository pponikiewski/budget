import { describe, expect, it } from "vitest";
import { filterByMonth, prevMonth, nextMonth, isCurrentOrPast } from "./filters";
import type { Transaction } from "../db/schema";

const make = (date: string): Transaction => ({
  id: 1,
  type: "expense",
  amount: 100,
  category: "Jedzenie",
  description: null,
  date,
  createdAt: "2026-01-01T00:00:00.000Z",
});

describe("filterByMonth", () => {
  it("zwraca transakcje z danego miesiąca", () => {
    const txs = [make("2026-06-01"), make("2026-06-30"), make("2026-05-31")];
    expect(filterByMonth(txs, { year: 2026, month: 6 })).toHaveLength(2);
  });

  it("zwraca pustą tablicę gdy brak transakcji", () => {
    expect(filterByMonth([make("2026-05-01")], { year: 2026, month: 6 })).toHaveLength(0);
  });

  it("poprawnie padduje jednocyfrowy miesiąc", () => {
    expect(filterByMonth([make("2026-01-15")], { year: 2026, month: 1 })).toHaveLength(1);
  });
});

describe("prevMonth / nextMonth", () => {
  it("cofa przez granicę roku", () => {
    expect(prevMonth({ year: 2026, month: 1 })).toEqual({ year: 2025, month: 12 });
  });

  it("przesuwa przez granicę roku", () => {
    expect(nextMonth({ year: 2025, month: 12 })).toEqual({ year: 2026, month: 1 });
  });

  it("normalny przypadek", () => {
    expect(prevMonth({ year: 2026, month: 6 })).toEqual({ year: 2026, month: 5 });
    expect(nextMonth({ year: 2026, month: 6 })).toEqual({ year: 2026, month: 7 });
  });
});

describe("isCurrentOrPast", () => {
  const now = { year: 2026, month: 6 };
  it("bieżący miesiąc → true", () => expect(isCurrentOrPast(now, now)).toBe(true));
  it("poprzedni → true", () => expect(isCurrentOrPast({ year: 2026, month: 5 }, now)).toBe(true));
  it("przyszły → false", () => expect(isCurrentOrPast({ year: 2026, month: 7 }, now)).toBe(false));
});
