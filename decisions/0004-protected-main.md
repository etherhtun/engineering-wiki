# 0004 — `main` is protected; every change goes through a pull request

**Status:** accepted · December 2026

## Decision
In every project, nobody pushes to `main`. A change goes on a branch, into a pull request, through the
`test` check, and is merged. A merge to `main` deploys.

## Why
A merge to `main` is the deploy. Direct pushes put half-finished steps on the live site: in one afternoon,
four direct pushes went live in a row, each passing the tests and none of them working, because nothing
tested the click they were about.

## Where the host cannot enforce it
GitLab protects branches on every plan. GitHub protects them only on paid plans or public repositories, and
we stay on the free plan, so on our private GitHub repositories the rule is kept by habit and review.

## With it
- Interactions get browser tests, so "the tests pass" covers what was changed.
- A bad change is undone by reverting the merge in a new pull request.
