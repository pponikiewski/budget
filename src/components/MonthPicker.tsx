import type { YearMonth } from "../lib/filters";
import { prevMonth, nextMonth, isCurrentOrPast } from "../lib/filters";

const MONTHS = [
  "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
  "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień",
];

interface Props {
  value: YearMonth;
  onChange: (ym: YearMonth) => void;
  max: YearMonth;
}

export function MonthPicker({ value, onChange, max }: Props) {
  const canGoNext = isCurrentOrPast(nextMonth(value), max);

  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-3">
      <button
        type="button"
        onClick={() => onChange(prevMonth(value))}
        className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        aria-label="Poprzedni miesiąc"
      >
        ‹
      </button>

      <span className="text-sm font-semibold text-slate-800">
        {MONTHS[value.month - 1]} {value.year}
      </span>

      <button
        type="button"
        onClick={() => canGoNext && onChange(nextMonth(value))}
        disabled={!canGoNext}
        className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Następny miesiąc"
      >
        ›
      </button>
    </div>
  );
}
