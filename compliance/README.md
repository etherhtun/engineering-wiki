# Compliance

What we do to meet our legal duties, what we deliberately do not pursue yet, and when to revisit.

This page covers **our own projects**. A project built for an employer follows the employer's data protection
officer and policies; this page and its evidence log do not apply to it.

## What applies

| Scheme | Applies to us | What we do |
|---|---|---|
| **PDPA** (Singapore) | Every app that holds other people's personal data (members, invited family, shared users) | Follow `STANDARD.md` sections 6–7 and `privacy/README.md`; publish a privacy notice per app; name a data protection officer; keep the evidence log |
| **GDPR / UK GDPR** | Only if an app has users in the EU / UK | Same as PDPA; the data map doubles as the record of processing |
| CSA Cyber Essentials / Cyber Trust | Optional | Not pursued — see "Revisit when" |
| SOC 2 / ISO 27001 | Only if a business customer requires it | Not pursued |
| PCI DSS | Only if we handle card numbers | Avoided: payments, if ever, go through a provider that holds the card data |
| Sector rules (e.g. MAS technology risk management) | Regulated businesses only (e.g. licensed financial institutions) | Not applicable to our own apps; check before building for a regulated business |

## The three things we keep

1. **A privacy notice for each app other people use** — from [`templates/privacy-notice.md`](../templates/privacy-notice.md),
   reachable before sign-in, updated when what we collect, why, or who receives it changes.
2. **A data protection officer** — the person responsible for personal data across our own projects and the
   contact in every privacy notice:

   | Role | Name | Contact |
   |---|---|---|
   | Data protection officer | rwh | rw.htun@gmail.com |

3. **An evidence log** — [`evidence-log.md`](evidence-log.md): one dated line each time a control is carried out,
   so "we do this" can be shown, not just said.

## Revisit when

- An app starts **charging** money or signs a business customer → consider CSA Cyber Essentials.
- A customer **asks for** SOC 2 or ISO 27001 → plan it then; it needs months of evidence and an outside audit.
- An app gets **users in the EU / UK** → check the GDPR additions in `privacy/README.md`.
- An app starts handling **card payments, health records for others, or identity numbers** → review this page.

Legal wording (privacy notices, terms) is checked by a lawyer before an app is offered to the public.
