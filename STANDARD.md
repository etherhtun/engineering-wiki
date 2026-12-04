# Our Golden Standard — every app, new or existing

Version 1 · December 2026 · applies to Daybook, Kairos Optix, Kairos Journal, Kairos Feeder and every new project.

This file is the rule book. The original lives in `engineering-wiki`; each project keeps a copy of it at its root.
Each project's own guide (the notes file at its root) keeps only what is special to that project and says at
the top: **"Follow STANDARD.md; where this guide differs, this guide wins for this project."**
Rules marked **MUST** block a merge. Rules marked **SHOULD** need a written reason to break.

---

## 1. Principles

1. **Correct before clever.** A wrong number on screen is worse than no number.
2. **Never show an absence as a reading.** Missing data says "no data" — never `0`, `50`, "clear" or a
   neutral-looking default. (The most common bug across our projects.)
3. **Boring, proven technology.** No new framework or dependency without a written reason.
4. **Small, reviewable changes.** One idea per pull request.
5. **What runs live is what is on `main`.** Nothing is deployed from a laptop.
6. **Verify by using it.** A change is done when it was clicked, not when it was written.
7. **Code is read far more than written.** Optimise for the person changing it in year three.

## 2. Default stack

| Kind of project | Default | Why |
|---|---|---|
| Web app / API | Plain JavaScript (ES modules) on **Cloudflare Workers**, no build step | One language front and back, nothing to compile, free tier, global |
| Database | **Cloudflare D1** (SQLite) | Lives next to the Worker; backups to R2 |
| Files | **Cloudflare R2** | Cheap, no egress fees |
| Cache only | **Cloudflare KV** | Eventually consistent — never the source of truth |
| Sign-in | **Cloudflare Access** (proven identity provider) | Never build our own login |
| Data jobs, broker / market feeds | **Python 3.11+** with type hints, as a service on a VM | The libraries live in Python |
| Types (JavaScript) | JSDoc comments checked by `tsc --checkJs` | Type safety without a build step |

Changing the default for a project needs a short written decision (`decisions/` in this wiki).
**Not used by default:** React/Next.js, a CSS framework, TypeScript build steps, PostgreSQL/Redis, Django.

## 3. Code complexity — MUST

| Measure | Limit | Tool |
|---|---|---|
| Cyclomatic complexity per function | ≤ 10 (warn), > 15 fails | ESLint `complexity` · Python `ruff` C901 |
| Cognitive complexity per function | ≤ 15, > 20 fails | `eslint-plugin-sonarjs` · Python `flake8-cognitive-complexity` |
| Nesting depth | ≤ 4 | ESLint `max-depth` |
| Function length | ≤ 60 lines (SHOULD) | ESLint `max-lines-per-function` |
| File length | ≤ 400 lines (SHOULD); > 800 must be split | ESLint `max-lines` |
| Parameters | ≤ 4, else one options object | ESLint `max-params` |
| Line length | ≤ 120 characters | ESLint / Prettier · `ruff` |

- Limits apply to **new and changed code**; old code is brought under them when it is next touched.
- An API handler is a **router**: it picks one small function per action (`listTasks`, `addTask`…). It
  never holds the actions itself.
- Prefer early returns over nesting. Put tricky logic in **pure functions** (no screen, no database) so it
  can be tested directly.
- A long flat lookup (`switch` or a table of 30 names) may exceed cyclomatic limits if cognitive stays low.

## 4. Coding rules

**MUST**
- Every value from outside (request, form, file, feed) is checked on the **server**. The browser's check is
  only for convenience.
- Database: **parameterised queries only**. Never build SQL from strings.
- Errors are handled and told to the person in words ("Offline", "Sign in again") — never swallowed.
- No `console.log` left in committed code (errors and server logs are fine).
- No secrets in code, git history or client files. Secrets live in Cloudflare / the VM's environment.
- Every file ends with a newline; formatting is the formatter's (Prettier / `ruff format`).

**SHOULD**
- One job per function and per file. Names say what a thing *is* (`openTasksFor`, not `getData2`).
- No magic numbers: a limit gets a named constant with a comment saying why (`MAX_TOPICS = 800`).
- One definition of each rule (a total, a permission, a date) — called everywhere, never copied.

## 5. Security — MUST

1. **Every query is scoped to the signed-in person** (`WHERE user_id = ?` from the verified identity —
   never from the request body or a header anyone can send).
2. **Sharing goes through ONE gate per shared thing**, which turns the person into a role first. Every
   query after it uses the owner's id from the gate.
3. Identity comes only from the **signed token** (Access JWT, verified), never from a plain header.
4. **Authorisation on every route**, including file downloads and export links.
5. **HTTPS + headers:** CSP (no outside scripts or fonts unless listed), HSTS, `X-Content-Type-Options`,
   `Referrer-Policy`.
6. **Rate limiting** on sign-in, invites, uploads and anything that sends email or notifications.
7. **Publish by allowlist.** Only listed files are served; a new doc or config at the repo root stays
   private by default. Preview deployments are behind the same sign-in as production.
8. Access bypasses (public paths) are listed in the project guide, as narrow as possible, and re-checked
   when touched.
9. Anything one person types that another person sees is **escaped** when drawn.
10. Sharing features get an **independent review** before they go live.

## 6. Design

