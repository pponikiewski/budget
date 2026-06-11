import type { Transaction } from "../db/schema";
import { cn, formatPLN } from "../lib/utils";

interface Props {
  transactions: Transaction[];
  onEdit: (t: Transaction) => void;
  onDelete: (id: number) => void;
}

export function TransactionList({ transactions, onEdit, onDelete }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        Brak wpisów. Dodaj pierwszy przychód lub wydatek.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {transactions.map((t) => (
        <li
          key={t.id}
          className="flex items-center gap-4 px-5 py-3 hover:bg-slate-50"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-800">
              {t.category}
              {t.description ? (
                <span className="font-normal text-slate-500">
                  {" "}
                  · {t.description}
                </span>
              ) : null}
            </p>
            <p className="text-xs text-slate-400">{t.date}</p>
          </div>

          <span
            className={cn(
              "shrink-0 text-sm font-semibold tabular-nums",
              t.type === "income" ? "text-emerald-600" : "text-rose-600",
            )}
          >
            {t.type === "income" ? "+" : "−"}
            {formatPLN(t.amount)}
          </span>

          <div className="flex shrink-0 gap-1">
            <button
              type="button"
              onClick={() => onEdit(t)}
              className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            >
              Edytuj
            </button>
            <button
              type="button"
              onClick={() => onDelete(t.id)}
              className="rounded-md px-2 py-1 text-xs font-medium text-rose-500 hover:bg-rose-50"
            >
              Usuń
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
