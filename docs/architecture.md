# budgie — Architecture

## Structure
```
app/            # App Router (routes + Server Actions in app/actions/)
components/     # Shared UI
db/schema.ts    # Drizzle schema — source of truth
lib/validations/# Zod schemas
e2e/            # Playwright
```

## Decisions
<!-- Append: date — decision — why -->
- 2026-06-11 — Page type: `"add" | "history" | "categories" | "stats"` zamiast `"transactions" | ...` — rozdzielenie widoku formularza od listy historii
- 2026-06-11 — Sidebar expanded width: `useLayoutEffect` mierzy `scrollWidth` przy montowaniu i zapisuje jako px — jedyna metoda by `width` CSS transition działało między `fit-content` a `56px`

## Open questions
<!-- Track unresolved technical decisions -->
