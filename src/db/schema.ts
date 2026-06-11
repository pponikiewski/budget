import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const transactions = sqliteTable("transactions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  type: text("type", { enum: ["income", "expense"] }).notNull(),
  /** Kwota w groszach (int), zawsze dodatnia. */
  amount: integer("amount").notNull(),
  category: text("category").notNull(),
  description: text("description"),
  /** Data w formacie ISO YYYY-MM-DD. */
  date: text("date").notNull(),
  /** Znacznik utworzenia (ISO 8601). */
  createdAt: text("created_at").notNull(),
});

export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;
