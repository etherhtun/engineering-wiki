# Data map — <project>

Kept at the project root as `DATA-MAP.md`. Updated in the same pull request as any new table, field, cache,
log or outside service. Last reviewed: <date>.

## Stores
| Store (table / bucket / cache) | Personal data in it | Class | Purpose | Who can see it | Copied to | Retention | Deleted how |
|---|---|---|---|---|---|---|---|
| `users` | email, display name | Personal | Sign-in, showing who did what | The person; members of things they share (name, email) | Backups | Until account deleted | Account deletion |
| `<table>` | | | | | | | |

## On devices
| Key | What | Cleared |
|---|---|---|
| `<localStorage key>` | <drafts, preferences> | Sign-out |

## Outside services
| Service | Receives | Why | Stored where | Keeps / trains? |
|---|---|---|---|---|
| <hosting provider, e.g. Cloudflare (Workers, D1, R2)> | Everything (as our processor) | Hosting | <region> | No training |
| <push service> | Device address, encrypted message | Notifications | Provider | — |

## Logs
| Log | Contains | Kept |
|---|---|---|
| Server errors | Route, internal id, error code | Platform default |

## Requests and deletion
- Export covers: <list of stores>
- Account deletion removes: <list>; keeps: <anything kept and why>
