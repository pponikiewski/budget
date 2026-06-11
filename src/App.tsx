import { useCallback, useEffect, useState } from "react";
import { BalanceSummary } from "./components/BalanceSummary";
import { TransactionForm, type SubmitPayload } from "./components/TransactionForm";
import { TransactionList } from "./components/TransactionList";
import {
  createTransaction,
  listTransactions,
  removeTransaction,
  updateTransaction,
} from "./db/transactions";
import type { Transaction } from "./db/schema";

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [error, setError] = useState<string | null>(null);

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
    <main className="mx-auto min-h-screen max-w-3xl bg-slate-50 px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">budgie</h1>
        <p className="text-sm text-slate-500">Twój domowy budżet</p>
      </header>

      {error && (
        <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="mb-6">
        <BalanceSummary transactions={transactions} />
      </div>

      <div className="mb-6">
        <TransactionForm
          onSubmit={handleSubmit}
          editing={editing}
          onCancelEdit={() => setEditing(null)}
        />
      </div>

      <TransactionList
        transactions={transactions}
        onEdit={setEditing}
        onDelete={handleDelete}
      />
    </main>
  );
}
