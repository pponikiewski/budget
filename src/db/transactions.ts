import { desc, eq } from "drizzle-orm";
import { db } from "./client";
import { transactions, type NewTransaction, type Transaction } from "./schema";

/** Zwraca transakcje posortowane malejąco po dacie. */
export function listTransactions(): Promise<Transaction[]> {
  return db
    .select()
    .from(transactions)
    .orderBy(desc(transactions.date), desc(transactions.id));
}

export async function createTransaction(data: NewTransaction): Promise<void> {
  await db.insert(transactions).values(data);
}

export async function updateTransaction(
  id: number,
  data: Partial<NewTransaction>,
): Promise<void> {
  await db.update(transactions).set(data).where(eq(transactions.id, id));
}

export async function removeTransaction(id: number): Promise<void> {
  await db.delete(transactions).where(eq(transactions.id, id));
}
