# budgie — Session Notes
<!-- One line per commit, appended via /sync: date | commit subject | what/why -->
- 2026-06-10 | chore: scaffold Tauri + React + TypeScript project | initialized project structure with Tauri 2, Vite, React 19, TypeScript strict
- 2026-06-10 | feat(tauri): add Rust backend shell, app config and icons | Rust core with tauri.conf.json, capabilities, icon assets
- 2026-06-10 | feat: add core budget logic and Zod validation | transaction validation schemas, balance calculation logic and Vitest tests
- 2026-06-10 | feat(db): add Drizzle schema and SQLite client | Drizzle ORM proxy over tauri-plugin-sql, transactions CRUD
- 2026-06-10 | feat(ui): add React UI components and app entry point | TransactionForm, TransactionList, BalanceSummary, CategorySelect components
- 2026-06-10 | docs: add project README, CLAUDE.md and working docs | project documentation aligned to Tauri architecture
- 2026-06-10 | chore: add Claude Code project config | .claude/settings.json and .gitignore for Claude artifacts
- 2026-06-11 | feat: add month picker and category breakdown components; enhance app with filtering and summary features | MonthPicker navigation, CategoryBreakdown aggregation, month-based filtering in main app
- 2026-06-11 | feat: add collapsible sidebar with view navigation | zwijany sidebar z animacją, tooltipami i nawigacją między widokami przez lucide-react
