# Decisions

One short file per choice that shapes more than one project: what was decided, why, and what would make us
change our mind. Numbered in order; a decision that is replaced stays, marked **Replaced by NNNN**.

| # | Decision |
|---|---|
| [0001](0001-javascript-on-cloudflare.md) | Small web apps default to plain JavaScript on Cloudflare, without a build step |
| [0002](0002-python-for-data-services.md) | Market and broker data services are Python on a VM |
| [0003](0003-not-django.md) | Django is not a default |
| [0004](0004-protected-main.md) | Nobody pushes to `main`; every change goes through a pull request |
| [0005](0005-platform-neutral-standard.md) | The standard holds on any platform; Cloudflare is the default, not the rule |
