# Release checklist

1. **Merged through a pull request** with every check green.
2. **Version raised** if what the app shows changed, so every device reloads into it (the project's README says
   where the version lives).
3. **Database change?** Rehearsed on a local copy first; the undo file sits beside it; the code works with
   and without the change applied, so the order of deploy and migration does not matter.
4. **Scans clean** — `gitleaks git` finds no secret; `npm audit` / `pip-audit` shows nothing new that is not
   explained in the pull request.
5. **Deploy finished** — the platform's build for the merge commit says success (on a VM: the service restarted
   on that commit). A failed build means the live site is still the previous version.
6. **Checked on the live site** — the change itself was used (clicked, typed, saved and reloaded), not
   just looked at.
7. **Nothing else moved** — the screens next to the change still work.
8. If something is wrong: revert the merge commit (a new pull / merge request), do not patch on `main`.
