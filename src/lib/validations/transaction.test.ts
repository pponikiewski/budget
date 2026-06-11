import { describe, expect, it } from "vitest";
import { transactionFormSchema } from "./transaction";

const valid = {
  type: "expense" as const,
  amount: "12.50",
  category: "Jedzenie",
  description: "Obiad",
  date: "2026-06-10",
};

describe("transactionFormSchema", () => {
  it("akceptuje poprawne dane i koercuje kwotę do liczby", () => {
    const result = transactionFormSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.amount).toBe(12.5);
    }
  });

  it("odrzuca kwotę równą zero", () => {
    const result = transactionFormSchema.safeParse({ ...valid, amount: "0" });
    expect(result.success).toBe(false);
  });

  it("odrzuca kwotę ujemną", () => {
    const result = transactionFormSchema.safeParse({ ...valid, amount: "-5" });
    expect(result.success).toBe(false);
  });

  it("odrzuca nieznany typ", () => {
    const result = transactionFormSchema.safeParse({ ...valid, type: "loan" });
    expect(result.success).toBe(false);
  });

  it("odrzuca nieznaną kategorię", () => {
    const result = transactionFormSchema.safeParse({
      ...valid,
      category: "Cokolwiek",
    });
    expect(result.success).toBe(false);
  });

  it("odrzuca nieprawidłowy format daty", () => {
    const result = transactionFormSchema.safeParse({
      ...valid,
      date: "10-06-2026",
    });
    expect(result.success).toBe(false);
  });
});