**Look**
- Mobile first; check every screen at **360, 390 and 1440 px**, light and dark.
- **Design tokens** for colour, spacing, radius and type — no raw values in components.
- Spacing on a **4 px scale** (4, 8, 12, 16, 24, 32…).
- **Corner radii:** a small set (e.g. 6, 10, 14, 18, pill) — never a new value per component.
- One accent colour (+ at most one second accent) and neutrals. No default purple-blue gradients.
- System fonts for words (San Francisco on Apple, Segoe on Windows); a mono face only for figures.
- Motion 150–300 ms, CSS transitions, and none when the device asks for reduced motion.

**Reading**
- Body text **≥ 16 px**; secondary text ≥ 13 px; nothing smaller.
- Long reading text (notes, articles) **≤ 75 characters per line** (`max-width: 68ch`).
- Line height 1.5–1.7 for paragraphs.
- Dates for people in words ("Wed, 21 Oct"), never ISO.

## 7. Accessibility — WCAG 2.2 AA, MUST

- Text contrast ≥ **4.5:1**, icons and outlines ≥ **3:1** — on every surface, both themes (a test checks it).
- Touch targets ≥ **44 × 44 px**.
- **Every clickable thing is a `<button>` or `<a>`** — never a clickable `<span>` or `<div>`. No button inside
  a link.
- Full keyboard use with a visible focus ring; Escape closes sheets.
- Images have alt text; decorative icons `aria-hidden`; ARIA only when HTML has no element for it.
- One `<h1>` per screen, headings in order.
- Before a big release: one pass with VoiceOver (Mac / iPhone).

## 8. Performance

- Core Web Vitals at the 75th percentile: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1** — measured (Cloudflare
  Web Analytics), not assumed.
- Load only what the first screen needs; heavy tools (PDF reader, whiteboard) load when opened.
- Images: sized to how they are shown, WebP where possible, `width`/`height` set.
- Server: stay inside the Worker's CPU limits; no loops over unbounded data; lists are paged.

## 9. Data you can trust

- Absence is shown as absence (see Principle 2). A missing input to a score makes the score "partial",
  with what is missing named.
- A proxy is labelled as a proxy (`~`, "est"), never shown under the real thing's name.
- Every stored figure that matters has its **source** stored beside it (who or what wrote it).
- Count a table's writers before trusting a rule that protects it.
- Backups run nightly, are kept 30 days, and a restore has been tried at least once.

## 10. Testing — MUST

- `npm test` / `pytest` runs on every pull request and **before every deploy**; a failure stops the deploy.
- Every change comes with a test that **fails if the change is undone**.
- **Interactions are tested in a real browser** (Playwright): anything clicked, dragged or typed has at
  least one browser test. Unit tests alone never prove a button works.
- Bugs get a test first, then the fix.
- Tests use the real code (handlers against a local database), not copies of it.

## 11. Process — MUST

1. Work on a **branch**, open a **pull request**, let the checks pass, then merge.
2. **`main` is protected:** no direct pushes; the test check is required.
3. A merge to `main` deploys (Cloudflare Workers Builds / Pages). Never deploy from a laptop.
4. A release that changes what the app shows **bumps the app version** so every device reloads into it
   (Daybook: `sw.js` cache name and `update.js` `VERSION`, together).
5. Commit messages start with `feat:`, `fix:` or `refactor:` and say why.
6. After a deploy, the change is **checked on the live site**.
7. Before a change to a database in production: rehearse it on a local copy; keep the undo file beside it.

## 12. Rules for every contributor

Whoever writes code in any of our projects — a person or a tool — MUST:

1. Read `STANDARD.md` and the project guide first.
2. Reuse the project's existing patterns, components and helpers; add no dependency without asking.
3. Keep every new or changed function inside the complexity limits (section 3).
4. Validate on the server and scope every query to the signed-in person.
5. Use real buttons and links, tokens, and the 4 px scale.
6. Test the change in a browser when anything is clicked, and say what was clicked.
7. Report honestly: what was checked, what was not, and anything that failed.
8. Never put secrets in code, messages or commits; never push to `main` directly.

## 13. Checklist — every change

- [ ] On a branch, in a pull request
- [ ] Complexity: no new function over cyclomatic 10 / cognitive 15
- [ ] Server-side validation + queries scoped to the signed-in person
- [ ] Anything shared goes through its one gate
- [ ] Real buttons/links, keyboard works, contrast holds, 44 px targets
- [ ] Tokens and the 4 px scale; checked at 360 / 390 / 1440, light and dark
- [ ] A test that fails if the change is undone; a browser test if anything is clicked
- [ ] Version bumped if what the app shows changed
- [ ] Checked on the live site after deploy

## 14. How it is enforced

| Rule | Checked by |
|---|---|
| Complexity, nesting, length, unused variables, `console.log` | ESLint (+ sonarjs) / `ruff`, inside `npm test` / `pytest` |
| Formatting | Prettier / `ruff format` |
| Types | `tsc --checkJs` (JavaScript) / `mypy` (Python) |
| Behaviour | Unit tests + Playwright browser tests in CI |
| Contrast, tokens | The project's design tests |
| Merge rules | GitHub branch protection on `main` |
| Security review | An independent review before sharing features go live |

Existing projects adopt the tools in **report-only** mode first (old code is listed, not blocked), then
block on new and changed code, then pay down the worst files one at a time.
