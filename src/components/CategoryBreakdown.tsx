import { categoryBreakdown } from "../lib/categoryBreakdown";
import { formatPLN } from "../lib/utils";
import type { Transaction } from "../db/schema";

interface Props {
  transactions: Transaction[];
}

export function CategoryBreakdown({ transactions }: Props) {
  const rows = categoryBreakdown(transactions);

  if (rows.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="mb-4 text-xs font-medium uppercase tracking-wide text-slate-500">
        Wydatki wg kategorii
      </h2>
      <ul className="space-y-3">
        {rows.map((row) => (
          <li key={row.category}>
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-sm font-medium text-slate-700">{row.category}</span>
              <span className="text-sm font-semibold tabular-nums text-rose-600">
                {formatPLN(row.amount)}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-rose-400"
                style={{ width: `${row.pct}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
