# Project: budgie

## Stack
- **Shell:** Tauri 2 (desktop) — rdzeń Rust w `src-tauri/`, frontend ładowany z `dist/`
- **Frontend:** Vite + React 19, TypeScript strict — zero `any`
- **Styling:** Tailwind CSS v4 (plugin `@tailwindcss/vite`, use `cn()` from `src/lib/utils`)
- **Validation:** Zod — schemas in `src/lib/validations/`, infer types from them
- **Database:** SQLite via `tauri-plugin-sql` (rdzeń Rust) + Drizzle ORM (proxy) — plik DB w app data dir; migracje w `src-tauri/src/lib.rs`
- **Testing:** Vitest (unit, files next to source). e2e desktop poza zakresem MVP

## Commands
```bash
pnpm run dev           # Vite (sam frontend w przeglądarce)
pnpm run tauri dev     # pełna apka desktopowa (okno + SQLite)
pnpm run build         # tsc && vite build
pnpm run tauri build   # bundle instalatora
pnpm run lint          # ESLint
pnpm run test          # Vitest
pnpm run typecheck     # tsc --noEmit
```

## Rules
- Validate ALL inputs with Zod before any DB write
- Brak serwera/Server Components — to statyczny frontend w Tauri; cała logika po stronie klienta
- I/O bazy trzymaj w `src/db/`; logikę czystą (walidacja, obliczenia) w osobnych funkcjach, by była testowalna bez okna
- Kwoty przechowuj jako grosze (int); formatuj do PLN przez `formatPLN()`

## Workflow (complements Karpathy guidelines — do not repeat their rituals)
- Karpathy principles (assumptions, surgical scope, simplicity) are active globally — apply them, don't restate them
- **Verification loop (Goal-Driven Execution):** a task is DONE only when `pnpm run typecheck` and `pnpm run test` pass AND each acceptance criterion is checked off. Loop autonomously until green — don't report partial success
- **Fast path:** trivial change (typo, one-liner, single-file tweak) → skip planning rigor entirely, just do it and run typecheck
- End of session or after meaningful work: I run `/sync` to update docs/. Remind me if the session did significant work and I haven't synced

## Tools (installed MCP/plugins — use them)
- **Serena:** prefer symbol-level reading over reading whole files; use find/references tools when exploring code
- **Context7:** when unsure about a Tauri / Drizzle / library API — fetch current docs instead of guessing from memory
- Never read entire folders; read exact files or symbols
