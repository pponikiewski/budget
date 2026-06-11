import { useCallback, useEffect, useMemo, useState } from "react";
import { BalanceSummary } from "./components/BalanceSummary";
import { CategoryBreakdown } from "./components/CategoryBreakdown";
import { MonthPicker } from "./components/MonthPicker";
import { Sidebar, type Page } from "./components/Sidebar";
import { TransactionForm, type SubmitPayload } from "./components/TransactionForm";
import { TransactionList } from "./components/TransactionList";
import {
  createTransaction,
  listTransactions,
  removeTransaction,
  updateTransaction,
} from "./db/transactions";
import type { Transaction } from "./db/schema";
import { currentYearMonth, filterByMonth, type YearMonth } from "./lib/filters";

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<YearMonth>(currentYearMonth);
  const [activePage, setActivePage] = useState<Page>("add");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const now = useMemo(() => currentYearMonth(), []);
  const filtered = useMemo(
    () => filterByMonth(transactions, selectedMonth),
    [transactions, selectedMonth],
  );

  const refresh = useCallback(async () => {
    try {
      setTransactions(await listTransactions());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Błąd odczytu danych");
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function handleSubmit(payload: SubmitPayload) {
    try {
      if (editing) {
        await updateTransaction(editing.id, payload);
        setEditing(null);
      } else {
        await createTransaction({
          ...payload,
          createdAt: new Date().toISOString(),
        });
      }
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Błąd zapisu");
    }
  }

  function handleEdit(transaction: Transaction) {
    setEditing(transaction);
    setActivePage("add");
  }

  async function handleDelete(id: number) {
    try {
      if (editing?.id === id) setEditing(null);
      await removeTransaction(id);
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Błąd usuwania");
    }
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar
        activePage={activePage}
        collapsed={sidebarCollapsed}
        onNavigate={setActivePage}
        onToggle={() => setSidebarCollapsed((c) => !c)}
      />

      <main className="flex-1 overflow-y-auto py-8">
        {error && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700">
            {error}
          </div>
        )}

        {activePage === "add" && (
          <div className="mx-auto max-w-lg px-4">
            <TransactionForm
              onSubmit={handleSubmit}
              editing={editing}
              onCancelEdit={() => setEditing(null)}
            />
          </div>
        )}

        {activePage === "history" && (
          <>
            <div className="mb-4 px-4">
              <MonthPicker value={selectedMonth} onChange={setSelectedMonth} max={now} />
            </div>
            <div className="mb-4 px-4">
              <BalanceSummary transactions={filtered} />
            </div>
            <div className="px-4">
              <TransactionList
                transactions={filtered}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          </>
        )}

        {activePage === "categories" && (
          <>
            <div className="mb-4 px-4">
              <MonthPicker value={selectedMonth} onChange={setSelectedMonth} max={now} />
            </div>
            <div className="px-4">
              <CategoryBreakdown transactions={filtered} />
            </div>
          </>
        )}

        {activePage === "stats" && (
          <div className="flex h-64 items-center justify-center rounded-xl border border-slate-200 bg-white">
            <p className="text-slate-400">Wkrótce...</p>
          </div>
        )}
      </main>
    </div>
  );
}
