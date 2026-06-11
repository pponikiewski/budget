STATUS: COMPLETED 2026-06-11

# Spec: Uproszczony ekran główny — tylko formularz wydatków

## Assumptions

1. Ekran główny (`add`) pokazuje **wyłącznie** `TransactionForm` — bez `BalanceSummary`, `CategoryBreakdown`, `MonthPicker`
2. Nowy widok `history` ("Moje wydatki") zawiera: `MonthPicker` + `BalanceSummary` + `TransactionList`
3. Sidebar pozostaje; dodajemy 4. pozycję nawigacji: Dodaj wydatek / Moje wydatki / Kategorie / Statystyki
4. Edytowanie transakcji: kliknięcie "Edytuj" w liście przełącza do widoku `add` z załadowanym formularzem
5. Po zapisaniu/anulowaniu edycji użytkownik zostaje na widoku `add`
6. `CategoryBreakdown` zostaje w widoku `categories` (z `MonthPicker`)

## Success criteria

- [x] `pnpm run typecheck` przechodzi bez błędów
- [x] `pnpm run test` przechodzi bez błędów
- [x] Widok domyślny (`add`) wyświetla **tylko** formularz — brak `MonthPicker`, `BalanceSummary`, `CategoryBreakdown`, `TransactionList`
- [x] Sidebar ma 4 pozycje: "Dodaj wydatek", "Moje wydatki", "Kategorie", "Statystyki"
- [x] Widok "Moje wydatki" wyświetla `MonthPicker` + `BalanceSummary` + `TransactionList`
- [x] Kliknięcie "Edytuj" w liście przełącza do widoku `add` z wypełnionym formularzem

## Scope

- `src/App.tsx` — przebudowa routingu widoków, obsługa edit→navigate
- `src/components/Sidebar.tsx` — nowy typ `Page`, nowe pozycje nav

Wszystko poza tą listą pozostaje bez zmian.

## Simplest approach

Zmieniamy typ `Page` w `Sidebar.tsx` z 3 na 4 wartości (dodajemy `"history"`), aktualizujemy `NAV_ITEMS`, a w `App.tsx` rozdzielamy obecny widok `"transactions"` na dwa: `"add"` (sam formularz) i `"history"` (lista z filtrowaniem). Funkcja `handleEdit` dodatkowo wywołuje `setActivePage("add")`. Odrzucono wariant z osobnym komponentem strony — to tylko reorganizacja JSX w `App.tsx`, żadna nowa abstrakcja nie jest potrzebna.
