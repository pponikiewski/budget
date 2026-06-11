---
description: Sync docs (notes, plan, architecture, README) with work done this session, then commit them
allowed-tools: Read, Edit, Write, Grep, Glob, Bash(git log:*), Bash(git diff:*), Bash(git status:*), Bash(git add:*), Bash(git commit:*)
---

Sync project docs with the work done in this session. Run `git log --oneline -10` to see recent commits, then:

1. **docs/notes.md** — append ONE line per commit made this session that isn't logged yet:
   `- YYYY-MM-DD | <commit subject> | <one-sentence what/why>`
2. **docs/plan.md** — if it exists: check off completed `- [ ]` criteria. If all are done, add `STATUS: COMPLETED <date>` at the top
3. **docs/architecture.md** — append an entry ONLY if this session involved an architectural decision (new dependency, schema change, pattern choice, API design). Otherwise do not touch it
4. **CLAUDE.md Stack section** — compare against the project manifest (package.json / pyproject.toml / Cargo.toml / go.mod / *.csproj / pom.xml). If the Stack section contains `[UZUPEŁNIJ` placeholders or has drifted (library added/removed), rewrite ONLY that section to match reality. Same for placeholder commands in the Commands section
5. **docs/_index.md** — update the `updated:` field in frontmatter to today's date. If a milestone was reached (feature completed, phase done), also add one line to the Status section
6. **README.md** — update ONLY when user-facing reality changed this session: completed feature → one bullet in Features; setup/scripts changed → fix Getting Started / Commands table; Tech Stack drifted → sync with CLAUDE.md. Surgical edits only — never rewrite the whole file, never touch the description line
7. **.gitignore** — run `git status --porcelain` and scan untracked files: build artifacts, caches, installer outputs, IDE junk → append matching patterns (one per line, skip if pattern already present). Anything secret-like (.env variants, *.key, *.pem, credentials, DB dumps): add the pattern AND — if such a file is already TRACKED — do NOT touch git history yourself; warn me explicitly and suggest `git rm --cached <file>`
8. **Commit the sync** — stage ONLY the files you modified in steps 1-7 (explicit paths: `git add docs/... README.md .gitignore CLAUDE.md` — never `git add -A` or `git add .`) and commit with message: `docs: sync YYYY-MM-DD (<3-5 word summary>)`. If nothing was modified, skip the commit entirely. NEVER push.

Then show me a 3-line summary of what was updated + the commit hash. Only docs/, README.md, .gitignore and the CLAUDE.md Stack/Commands sections may be modified.
