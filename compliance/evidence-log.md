# Evidence log

One line each time a control is carried out. Newest at the top. Link the proof (pull request, report, file)
where there is one. Never paste personal data or secrets here.

| Date | Project | Control | What was done / result | Proof |
|---|---|---|---|---|
| `<YYYY-MM-DD>` | `<project>` | `<control>` | `<what, and the outcome>` | `<link>` |

## Controls and how often

| Control | How often | STANDARD |
|---|---|---|
| Restore a backup into a fresh database and check it | Twice a year | 5 |
| Review who can reach production (hosting, Git host, VM) and remove anyone who should not | Twice a year | 6, 14 |
| Rotate secrets due in the register | As listed; at once if leaked | 6.19–6.20 |
| Security review of a sharing feature, public path, outside service or file handling | Each time | 6.9 |
| Privacy review of a feature with personal data | Each time | 7 |
| Data map checked against the database | Twice a year | 7.1 |
| Dependency updates reviewed and merged | Monthly | 12 |
| Secret scan (`gitleaks git`) and dependency audit (`npm audit` / `pip-audit`) | Each release | 12 |
| Header scan of each live site | Yearly | 6.15 |
| Threat model reviewed | Yearly, and with any new shared feature | 6 |
| Privacy notice checked against the data map | Yearly, and when either changes | 7 |
| Request from a person (see / export / correct / delete) answered | Each time, within 30 days | 7.9 |
| Incident or breach (with the incident report) | Each time | 7.11, 11 |
