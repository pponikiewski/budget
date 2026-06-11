STATUS: COMPLETED 2026-06-11

# Spec: Sidebar nawigacyjny (zwijany)

## Assumptions
- Sidebar zwijany: collapsed (~56px, ikony), expanded (~220px, ikony + labelki)
- Ikony: lucide-react
- Stan `collapsed` trzymany w App.tsx state
- Widoki: Transakcje, Kategorie, Statystyki (placeholder)
- Routing: `activePage` state w App.tsx, bez React Router

## Success criteria
- [x] `pnpm run typecheck` przechodzi
- [x] `pnpm run test` przechodzi bez regresji
- [x] Sidebar expanded (domyślnie): ikona + label, szerokość ~144px
- [x] Sidebar collapsed: tylko ikony, szerokość ~56px, bez labelek
- [x] Przycisk toggle chowa/odkrywa sidebar
- [x] Aktywny widok ma wyraźny visual state w sidebarze (w obu trybach)
- [x] Przełączanie widoków działa w obu stanach sidebara
- [x] Widok "Transakcje" = pełna funkcjonalność jak teraz
- [x] Widok "Kategorie" = CategoryBreakdown
- [x] Widok "Statystyki" = placeholder "Wkrótce..."
- [x] Brak regresu CRUD transakcji

## Scope
- `src/App.tsx` — modyfikacja
- `src/components/Sidebar.tsx` — nowy plik
