# Spec: budgie — desktopowa apka budżetu (Tauri, MVP)

> Zapisany przez `/plan`. Kryteria odhaczane w trakcie implementacji.

## 1. Assumptions
- Aplikacja **desktopowa Tauri 2.x**, jeden użytkownik lokalny, bez logowania.
- Frontend **Vite + React 19 + TypeScript (strict)**; `CLAUDE.md` zaktualizowany ze stacku Next.js → Tauri/Vite.
- DB: **SQLite via `tauri-plugin-sql` + Drizzle ORM** (proxy driver); plik bazy w app data dir.
- Jedna waluta **PLN**; UI po polsku.
- Model danych: tabela `transactions` (`id`, `type` `income|expense`, `amount` w groszach int, `category` text, `description` text nullable, `date` ISO, `created_at`).
- Kategorie w MVP jako stała lista; pełne zarządzanie poza zakresem.
- Walidacja **Zod** przed każdym zapisem; kwota > 0.
- Testy: **Vitest** (walidacja, bilans). e2e desktopowy poza MVP.
- `pnpm`; Rust toolchain lokalnie.

## 2. Success criteria (weryfikowalne)
- [x] `pnpm install` przechodzi.
- [x] `pnpm run typecheck` (`tsc --noEmit`) — zielone, zero `any`.
- [x] `pnpm run test` (Vitest) — zielone; 9 testów (walidacja Zod + bilans).
- [x] `pnpm run lint` — zielone (ESLint: No issues found).
- [x] `pnpm run build` (frontend) — zielone.
- [x] Rdzeń Rust kompiluje się (`cargo check` — 279 crates, OK).
- [x] `pnpm run tauri dev` otwiera okno — **wymaga uruchomienia u Ciebie** (sesja graficzna). ✅ 2026-06-11
- [x] Dodanie / edycja / usunięcie wpisu działa w oknie — do potwierdzenia po `tauri dev`. ✅ 2026-06-11
- [x] Bilans aktualizuje się po zmianie — do potwierdzenia po `tauri dev`. ✅ 2026-06-11
- [x] Po restarcie apki dane są obecne (trwałość SQLite) — do potwierdzenia po `tauri dev`. ✅ 2026-06-11

## 3. Scope (pliki)
Konfiguracja/Tauri: `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`,
`src-tauri/{Cargo.toml,tauri.conf.json,build.rs,src/main.rs,src/lib.rs,capabilities/default.json}`.
Frontend: `src/{main.tsx,App.tsx,index.css}`, `tailwind`/`postcss` config,
`src/lib/{utils.ts,validations/transaction.ts,balance.ts}`,
`src/db/{schema.ts,client.ts,transactions.ts}`,
`src/components/{TransactionForm,TransactionList,BalanceSummary,CategorySelect}.tsx`.
Testy: `vitest.config.ts`, `src/lib/validations/transaction.test.ts`, `src/lib/balance.test.ts`.
Docs: `CLAUDE.md`, `README.md`, `docs/plan.md`.

## 4. Simplest approach
Jeden ekran: `BalanceSummary` + `TransactionForm` + `TransactionList`. SQLite w rdzeniu Rust przez
`tauri-plugin-sql` z migracją tworzącą tabelę przy starcie; React rozmawia z bazą przez Drizzle proxy.
Logika I/O w `src/db/`, logika czysta (walidacja, bilans) w osobnych funkcjach — testowalne bez okna.
