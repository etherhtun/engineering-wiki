# Starting a new project

Pick the platform from `STANDARD.md` section 13: Cloudflare for a small web app, Python on a VM for a data
service, Django on a VM for a server app. A project that needs something else writes a decision first
(`decisions/`).

## 1. Repository
1. Create the repository **private**, with `main` as the default branch.
2. Keep pushes off `main`:
   - **GitLab** (any plan): Settings → Repository → Protected branches → `main`: *Allowed to merge*
     Maintainers, *Allowed to push and merge* No one, force push off. If the project has CI, also Settings →
     Merge requests → *Pipelines must succeed*.
   - **GitHub**: a free private repository cannot protect `main`, so the rule is kept by habit. On a paid plan
     or a public repository: Settings → Branches → require a pull request, no direct or force pushes.
3. `.gitignore` lists at least: `.env`, `.dev.vars`, `node_modules/`, `.wrangler/`, and the AI-tool files
   `CLAUDE.md`, `AGENTS.md`, `.claude/`, `.agents/` (STANDARD 14.8).
4. **Do not copy `STANDARD.md` in.** The local, git-ignored notes for AI tools point to this wiki (a local
   clone) and hold only what is special to the project, starting with *"Follow STANDARD.md; where this differs,
   this wins for this project."*
5. The README is for people: what the app is, how to run and test it, where its version lives (STANDARD 14.4).
   Docs for people (deploy notes, runbooks, data map, threat model) go in `docs/`.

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
Pin every dependency to an exact version, including the tools: `ruff`, `mypy`, `flake8`,
`flake8-cognitive-complexity`, `pip-audit`, and `pytest` unless the framework brings its own runner. The test
run is the checks, then the project's tests (`pytest`, or `python manage.py test` for Django):

```bash
ruff check . && ruff format --check . && flake8 && mypy . && pytest
```

**Baseline for an existing codebase.** Run `ruff check --add-noqa .` once: it puts a `# noqa` comment on each
problem already there, so only new ones fail. For the cognitive limit, list today's over-limit files under
`per-file-ignores` in `.flake8`. Remove an entry when its code is fixed; never add one for new code.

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

## 6. Platform: server app (Django on a VM)
1. Django and PostgreSQL (Redis only if jobs need it) in Docker Compose on a VM; the database on a named volume.
   Settings refuse to start on SQLite in production.
2. Sign-in: Django's own, against the company directory (LDAP / AD or the company's SSO); local accounts only for
   a few admins (STANDARD 6.1).
3. Secrets in an environment file readable by root only, never in the image or the repository.
4. The test run: `manage.py check --deploy`, `manage.py makemigrations --check --dry-run`, then
   `manage.py test` against PostgreSQL — on the machine, and in GitLab CI or GitHub Actions where a runner exists.
5. Deploy on the VM from a clean checkout of `main` (`git fetch`, `git reset --hard origin/main`), then
   `docker compose up -d --build`. Nothing is edited on the VM by hand.
6. Nightly `pg_dump`, kept 30 days; a restore into a fresh database twice a year (STANDARD section 5).
