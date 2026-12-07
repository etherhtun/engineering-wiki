# Starting a new project

Pick the platform from `STANDARD.md` section 13: Cloudflare for a small web app, Python on a VM for a data
service. A project that needs something else writes a decision first (`decisions/`).

## 1. Repository
1. Create the repository **private**, with `main` as the default branch.
2. Keep pushes off `main`:
   - **GitLab** (any plan): Settings → Repository → Protected branches → `main`: *Allowed to merge*
     Maintainers, *Allowed to push and merge* No one, force push off. If the project has CI, also Settings →
     Merge requests → *Pipelines must succeed*.
   - **GitHub**: a free private repository cannot protect `main`, so the rule is kept by habit. On a paid plan
     or a public repository: Settings → Branches → require a pull request, no direct or force pushes.
3. Copy into the root: `STANDARD.md` (from this wiki), `.gitignore` (at least `node_modules/`, `.dev.vars`,
   `.env`, `.wrangler/`), and a short project guide that starts with the line
   *"Follow STANDARD.md; where this guide differs, this guide wins for this project."* The guide says where the
   app's version lives (STANDARD 14.4).

## 2. JavaScript tooling
1. `npm init -y`, then pin the tools as dev dependencies with a committed `package-lock.json`:
   `eslint`, `eslint-plugin-sonarjs`, `prettier`, `typescript` (for `tsc --checkJs` only), `@playwright/test`
   (and `wrangler` on Cloudflare).
2. Copy from `setup/`: `eslint.config.mjs` and `jsconfig.json` to the project root, `lint.mjs` to
   `scripts/lint.mjs`.
3. `package.json` scripts:
   ```json
   "lint": "node scripts/lint.mjs",
   "lint:baseline": "node scripts/lint.mjs --update",
   "types": "tsc -p jsconfig.json",
   "format": "prettier --check .",
   "test": "node scripts/lint.mjs && npm run types && npm run format && node --test tests/*.test.js",
   "test:browser": "playwright test"
   ```
   `npm test` runs before every merge; `npm run test:browser` before every deploy (STANDARD section 3).
4. Pin Node with `.node-version`.
5. **Lint baseline.** A new project starts with an empty baseline: every problem fails. An existing project runs
   `npm run lint:baseline` once to record what is there today (`lint-baseline.json`, committed); from then on only
   NEW problems fail — a new one, one more of a kind in a file, or a function grown more complex than it was. After
   old ones are fixed, run it again so the baseline shrinks. Never run it to hide a new problem.
6. CI only when it pays (STANDARD section 3): a GitHub workflow or a `.gitlab-ci.yml` that runs `npm ci` then
   `npm test`.

## 3. Python tooling
Python 3.11+ with type hints. Copy `setup/ruff.toml` to the project root and `setup/flake8.cfg` to `.flake8`.
Pin every dependency to an exact version, including the tools: `ruff`, `mypy`, `pytest`, `flake8`,
`flake8-cognitive-complexity`, `pip-audit`. The test run is:

```bash
ruff check . && ruff format --check . && flake8 && mypy . && pytest
```

## 4. Platform: Cloudflare (the default for a small web app)
1. One Worker with static assets. **Publish by allowlist** (`.assetsignore` starting with `/*`, then only
   the files the site serves let back in) — never the whole repository.
2. D1 for data (migrations folder, `CREATE TABLE IF NOT EXISTS`, `user_id` on every table, indexes),
   R2 for files, KV for cache only.
3. Cloudflare Access in front of everything; the Worker verifies the Access token itself.
   Preview deployments get the same Access policy as production.
4. Deploys come only from `main` (Workers Builds), and the build runs `npm test` first.
5. Nightly backup of the database to R2, kept 30 days; a restore is tried twice a year (STANDARD section 5).

## 5. Platform: Python service on a VM
1. Runs as a systemd service under its own user; secrets in a root-only environment file, never in the
   repository.
2. Deploy from a clean checkout of `main` on the VM — `git fetch`, `git checkout --detach origin/main`, run the
   tests, restart the service. Nothing is edited on the VM by hand.
3. Logs go to the journal; the service records when it last ran and alerts when it stops (STANDARD section 11).
