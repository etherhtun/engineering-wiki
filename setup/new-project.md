# Starting a new project

The default stack (see `STANDARD.md` section 2): plain JavaScript on Cloudflare Workers, D1, R2, KV and
Cloudflare Access — no build step. A project that needs something else writes a decision first
(`decisions/`).

## 1. Repository
1. Create the repository **private**, with `main` as the default branch.
2. **Protect `main`** (Settings → Branches → Add rule): require a pull request, require the `test` check,
   no direct pushes, no force pushes.
3. Copy into the root: `STANDARD.md` (from this wiki), `.gitignore` (at least `node_modules/`, `.dev.vars`,
   `.wrangler/`), and a short project guide that starts with the line
   *"Follow STANDARD.md; where this guide differs, this guide wins for this project."*

## 2. Tooling
1. `npm init -y`, then pin the tools as dev dependencies with a committed `package-lock.json`:
   `wrangler`, `eslint`, `eslint-plugin-sonarjs`, `typescript` (for `tsc --checkJs` only), `@playwright/test`.
2. Copy `setup/eslint.config.mjs` to the project root and `setup/lint.mjs` to `scripts/lint.mjs`.
3. `package.json` scripts:
   ```json
   "lint": "node scripts/lint.mjs",
   "lint:baseline": "node scripts/lint.mjs --update",
   "types": "tsc --noEmit --allowJs --checkJs",
   "test": "node scripts/lint.mjs && npm run types && node --test tests/*.test.js"
   ```
4. Pin Node with `.node-version`.
6. **Lint baseline.** A new project starts with an empty baseline: every problem fails. An existing project runs
   `npm run lint:baseline` once to record what is there today (`lint-baseline.json`, committed); from then on only
   NEW problems fail — a new one, one more of a kind in a file, or a function grown more complex than it was. After
   old ones are fixed, run it again so the baseline shrinks. Never run it to hide a new problem.
5. `.github/workflows/test.yml` runs `npm ci` then `npm test` on every pull request.

## 3. Cloudflare
1. One Worker with static assets. **Publish by allowlist** (`.assetsignore` starting with `/*`, then only
   the files the site serves let back in) — never the whole repository.
2. D1 for data (migrations folder, `CREATE TABLE IF NOT EXISTS`, `user_id` on every table, indexes),
   R2 for files, KV for cache only.
3. Cloudflare Access in front of everything; the Worker verifies the Access token itself.
   Preview deployments get the same Access policy as production.
4. Deploys come only from `main` (Workers Builds), and the build runs `npm test` first.
5. Nightly backup of the database to R2, kept 30 days; try a restore once.

## 4. Python services
Python 3.11+, type hints, `ruff` (copy `setup/ruff.toml`), `ruff format`, `mypy`, `pytest`, and
`flake8-cognitive-complexity` for the cognitive limit. Pin every dependency to an exact version.
