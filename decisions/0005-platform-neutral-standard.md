# 0005 — The standard holds on any platform; Cloudflare is the default, not the rule

**Status:** accepted · December 2026

## Decision
`STANDARD.md` states what each rule needs (a proven sign-in, a database as the source of truth, a secret store,
deploys only from `main`, logs) instead of naming Cloudflare products. Section 13 lists what every platform must
give and the default platforms: Cloudflare for small web apps (0001), Python on a VM for data services (0002).
A project on anything else writes a short decision saying how its platform gives each item.

Git hosting is GitHub or GitLab; the rules are the same on both (STANDARD section 14).

The standard lives only in this wiki. Projects reference it from their local, git-ignored notes for AI tools and
never copy it in, so there is nothing to keep in step and no sync script. A project's repository holds its code
and its docs for people, and nothing written for or by an AI tool (STANDARD 14.8, 16.7).

## Why
- The rules were written around the first apps, so a project on another platform could not tell which rules
  still held. Almost all of them hold anywhere; only the product names did not.
- The standard is about the quality of the code. Platform detail belongs in `setup/`, where it can change
  without changing the rules.

## What it does not do
It does not add a guide per cloud provider. A project that needs one writes what it needs in its own decision.
