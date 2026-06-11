import Database from "@tauri-apps/plugin-sql";
import { drizzle } from "drizzle-orm/sqlite-proxy";
import * as schema from "./schema";

let sqlitePromise: Promise<Database> | null = null;

/** Leniwie ładuje połączenie SQLite obsługiwane przez rdzeń Tauri. */
function getSqlite(): Promise<Database> {
  sqlitePromise ??= Database.load("sqlite:budgie.db");
  return sqlitePromise;
}

/**
 * Drizzle przez proxy do tauri-plugin-sql.
 * Plugin zwraca wiersze jako obiekty; Drizzle oczekuje tablic wartości,
 * dlatego mapujemy je przez Object.values w kolejności kolumn z SELECT-a.
 */
export const db = drizzle(
  async (sql, params, method) => {
    const sqlite = await getSqlite();

    if (method === "run") {
      await sqlite.execute(sql, params);
      return { rows: [] };
    }

    const rows = await sqlite.select<Record<string, unknown>[]>(sql, params);
    const values = rows.map((row) => Object.values(row));

    return { rows: method === "get" ? (values[0] ?? []) : values };
  },
  { schema },
);
