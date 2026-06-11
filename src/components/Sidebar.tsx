import { BarChart2, ChevronLeft, List, TrendingUp } from "lucide-react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/utils";

export type Page = "transactions" | "categories" | "stats";

interface NavItem {
  id: Page;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: "transactions", label: "Transakcje", icon: <List size={20} /> },
  { id: "categories", label: "Kategorie", icon: <BarChart2 size={20} /> },
  { id: "stats", label: "Statystyki", icon: <TrendingUp size={20} /> },
];

interface NavButtonProps {
  item: NavItem;
  active: boolean;
  collapsed: boolean;
  onNavigate: (page: Page) => void;
}

function NavButton({ item, active, collapsed, onNavigate }: NavButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [tooltipY, setTooltipY] = useState<number | null>(null);

  return (
    <>
      <button
        ref={ref}
        onClick={() => onNavigate(item.id)}
        onMouseEnter={() => {
          if (collapsed && ref.current) {
            const rect = ref.current.getBoundingClientRect();
            setTooltipY(rect.top + rect.height / 2);
          }
        }}
        onMouseLeave={() => setTooltipY(null)}
        className={cn(
          "mx-2 flex items-center rounded-md py-2 text-sm font-medium transition-colors duration-150",
          active
            ? "bg-slate-100 text-slate-900"
            : "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
        )}
      >
        <span className="flex w-10 flex-shrink-0 justify-center">{item.icon}</span>
        <span
          className="overflow-hidden whitespace-nowrap"
          style={{
            maxWidth: collapsed ? "0px" : "160px",
            opacity: collapsed ? 0 : 1,
            transition: "max-width 300ms ease-in-out, opacity 300ms ease-in-out",
          }}
        >
          {item.label}
        </span>
      </button>

      {collapsed &&
        tooltipY !== null &&
        createPortal(
          <div
            className="pointer-events-none fixed z-50 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-white"
            style={{ top: tooltipY, left: 64, transform: "translateY(-50%)" }}
          >
            {item.label}
          </div>,
          document.body,
        )}
    </>
  );
}

interface SidebarProps {
  activePage: Page;
  collapsed: boolean;
  onNavigate: (page: Page) => void;
  onToggle: () => void;
}

export function Sidebar({ activePage, collapsed, onNavigate, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-screen flex-shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white",
        collapsed ? "w-14" : "w-36",
      )}
      style={{ transition: "width 300ms ease-in-out" }}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center border-b border-slate-100 px-2 py-4 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
        aria-label={collapsed ? "Rozwiń sidebar" : "Zwiń sidebar"}
      >
        <span
          className="min-w-0 overflow-hidden whitespace-nowrap text-base font-bold text-slate-800"
          style={{
            maxWidth: collapsed ? "0px" : "80px",
            marginLeft: collapsed ? "0px" : "0.5rem",
            opacity: collapsed ? 0 : 1,
            transition: "max-width 300ms ease-in-out, margin-left 300ms ease-in-out, opacity 300ms ease-in-out",
          }}
        >
          budgie
        </span>
        <span className="flex-1" />
        <span className="flex w-10 flex-shrink-0 justify-center">
          <ChevronLeft
            size={20}
            style={{
              transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 300ms ease-in-out",
            }}
          />
        </span>
      </button>

      <nav className="flex flex-col gap-1 py-2">
        {NAV_ITEMS.map((item) => (
          <NavButton
            key={item.id}
            item={item}
            active={activePage === item.id}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
    </aside>
  );
}
