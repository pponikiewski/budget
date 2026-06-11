import { describe, expect, it } from "vitest";
import { calculateBalance } from "./balance";

describe("calculateBalance", () => {
  it("zwraca zera dla pustej listy", () => {
    expect(calculateBalance([])).toEqual({
      income: 0,
      expense: 0,
      balance: 0,
    });
  });

  it("sumuje przychody i wydatki oraz liczy bilans", () => {
    const result = calculateBalance([
      { type: "income", amount: 500000 },
      { type: "expense", amount: 12050 },
      { type: "expense", amount: 8000 },
      { type: "income", amount: 2000 },
    ]);
    expect(result.income).toBe(502000);
    expect(result.expense).toBe(20050);
    expect(result.balance).toBe(481950);
  });

  it("bilans może być ujemny", () => {
    const result = calculateBalance([
      { type: "income", amount: 1000 },
      { type: "expense", amount: 3000 },
    ]);
    expect(result.balance).toBe(-2000);
  });
});
