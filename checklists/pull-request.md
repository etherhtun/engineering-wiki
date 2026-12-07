# Pull request checklist

Copy into the pull request description and tick each line.

**Scope**
- [ ] One idea in this pull request; the title says what and why
- [ ] On a branch, in a pull / merge request — not pushed to `main`

**Code**
- [ ] Inside the limits of STANDARD section 2: cyclomatic 15, cognitive 20, nesting 4, 4 parameters,
      120 characters a line, 800 lines a file (aim lower: 10 / 15 / 3, files ≤ 400)
- [ ] Each changed function can be said in one sentence; names say what things are
- [ ] Nothing copied that could be called; no dead or commented-out code; comments say why
- [ ] No unused variables, no leftover `console.log` / `print`
- [ ] Reuses the project's existing helpers and patterns; no new dependency (or the reason is written here)

**Correctness and security**
- [ ] Every input checked on the server
- [ ] Every query scoped to the signed-in person; anything shared goes through its one gate
- [ ] Missing data is shown as missing — never as 0, a default or "clear"
- [ ] Anything one person types that another sees is escaped
- [ ] No secrets anywhere in the diff
- [ ] No personal data in logs, URLs, tests or calls to outside services
- [ ] New personal data: only what the feature needs, with a stated retention, included in export and delete
- [ ] Calls to other services have timeouts; failures show "unavailable" with the last good value's age
- [ ] Database change is additive, rehearsed on a local copy, with an undo note

**AI-assisted work**
- [ ] Reviewed line by line by the person merging it
- [ ] Claims of "tested" backed by what was run and seen
- [ ] No secrets or real personal data were put into a prompt
- [ ] No tool attribution, emoji or AI-tool files (`CLAUDE.md`, `AGENTS.md`, `.claude/`, `.agents/`) in commits,
      the request or the code

**Screens**
- [ ] Real `<button>` / `<a>` for everything clickable; works with the keyboard; focus is visible
- [ ] Contrast ≥ 4.5:1 text, ≥ 3:1 icons; touch targets ≥ 44 px
- [ ] Uses tokens and the 4 px spacing scale
- [ ] Checked at 360, 390 and 1440 px, light and dark

**Tests**
- [ ] A test that fails if this change is undone
- [ ] A browser test for anything clicked, dragged or typed
- [ ] Tests passed before merge (`npm test` / `pytest`), on your machine or in CI
