# 0001 — Small web apps default to plain JavaScript on Cloudflare, without a build step

**Status:** accepted · December 2026 · narrowed by [0005](0005-platform-neutral-standard.md): the default, not the only choice

## Decision
Small web apps use plain JavaScript (ES modules) in the browser and in a Cloudflare Worker, with D1 (SQLite) for
data, R2 for files, KV for cache and Cloudflare Access for sign-in. There is no build step: the files in the
repository are the files that run. Types come from JSDoc comments checked by `tsc --checkJs`.

## Why
- The browser only runs JavaScript; using it on the server too means one language and shared rules
  (the same validation on both sides).
- No build step: nothing can go wrong between the repository and the live site, and no tooling to keep current.
- No framework to upgrade every year or two; plain JavaScript written today still runs in ten years.
- Cloudflare gives hosting, database, files, cache, sign-in, cron and global delivery in one account, on a
  free or low tier.

## Costs we accept
- No type checker by default — closed with JSDoc + `tsc --checkJs`.
- Workers have CPU and memory limits — handlers stay small; heavy work runs in the browser or a service.
- D1 is SQLite: 100 bound values a statement, no stored procedures.

## What would change it
A project whose main job is heavy server work (long jobs, large files, many background workers), or a team
that already works in another stack.
