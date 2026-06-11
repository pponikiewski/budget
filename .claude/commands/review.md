---
description: Senior-level review of current changes
allowed-tools: Read, Grep, Glob, Bash(git diff:*), Bash(git status:*), Bash(pnpm run test:*), Bash(pnpm run typecheck:*)
---

Review current changes (`git diff`) like a senior engineer:

1. **Correctness** — matches the spec / intent?
2. **TypeScript** — no `any`, Zod validation present where inputs enter the system
3. **Security** — no exposed secrets, auth checked, inputs validated
4. **Performance** — unnecessary re-renders, N+1 queries
5. **Tests** — critical paths covered? run them.

Output: ✅ PASS or 🔴 ISSUES — each issue with file:line + suggested fix.
Do not fix anything yourself in this mode.
