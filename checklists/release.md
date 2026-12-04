# Release checklist

1. **Merged through a pull request** with every check green.
2. **Version raised** if what the app shows changed, so every device reloads into it
   (Daybook: `sw.js` cache name and `assets/js/update.js` `VERSION`, together).
3. **Database change?** Rehearsed on a local copy first; the undo file sits beside it; the code works with
   and without the change applied, so the order of deploy and migration does not matter.
4. **Deploy finished** — the Cloudflare build for the merge commit says success. A failed build means the
   live site is still the previous version.
5. **Checked on the live site** — the change itself was used (clicked, typed, saved and reloaded), not
   just looked at.
6. **Nothing else moved** — the screens next to the change still work.
7. If something is wrong: revert the merge commit (a new pull request), do not patch on `main`.
