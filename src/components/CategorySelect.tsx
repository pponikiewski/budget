import { CATEGORIES } from "../lib/categories";
import { cn } from "../lib/utils";

interface Props {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function CategorySelect({ id, value, onChange, className }: Props) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200",
        className,
      )}
    >
      <option value="" disabled>
        Wybierz kategorię
      </option>
      {CATEGORIES.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
