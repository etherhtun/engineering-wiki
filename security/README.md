# Security guide

How we keep our apps safe, in detail. `STANDARD.md` section 6 holds the rules; this guide explains them,
gives the exact settings, and maps them to the **OWASP Top 10 (2025)** so nothing common is missed.

Contents: [Threat model](#1-threat-model) · [OWASP Top 10](#2-owasp-top-10-how-each-is-closed) ·
[Access control patterns](#3-access-control-patterns) · [Headers](#4-baseline-headers) ·
[Rate limits](#5-rate-limits) · [Secrets](#6-secrets) · [Uploads and files](#7-uploads-and-files) ·
[Logging](#8-security-logging) · [Reviews](#9-reviews-and-testing) · [When something goes wrong](#10-incidents)

---

## 1. Threat model

Every project writes a one-page threat model (`templates/threat-model.md`) and updates it when it adds a
shared feature, a public path or an outside connection.

**Who we defend against**

| Who | What they can do | Main defence |
|---|---|---|
| A stranger on the internet | Reach any public URL, send any request | The identity provider in front of everything (Cloudflare Access by default); tiny public allowlist |
| A signed-in person | Send any request with their own valid sign-in, change ids, replay | Server-side gates on every query; ids never trusted |
| A member of something shared | Everything the role allows, and try for more | One gate per shared kind; role checked on every write; review |
| Someone with a stolen app token | Call the API as the token's person | Token alone is not identity (the provider's signed token still required); rate limits |
| A compromised dependency or tool | Run code at build or in the browser | Few pinned dependencies; CSP with no outside scripts; review |
| Content we read (notes, feeds, web pages) | Carry hidden instructions or scripts | Escaping; model output treated as untrusted (STANDARD section 16) |

**What we protect most:** money and financial data, health, private notes, sign-in tokens and keys, and the
ability to act as someone (send, share, delete).

## 2. OWASP Top 10: how each is closed

| OWASP 2025 | Our rule | How it is checked |
|---|---|---|
| **A01 Broken access control** (SSRF is now part of it) | Deny by default; `user_id` on every query; one gate per shared kind; ids looked up through the gate; 404 for "not yours"; the server fetches only a fixed list of hosts, never a URL a person typed | Tests per gate: someone else's id gives 404; a viewer's write gives 403; review of every sharing change; a constant list of allowed hosts in code |
| **A02 Security misconfiguration** | Baseline headers; publish by allowlist; previews behind sign-in; no debug or dev identity in production | Header test; a test that dev-only identities refuse non-local requests |
| **A03 Software supply chain failures** | Few, pinned dependencies; lock files committed; updates reviewed, never automatic; vendored code with its version and licence; no outside scripts at run time | `npm audit` / `pip-audit` before each release; review of each update; CSP |
| **A04 Cryptographic failures** | HTTPS + HSTS; provider encryption at rest; keys people hold stored hashed (SHA-256); signing keys as platform secrets; Web Crypto only, no hand-made crypto | Header test; review |
| **A05 Injection** | Parameterised queries; no SQL/shell/path from input; escape on output; model output untrusted | Lint rule against string-built SQL where possible; tests with `'`, `<script>`, `../` |
| **A06 Insecure design** | Threat model per project; design note per big feature; limits on everything (sizes, counts, rates) | `decisions/` and the threat model reviewed with the feature |
| **A07 Authentication failures** | Proven provider; signed token verified on every request (signature, expiry, audience, issuer); never a plain header; cookies `Secure`, `HttpOnly`, `SameSite` | Tests that a forged header or a bad token is refused |
| **A08 Software or data integrity failures** | Deploy only from `main`; nobody pushes to `main`; backups verifiable | Protected branch where the host allows it; restore drill twice a year |
| **A09 Security logging and alerting failures** | Log refusals and errors with id + route + code; alerts for silent failures | Section 8 below |
| **A10 Mishandling of exceptional conditions** | Every outside call has a timeout; errors handled and told in words, never swallowed; a check that errors refuses (fails closed); a failed source shows "unavailable", never zero | Tests of failure paths (timeout, empty answer, bad input); review |

## 3. Access control patterns

**The gate.** Each shared kind (a ledger, a project, a notebook…) has exactly one function that takes the
signed-in person and an id and returns `{ ownerId, role }` or nothing:

```js
const g = await gate(db, person, projectId);     // the ONLY way in
if (!g) return notFound();                       // not shared with you = does not exist
if (wants === 'write' && g.role === 'viewer') return forbidden();
await db.prepare('UPDATE tasks SET … WHERE id = ? AND user_id = ?').bind(taskId, g.ownerId).run();
//                                                    the owner's id from the gate, never from the body
```

**Rules that came from real findings**
- A person may only move or link things **already inside** the thing they have access to — "any project
  shared with me" is not one permission.
- A second way into a gate (e.g. sharing a whole space) goes **into the same gate**, never around it, and
  never gives more than the owner could.
- Something in the trash is closed to everyone but its owner, in the gate itself.
- A history copy, an attachment or an export link carries the same permission as the thing it belongs to.
- Labels people can set (sorting, tags, pins) are never permissions.

## 4. Baseline headers

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:;
  font-src 'self'; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self';
  form-action 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
```

- Loosen a directive only for a named need, written in the project's docs (e.g. `blob:` for PDFs,
  the sign-in provider in `manifest-src`). `'unsafe-inline'` and `'unsafe-eval'` for scripts are never
  allowed; for styles only while inline `style=` attributes remain, with a plan to remove them.
- A permission the app really uses (e.g. `camera=(self)` for scanning receipts) is allowed for `self` only.
- Files people uploaded are served with their own stricter policy (section 7).

## 5. Rate limits

| Kind of route | Suggested limit (per person) | Why |
|---|---|---|
| Invites, anything that emails or notifies someone else | 20 / hour | Spam, harassment |
| Uploads | 60 / hour and a size cap per file and per person | Storage abuse |
| Search, exports, reports | 60 / minute | Cost, scraping |
| Ordinary reads and writes | 600 / minute | Runaway clients |
| Public or token-only paths (e.g. a device posting data) | 60 / hour per key | Stolen keys |

Use the platform's rate limiting (on Cloudflare: rate limiting rules or the Workers rate-limit binding) where it
fits; otherwise a counter per person per window in the database. A limit answers **429** with words saying
when to try again, and the event is logged.

## 6. Secrets

| Rule | How |
|---|---|
| Where they live | The platform's secret store (Cloudflare secrets, the Git host's CI variables, the VM's root-only environment file) |
| Never in | Code, git history, logs, the browser, issues, messages, prompts, screenshots |
| One secret, one purpose | A token for signing links is not the API token; each has its own name |
| A register | The project's docs list each secret (names only, never values): name, purpose, who can change it, last rotated |
| Rotation | Yearly, when someone leaves, and **at once** if it may have leaked |
| In the database | Keys people hold: hashed. Keys the server uses to sign: not in the database |
| Local development | `.dev.vars` / `.env` are in `.gitignore`; examples hold placeholders only |
| Scanning | `gitleaks git` before each release (and in CI where there is CI); a found secret is rotated, then removed from history |

## 7. Uploads and files

- Check the **content** (magic bytes), not just the name or the type the browser sent; allowlist of types.
- Limits: per file, per item, per person — counted again after storing, so two at once cannot pass a limit.
- Store under a random key in object storage, never a path built from the file name.
- Serve with `Content-Disposition`, `X-Content-Type-Options: nosniff`, `Cache-Control: private, no-cache`,
  and a CSP of `default-src 'none'; sandbox` — an uploaded file is never run as a page.
- A file is readable only through the gate of the thing it belongs to; removing the thing removes access
  at once and the bytes after the retention period.

## 8. Security logging

**Log** (with internal id, route, result code, time): refusals (401, 403, 404 from a gate), rate-limit hits,
sharing changes (invite, accept, role change, removal), exports, account deletion, admin actions, and every
server error.

**Never log:** emails, names, titles, amounts, free text, tokens, keys, full URLs with query strings that
carry data, request bodies.

**Alert** when: errors jump, refusals from one person spike, a nightly job fails, a backup is missing.

## 9. Reviews and testing

- Every pull request: the security part of `checklists/pull-request.md`.
- New endpoint, sharing feature, public path, outside connection or file handling: the full
  `checklists/security-review.md`, by someone other than the author.
- Tests every project keeps: someone else's id → 404; a viewer writing → 403; a forged identity header →
  refused; an expired / wrong-audience token → refused; HTML in every text field is escaped; a file of
  the wrong type is refused; the rate limit answers 429.
- Once a year: a fresh look at the threat model and a header scan of the live site.

## 10. Incidents

1. **Stop it:** turn the feature off (kill switch), revert, or rotate the secret.
2. **Keep evidence:** logs and the time line, before anything is cleaned up.
3. **Find the reach:** what was exposed, whose, since when.
4. **Personal data involved?** Follow the breach plan in `privacy/README.md` — it has deadlines.
5. **Fix with a test** that would have caught it.
6. **Write it up** (`templates/incident-report.md`) and add the lesson to `lessons/`.
