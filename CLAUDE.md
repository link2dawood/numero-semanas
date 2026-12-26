# CLAUDE.md - NumeroSemanas Project

## Mandatory rule: check pending tasks across all three websites

Before defining or carrying out any task, check whether the same work is pending in the other two websites and their relevant files. This rule applies to every task.

| Website | Required language | Project path |
| --- | --- | --- |
| Weeknr.date | Dutch only (`nl`) | `/home/link2dawood/projects/weeknr-date` |
| NumeroSemanas | Spanish only (`es`) | `/home/link2dawood/projects/numero-semanas` |
| Viikkonro / Viikko Nro | Finnish only (`fi`) | `/home/link2dawood/projects/Viikkonro` |

Windows paths:

```text
Weeknr.date:   \\wsl.localhost\Ubuntu-24.04\home\link2dawood\projects\weeknr-date
NumeroSemanas: \\wsl.localhost\Ubuntu-24.04\home\link2dawood\projects\numero-semanas
Viikkonro:     \\wsl.localhost\Ubuntu-24.04\home\link2dawood\projects\Viikkonro
```

1. **Check all three projects first.** Read each project's instructions and inspect the actual equivalent implementation, tests, documentation, and task records. Identify the target project and language explicitly. A missing task-log entry alone does not prove the work is pending.
2. **Complete the task wherever it is pending.** If the work is applicable and pending in two projects, do both. If it is applicable and pending in all three, do all three in the same task. This is the user's standing authorization; do not ask again just because the task spans these repositories. An explicit instruction limiting a particular task to one project takes precedence. This does not override a project's own rules on phases, commits, pushes or merges.
3. **Update all relevant files.** Finish the implementation and associated documentation, tests, and generated-source changes needed in each affected project. Preserve existing completed work and unrelated local changes. Use each project's architecture, calendar data, holidays, branding, URLs, and release workflow.
4. **Keep languages separate.** Weeknr.date uses Dutch only, NumeroSemanas uses Spanish only, and Viikkonro uses Finnish only. Use the target language for task definitions and website text, metadata, structured data, generated documents, and AI-facing content. Localize equivalent features rather than copying another site's language or country-specific data.
5. **Record every task in both files.** Append matching task records to `README.md` and `config.env` in every changed project. Include task ID, date, target project, language, scope, status, validation, and outcome. Update the records as work progresses and preserve previous history. Keep this rule synchronized across all three projects.
6. **Report all three websites.** For each site, report its language, starting status, final status, checked/changed file paths, validation results, and remaining work or blockers. Starting statuses are `pending`, `completed`, `not_applicable`, `blocked`, or `not_checked`. Explain inapplicable or inaccessible projects; never claim unchecked or unfinished work is complete. Validate each changed project with appropriate checks and finish accessible work when another project is blocked.

Read [`AGENTS.md`](AGENTS.md) for the synchronized shared instructions, [`README.md`](README.md) and [`config.env`](config.env) for website URLs and task records. The cross-project report is `/home/link2dawood/projects/Viikkonro/docs/CROSS_PROJECT_TASK_REPORT.md`.

## Project Overview
Spanish ISO 8601 week number reference website (numerosemanas.es). Built with Next.js 15, React 19, and Tailwind CSS 4.

## Tech Stack
- **Framework:** Next.js 15.5.x (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **PDF Generation:** @react-pdf/renderer
- **Node Version:** 22.x

## Project Structure
```
src/
├── app/           # Next.js App Router pages and API routes
│   ├── api/pdf/   # PDF generation endpoints
│   └── ...        # Page routes
├── components/    # React components
├── lib/           # Utility functions, week calculations
└── middleware.ts  # URL redirects and normalization
```

## Key Files
- `src/lib/week-calendar.ts` - ISO week calculations
- `src/lib/weeks.ts` - Date formatting (Spanish)
- `src/app/api/pdf/semanas-2027/route.ts` - PDF generation for 2027 weeks

## Development Commands
```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
npm run lint     # ESLint check
npm run test     # Run Vitest tests
```

## Important Notes
- Directory has trailing space: `/home/dawood/Desktop/NumeroSemanas /`
- Dev build: `.next/` | Production build: `.next-production/`
- All dates displayed in Spanish locale
- ISO 8601 standard: Week 1 contains the first Thursday of the year

---

## Git & GitHub Rules (CRITICAL)

### NEVER do these without explicit user permission:
- `git push` - Never push to remote
- `git commit` - Never commit changes
- `git branch -D` - Never delete branches
- `git reset --hard` - Never reset commits
- `git rebase` - Never rebase
- `git merge` - Never merge branches
- `git stash drop` - Never drop stashes
- `git clean -f` - Never force clean
- `gh pr merge` - Never merge PRs
- `gh repo delete` - Never delete repos
- Any destructive git operation

### Only allowed when user explicitly asks:
- Creating commits (user must say "commit")
- Pushing to remote (user must say "push")
- Creating PRs (user must say "create PR")
- Creating branches (user must say "create branch")

### Always allowed (read-only):
- `git status`
- `git log`
- `git diff`
- `git branch` (list only)
- `gh pr list`
- `gh issue list`

---

## File Safety Rules

### NEVER delete:
- Any file in the repository without explicit permission
- `.git/` directory or any git history
- `node_modules/` (use npm commands instead)
- Environment files (`.env`, `.env.local`)
- Build outputs unless rebuilding

### Before modifying files:
- Read the file first if not already in context
- Prefer `Edit` over `Write` for existing files
- Keep backups of critical config files in memory

---

## Code Style
- Use TypeScript strict mode
- Spanish text for user-facing content
- English for code comments and variable names
- ISO 8601 date format internally
- Display dates in Spanish format (e.g., "4 de enero de 2027")

## Memory Management

### Memory Location
`~/.claude/projects/-home-dawood-Desktop-NumeroSemanas-/memory/MEMORY.md`

### What to Remember
- User preferences and workflow habits
- Project-specific decisions made during conversations
- Bug fixes and their solutions (for future reference)
- API endpoints and their purposes
- Deployment configurations and hosting details

### When to Update Memory
- After learning new user preferences
- After significant project changes (new features, refactors)
- After resolving complex bugs (save the solution)
- When user says "remember this" or similar

### Memory Format
```markdown
## Category Name
- Key fact or preference
- Another related item
```

### Do NOT Store in Memory
- Temporary debugging info
- One-time requests
- Sensitive data (API keys, passwords)
- Information already in CLAUDE.md

---

## PDF Design Standards
- Colors: forest (#354628), olive (#667A4A), sage (#A9B58E), cream (#F7F4E9)
- Font: Helvetica (PDF) / System fonts (web)
- Layout: A4 landscape for printable lists
- Always include numerosemanas.es branding and ISO 8601 reference
