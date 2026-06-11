import { z } from "zod";
import { CATEGORIES } from "../categories";

/**
 * Walidacja danych z formularza. `amount` jest podawana w PLN (np. "12.50")
 * i koercowana do liczby; do bazy zapisujemy ją osobno jako grosze (int).
 */
export const transactionFormSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z.coerce
    .number({ invalid_type_error: "Podaj kwotę" })
    .positive("Kwota musi być większa od 0"),
  category: z.enum(CATEGORIES, {
    errorMap: () => ({ message: "Wybierz kategorię" }),
  }),
  description: z.string().max(200, "Maksymalnie 200 znaków").optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Nieprawidłowa data"),
});

export type TransactionFormValues = z.infer<typeof transactionFormSchema>;
