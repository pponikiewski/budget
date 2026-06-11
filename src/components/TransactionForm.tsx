import { useEffect, useState, type FormEvent } from "react";
import type { Transaction } from "../db/schema";
import { transactionFormSchema } from "../lib/validations/transaction";
import { cn } from "../lib/utils";
import { CategorySelect } from "./CategorySelect";

export interface SubmitPayload {
  type: "income" | "expense";
  /** Kwota w groszach. */
  amount: number;
  category: string;
  description: string | null;
  date: string;
}

interface Props {
  onSubmit: (payload: SubmitPayload) => Promise<void> | void;
  editing: Transaction | null;
  onCancelEdit: () => void;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function TransactionForm({ onSubmit, editing, onCancelEdit }: Props) {
  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(todayISO());
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editing) {
      setType(editing.type);
      setAmount((editing.amount / 100).toFixed(2));
      setCategory(editing.category);
      setDescription(editing.description ?? "");
      setDate(editing.date);
      setErrors({});
    }
  }, [editing]);

  function reset() {
    setType("expense");
    setAmount("");
    setCategory("");
    setDescription("");
    setDate(todayISO());
    setErrors({});
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = transactionFormSchema.safeParse({
      type,
      amount,
      category,
      description: description.trim() || undefined,
      date,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    await onSubmit({
      type: parsed.data.type,
      amount: Math.round(parsed.data.amount * 100),
      category: parsed.data.category,
      description: parsed.data.description?.trim()
        ? parsed.data.description.trim()
        : null,
      date: parsed.data.date,
    });

    if (!editing) reset();
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="mb-4 text-base font-semibold text-slate-800">
        {editing ? "Edytuj wpis" : "Nowy wpis"}
      </h2>

      <div className="mb-3 inline-flex rounded-lg bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setType("expense")}
          className={cn(
            "rounded-md px-4 py-1.5 text-sm font-medium transition",
            type === "expense"
              ? "bg-white text-rose-600 shadow"
              : "text-slate-500",
          )}
        >
          Wydatek
        </button>
        <button
          type="button"
          onClick={() => setType("income")}
          className={cn(
            "rounded-md px-4 py-1.5 text-sm font-medium transition",
            type === "income"
              ? "bg-white text-emerald-600 shadow"
              : "text-slate-500",
          )}
        >
          Przychód
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-600">Kwota (PLN)</span>
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className={inputClass}
          />
          {errors.amount && (
            <span className="text-xs text-rose-600">{errors.amount}</span>
          )}
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-600">Kategoria</span>
          <CategorySelect
            value={category}
            onChange={setCategory}
            className="w-full"
          />
          {errors.category && (
            <span className="text-xs text-rose-600">{errors.category}</span>
          )}
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-600">Data</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
          {errors.date && (
            <span className="text-xs text-rose-600">{errors.date}</span>
          )}
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-600">
            Opis (opcjonalnie)
          </span>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="np. zakupy spożywcze"
            className={inputClass}
          />
          {errors.description && (
            <span className="text-xs text-rose-600">{errors.description}</span>
          )}
        </label>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          {editing ? "Zapisz zmiany" : "Dodaj wpis"}
        </button>
        {editing && (
          <button
            type="button"
            onClick={() => {
              reset();
              onCancelEdit();
            }}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Anuluj
          </button>
        )}
      </div>
    </form>
  );
}
