# budgie

> Desktopowa aplikacja do domowego budżetu — wpisywanie przychodów i wydatków, kategorie i bilans. Dane trzymane lokalnie w SQLite.

## Features

- Dodawanie, edycja i usuwanie wpisów (przychód / wydatek, kwota, kategoria, data, opis)
- Bilans na żywo: suma przychodów, wydatków i saldo
- Lokalne, trwałe dane (SQLite) — działa offline, bez konta
- Filtrowanie po miesiącu z nawigacją (MonthPicker)
- Zestawienie wydatków według kategorii (CategoryBreakdown)
- Zwijany sidebar z nawigacją: Dodaj wydatek (formularz), Moje wydatki (historia), Kategorie, Statystyki

## Tech Stack

- Tauri 2 (desktop, rdzeń Rust)
- Vite + React 19, TypeScript (strict)
- SQLite via `tauri-plugin-sql` + Drizzle ORM
- Tailwind CSS v4, Zod
- Vitest

## Wymagania

- Node + pnpm
- Rust toolchain (wymagany przez Tauri) — https://rustup.rs

## Uruchomienie

```bash
pnpm install
pnpm run tauri dev     # otwiera okno aplikacji
```

## Scripts

| Komenda | Opis |
|---|---|
| `pnpm run tauri dev` | aplikacja desktopowa (okno + SQLite) |
| `pnpm run dev` | sam frontend w przeglądarce (bez bazy) |
| `pnpm run tauri build` | zbudowanie instalatora |
| `pnpm run test` | testy (Vitest) |
| `pnpm run typecheck` | kontrola typów |
| `pnpm run lint` | ESLint |
