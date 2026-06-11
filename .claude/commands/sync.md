---
description: Sync docs (notes, plan, architecture) with work done this session
allowed-tools: Read, Edit, Write, Grep, Glob, Bash(git log:*), Bash(git diff:*), Bash(git status:*)
---

Sync project docs with the work done in this session. Run `git log --oneline -10` to see recent commits, then:

1. **docs/notes.md** — append ONE line per commit made this session that isn't logged yet:
   `- YYYY-MM-DD | <commit subject> | <one-sentence what/why>`
2. **docs/plan.md** — if it exists: check off completed `- [ ]` criteria. If all are done, add `STATUS: COMPLETED <date>` at the top
3. **docs/architecture.md** — append an entry ONLY if this session involved an architectural decision (new dependency, schema change, pattern choice, API design). Otherwise do not touch it
4. **CLAUDE.md Stack section** — compare against current `package.json` dependencies. If the Stack section contains `[AUTO` placeholders or has drifted (new DB/ORM/auth library added, one removed), rewrite ONLY that section to match reality. Do not touch other sections
5. **docs/_index.md** — update the `updated:` field in frontmatter to today's date. If a milestone was reached (feature completed, phase done), also add one line to the Status section
6. **README.md** — update ONLY when user-facing reality changed this session: completed feature → one bullet in Features; setup/scripts changed → fix Getting Started / Scripts table; Tech Stack drifted → sync with CLAUDE.md. Surgical edits only — never rewrite the whole file, never touch the description line

Then show me a 3-line summary of what was updated. Only docs/, README.md and the CLAUDE.md Stack section may be modified.
