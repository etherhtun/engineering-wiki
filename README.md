# engineering-wiki

How we build every app: the rules, the checklists, the setup, the decisions and what we learned.
Private. Changed only through pull requests, like code.

| Folder / file | What is in it |
|---|---|
| [`STANDARD.md`](STANDARD.md) | **The golden standard** — principles, code quality, testing, system design, security, personal data, design, accessibility, performance, observability, dependencies, stack and hosting, process, AI guardrails. The original; every project keeps a copy at its root |
| [`security/`](security) | The security guide: threat model, OWASP Top 10 mapping, access control patterns, headers, rate limits, secrets, files, logging, incidents |
| [`privacy/`](privacy) | The personal data guide: PDPA / GDPR, the life of personal data, data map, retention, requests from people, outside services, breach plan, privacy notice |
| [`checklists/`](checklists) | Every pull request, every release, security review, privacy review |
| [`templates/`](templates) | Threat model, data map, incident report, privacy notice — copied into each project |
| [`compliance/`](compliance) | What applies (PDPA…) and what we do not pursue yet, the data protection officer, the evidence log |
| [`setup/`](setup) | Starting a new project (GitHub or GitLab; Cloudflare or a VM), and the shared lint and type settings (JavaScript and Python) |
| [`decisions/`](decisions) | One short file per big choice, and why |
| [`lessons/`](lessons) | Things that went wrong and the rule each one produced |
| [`sync/`](sync) | The script that copies `STANDARD.md` into each GitHub project as a pull request |

## Projects that follow it

| Project | Kind | Stack |
|---|---|---|
| daybook | Personal daily portal (web app) | JavaScript on Cloudflare Workers, D1, R2, KV, Access |
| kairos-optix | Options signal portal (web app) | JavaScript on Cloudflare Pages + Functions, D1, KV |
| kairos-journal | Trading journal (web app) | JavaScript on Cloudflare Pages + Functions, D1, R2, KV |
| kairos-feeder | Market data service | Python on a VM (systemd) |

## Changing the standard

1. Open a pull request here that changes `STANDARD.md` and raises its **Version** line.
2. Say in the pull request why — a lesson, a decision, or a rule that did not work.
3. After merging, run [`sync/sync-standard.mjs`](sync/sync-standard.mjs) from an up-to-date `main`: it opens a
   pull request in each GitHub project with the new copy. A GitLab project gets the copy in a merge request by
   hand. Each project merges it like any other change.

A change to `setup/lint.mjs` runs its tests first: `node --test setup/lint.test.mjs`.

A project may differ from the standard only where its own guide says so, with the reason.
