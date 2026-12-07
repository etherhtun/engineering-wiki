# Personal data guide

How we handle personal data, from the moment it is collected to the moment it is gone. `STANDARD.md`
section 7 holds the rules; this guide gives the detail, the law we follow, and the plans for requests and
breaches.

Contents: [The law](#1-the-law-we-follow) · [Life of personal data](#2-the-life-of-personal-data) ·
[Data map](#3-the-data-map) · [Retention](#4-default-retention) · [Requests from people](#5-requests-from-people) ·
[Outside services](#6-outside-services) · [Devices](#7-on-the-device) · [Breach plan](#8-breach-plan) ·
[Privacy notice](#9-privacy-notice)

---

## 1. The law we follow

We are based in Singapore, so the **Personal Data Protection Act (PDPA)** applies to every project of our own
(a project built for an employer follows the employer's policies). If an app
has users in the EU or UK, **GDPR / UK GDPR** applies to their data as well; designing to the stricter of the
two keeps one way of working.

| PDPA obligation | What it means for us | Where |
|---|---|---|
| Consent | Collect and use personal data only for purposes the person agreed to | Sign-up / feature screens; privacy notice |
| Purpose limitation | Use it only for what a reasonable person would expect, and what we said | Purpose column in the data map |
| Notification | Tell people the purpose before or when collecting | Privacy notice; the feature screen |
| Access and correction | People can see what we hold and fix it | In-app view and edit; export |
| Accuracy | Reasonable effort to keep it correct when we rely on it | Edit everywhere it is shown |
| Protection | Reasonable security against loss, access, change | `security/README.md` |
| Retention limitation | Delete when no longer needed | Section 4 |
| Transfer limitation | Data leaving Singapore keeps comparable protection | Provider list, section 6 |
| Data breach notification | Notify the PDPC and the people affected when notifiable | Section 8 |
| Accountability | Policies, a named data protection officer, staff who know them | This guide; `STANDARD.md` 7.13 |

GDPR adds: a lawful basis for each use (for us usually *contract* — the app needs it to work — or *consent*),
a one-month answer to requests, and breach reports to the regulator within 72 hours.

## 2. The life of personal data

| Stage | Rules |
|---|---|
| **Collect** | Only fields with a stated purpose; say why on the screen that asks; optional fields are optional; no collection from other people's devices or contacts without them knowing |
| **Store** | In the project's own database or object storage, in its own account; classified in the data map; encrypted at rest by the provider; sensitive data never in caches, logs or browser storage longer than needed |
| **Use** | Only for the stated purpose; computed on the server with the owner's permission; nothing profiled or sold; analytics (if any) without personal data |
| **Share** | Only by the owner's explicit act, through the sharing gate; the screen says what others will see (e.g. your email); never to another app or company without consent |
| **Keep** | For the retention in section 4; trash and history emptied on schedule |
| **Delete** | Items: at once to trash, gone after the trash period. Account: everything, with a short grace period. Backups: age out within 30 days |

## 3. The data map

Each project keeps `DATA-MAP.md` at its root, from `templates/data-inventory.md`: every table, bucket, cache,
log and outside service; what personal data each holds; its class; who can see it; where it is copied;
its retention; and how it is deleted. It is updated in the **same pull request** that adds a table, field,
cache or outside service. It is the first document used in a breach and in answering a request.

## 4. Default retention

| Data | Kept | Then |
|---|---|---|
| A person's own content (notes, tasks, entries, journal) | Until they delete it or their account | Trash: 30 days, then removed |
| Page / item history | The newest N copies or N days, stated per project | Pruned automatically |
| Files and attachments | As long as something shows them | Removed from storage 30 days after the last reference |
| Sharing records (members, invites) | While the share exists | Declined / expired invites removed within 30 days |
| Device push addresses | While the device keeps notifications on | Removed when the push service says it is gone |
| Server logs | The platform's default (days), never exported | — |
| Backups | 30 days | Overwritten / deleted |
| Account after deletion is asked | Grace period of 7 days (can be undone) | Everything removed; backups age out in 30 days |

A project that keeps something longer writes the reason in its data map.

## 5. Requests from people

Built into the app wherever possible, so they need no manual work:

| Request | In the app | By message |
|---|---|---|
| See my data | Every screen | Answer within 30 days |
| Download all my data | One export: everything the person owns, in open formats (JSON / CSV, original files) | Same export, sent within 30 days |
| Correct my data | Edit where shown | Within 30 days |
| Delete an item | Delete → trash → gone after 30 days | — |
| Delete my account | Settings → Delete account: confirm, 7-day grace, then everything removed | Within 30 days |
| Stop a use (e.g. notifications, a model feature) | Its setting | Within 30 days |

**Before acting on a request by message:** confirm it comes from the account's own sign-in email. Keep a
short record of each request: date, what was asked, what was done, when.

**Shared things on deletion:** content the person owns is removed (shared copies included); content owned
by others that the person contributed to stays with its owner, with the person's name removed where it was
shown.

## 6. Outside services

Every outside service that can receive personal data is listed in the data map with: what it receives,
why, where it stores data (country), and its terms on keeping and training.

| Rule | |
|---|---|
| Need | Send only what the feature needs; prefer computing on our side or on the device |
| Consent | A new purpose (e.g. an AI model reading notes) is switched on by the person, not by default |
| No training | Providers that receive personal data must not train on it or keep it beyond the request |
| Transfers | A provider storing data outside Singapore must offer protection comparable to the PDPA |
| Never | Analytics or advertising trackers with personal data; selling or renting data |

## 7. On the device

- Browser storage holds the least needed: drafts not yet saved, preferences, a cache of what was last shown.
- Nothing sensitive stays there after it is saved to the server, except where offline use requires it.
- **Sign-out clears** everything the app keeps on the device (storage, caches, notification subscription).
- Shared computers: the app says that drafts stay on this device until saved or signed out.

## 8. Breach plan

A breach is any loss of, or access to, personal data that was not allowed — including by mistake (a wrong
permission, a public file, a leaked backup or key).

| When | Step |
|---|---|
| At once | **Contain:** kill switch, revert, rotate keys, close the path. Keep logs. |
| Within 24 hours | **Assess:** what data, whose, how many people, since when, can it harm them. Use the data map. Start the record (`templates/incident-report.md`). |
| On deciding | **Is it notifiable?** Under the PDPA: likely to cause **significant harm** to anyone (financial, health, identity numbers, account access…), **or** affects **500 or more** people. |
| Within **3 calendar days** of deciding it is notifiable | **Notify the PDPC.** |
| As soon as practicable (on or after notifying the PDPC) | **Tell the people affected:** what happened, what data, what we did, what they should do. Not required if the harm was made unlikely (e.g. the data was encrypted and the key safe), or if the PDPC directs otherwise. |
| EU / UK users affected | **Regulator within 72 hours** of becoming aware; people without undue delay if the risk is high. |
| After | Fix with a test; write the lesson; review the data map and threat model. |

Every breach is recorded, notifiable or not.

## 9. Privacy notice

Each app has a short privacy page, reachable before sign-in, in plain words (start from
`templates/privacy-notice.md`; the contact is the data protection officer in `compliance/README.md`):
- who we are and the contact for personal data (the data protection officer);
- what we collect and why, per feature;
- who else can see it (people you share with; the outside services listed in the data map);
- where it is stored (provider and region);
- how long we keep it;
- how to see, download, correct and delete it, and delete the account;
- the date it last changed.
