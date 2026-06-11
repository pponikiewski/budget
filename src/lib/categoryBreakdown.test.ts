import { describe, expect, it } from "vitest";
import { categoryBreakdown } from "./categoryBreakdown";
import type { Transaction } from "../db/schema";

const tx = (type: "income" | "expense", category: string, amount: number): Transaction => ({
  id: 1,
  type,
  amount,
  category,
  description: null,
  date: "2026-06-01",
  createdAt: "2026-06-01T00:00:00.000Z",
});

describe("categoryBreakdown", () => {
  it("zwraca pustą tablicę gdy brak wydatków", () => {
    expect(categoryBreakdown([tx("income", "Wypłata", 500_00)])).toEqual([]);
  });

  it("ignoruje przychody", () => {
    const rows = categoryBreakdown([
      tx("expense", "Jedzenie", 200_00),
      tx("income", "Wypłata", 500_00),
    ]);
    expect(rows).toHaveLength(1);
    expect(rows[0].category).toBe("Jedzenie");
  });

  it("największa kategoria ma pct=100", () => {
    const rows = categoryBreakdown([
      tx("expense", "Jedzenie", 400_00),
      tx("expense", "Transport", 200_00),
    ]);
    const jedzenie = rows.find((r) => r.category === "Jedzenie")!;
    const transport = rows.find((r) => r.category === "Transport")!;
    expect(jedzenie.pct).toBe(100);
    expect(transport.pct).toBe(50);
  });

  it("sortuje malejąco po kwocie", () => {
    const rows = categoryBreakdown([
      tx("expense", "Transport", 100_00),
      tx("expense", "Jedzenie", 300_00),
    ]);
    expect(rows[0].category).toBe("Jedzenie");
  });

  it("agreguje wiele transakcji tej samej kategorii", () => {
    const rows = categoryBreakdown([
      tx("expense", "Jedzenie", 100_00),
      tx("expense", "Jedzenie", 200_00),
    ]);
    expect(rows[0].amount).toBe(300_00);
  });
});
