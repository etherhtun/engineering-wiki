# 0003 — Django is not a default

**Status:** accepted · December 2026

## Decision
Django (a Python web framework) is not used for our web apps by default.

## Why
- It does not run on Cloudflare Workers, where our web apps live; it would need its own server or container
  and a PostgreSQL database to run, back up and keep updated.
- Our apps are interactive (notes editor, whiteboard, mind map, boards) — that is browser JavaScript whatever
  the server is, so Django would mean two languages for one app.
- Moving an existing app would be a rewrite with nothing new for the people using it.

## When it would be the right choice
A server app: mostly forms, tables and an admin back office, heavy jobs or background workers, or team data,
run on an ordinary server by people who work in Python. That is the server-app platform in STANDARD section 13,
set up as in `setup/new-project.md` section 6.
