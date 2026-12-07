# engineering-wiki

How we build every app: the rules, the checklists, the setup, the decisions and what we learned.
Private. Changed only through pull requests, like code.

| Folder / file | What is in it |
|---|---|
| [`STANDARD.md`](STANDARD.md) | **The golden standard** — principles, code quality, testing, system design, security, personal data, design, accessibility, performance, observability, dependencies, stack and hosting, process, AI guardrails. The only copy: projects reference it, never copy it in |
| [`security/`](security) | The security guide: threat model, OWASP Top 10 mapping, access control patterns, headers, rate limits, secrets, files, logging, incidents |
| [`privacy/`](privacy) | The personal data guide: PDPA / GDPR, the life of personal data, data map, retention, requests from people, outside services, breach plan, privacy notice |
| [`checklists/`](checklists) | Every pull request, every release, security review, privacy review |
| [`templates/`](templates) | Threat model, data map, incident report, privacy notice — copied into each project's `docs/` |
| [`compliance/`](compliance) | What applies (PDPA…) and what we do not pursue yet, the data protection officer, the evidence log |
| [`setup/`](setup) | Starting a new project (GitHub or GitLab; Cloudflare or a VM), and the shared lint and type settings (JavaScript and Python) |
| [`decisions/`](decisions) | One short file per big choice, and why |
| [`lessons/`](lessons) | Things that went wrong and the rule each one produced |

## Projects that follow it

| Project | Kind | Stack |
|---|---|---|
| daybook | Personal daily portal (web app) | JavaScript on Cloudflare Workers, D1, R2, KV, Access |
| kairos-optix | Options signal portal (web app) | JavaScript on Cloudflare Pages + Functions, D1, KV |
| kairos-journal | Trading journal (web app) | JavaScript on Cloudflare Pages + Functions, D1, R2, KV |
| kairos-feeder | Market data service | Python on a VM (systemd) |
| ninjas-ops | Network management portal (work, on GitLab) | Django, PostgreSQL, Docker Compose on a VM |

## Changing the standard

1. Open a pull request here that changes `STANDARD.md` and raises its **Version** line.
2. Say in the pull request why — a lesson, a decision, or a rule that did not work.
3. Nothing is copied into the projects: each project's local notes for AI tools point to this wiki, so a merge
   here is the change.

A change to `setup/lint.mjs` runs its tests first: `node --test setup/lint.test.mjs`.

A project may differ from the standard only where its own guide says so, with the reason.
