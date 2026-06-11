import { calculateBalance } from "../lib/balance";
import type { Transaction } from "../db/schema";
import { cn, formatPLN } from "../lib/utils";

interface Props {
  transactions: Transaction[];
}

export function BalanceSummary({ transactions }: Props) {
  const { income, expense, balance } = calculateBalance(transactions);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
          Przychody
        </p>
        <p className="mt-1 text-2xl font-bold text-emerald-700">
          {formatPLN(income)}
        </p>
      </div>
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-rose-700">
          Wydatki
        </p>
        <p className="mt-1 text-2xl font-bold text-rose-700">
          {formatPLN(expense)}
        </p>
      </div>
      <div
        className={cn(
          "rounded-2xl border p-5",
          balance >= 0
            ? "border-slate-200 bg-slate-900 text-white"
            : "border-rose-300 bg-rose-600 text-white",
        )}
      >
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Bilans
        </p>
        <p className="mt-1 text-2xl font-bold">{formatPLN(balance)}</p>
      </div>
    </div>
  );
}
