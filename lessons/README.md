# Lessons

What went wrong, and the rule it left in `STANDARD.md`. Newest first. Keep each one short: what happened,
why it was not noticed, the rule.

### A clickable arrow that was not a button
**What happened:** a page list got a fold arrow. It was drawn inside the page's link as a plain `<span>`, so
clicking it opened the page; several follow-up changes passed every test while the arrow still did nothing.
**Why unnoticed:** the check looked at the arrow; nothing clicked it. No test exercised a click.
**Rule:** every clickable thing is a real `<button>` / `<a>`, never inside another link; anything clicked has
a browser test; a change is done when it was used (STANDARD 9, 14).

### Direct pushes to `main` went live half-done
**What happened:** four pushes straight to `main` each deployed; one crashed the tests, the next three passed
and did not work.
**Rule:** `main` is protected; pull requests only (decision 0004).

### A field added in two places, dropped by a third
**What happened:** a new data field was added where the data is made and where it is used, and still never
arrived — the API in between passed on only a fixed list of fields. It happened three times.
**Rule:** when a value travels through a whitelist, add it there too, and keep a test that follows one value
end to end.

### A second writer nobody counted
**What happened:** a rule protected a table, but a second program also wrote to it, without the rule — and
for months its rows replaced the right ones.
**Rule:** count a table's writers before trusting a rule that protects it; the server refuses a writer that
cannot say what it is (STANDARD 11).

### Missing data shown as a reading
**What happened:** across several screens, a value that was not there was drawn as a real one — `0`, `50`,
"clear", a hardcoded default — and looked trustworthy.
**Rule:** absence is shown as absence; a proxy is labelled; a score with a missing input says it is partial
(STANDARD principle 2, section 11).

### The repository was the website
**What happened:** a site published its whole repository folder, so private notes, configuration and tests
were served to anyone; preview deployments had no sign-in in front.
**Rule:** publish by allowlist; previews behind the same sign-in as production (STANDARD 6.16).

### A test double kinder than the vendor
**What happened:** a fake data source in the tests always returned clean values; the real one returned
zeros in some cases and the code broke on the first live run.
**Rule:** check behaviour against the real service (a read-only probe) before trusting a fake.

### Sharing reviewed before it went live
**What happened (good):** each sharing feature had an independent review before release, and each review
found a real way in (a trashed notebook still open, a co-owner's ledger passed on, ids leaked).
**Rule:** sharing features always get an independent review (STANDARD 6.9).
