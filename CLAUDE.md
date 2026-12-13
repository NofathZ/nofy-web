# nofy-web — Agent rules

@AGENTS.md

These are the workflow rules carried over from the Nofy app repository, trimmed to what a website needs.

## Workflow rules

1. **Confirm before `git commit` and `git push`.** Never run either without the user's go-ahead for that specific action.
2. **Everything reaches the repo by pull request; the base is `staging`.**
   - `feat/`, `fix/`, `chore/`, `docs/`, `refactor/`, `perf/`: cut from an up-to-date `staging`, PR base `staging`.
   - `hotfix/<slug>`: cut from `master`, PR base `master`; afterwards merge `master` back into `staging` through a PR.
   - The release PR `staging` → `master` is the only other PR into `master`.
   - Never commit or push work straight onto `staging` or `master`. (The very first commit that creates the two branches in an empty repository is the one exception, and needs the user's go-ahead.)
   - Branch names: `<type>/<slug>`, lowercase kebab-case, 2 to 5 words, one concern per branch. Dependabot's `dependabot/...` branches are the one exception.
   - One feature, one branch, one PR. Check before opening: `git log --oneline <base>..HEAD` lists only this PR's commits.
   - Open the PR from `.github/pull_request_template.md`, every section filled, `--base staging`. When the user asks to merge a PR into `staging`, run `gh pr merge <n> --merge` (never squash) once CI is green and report the merge commit.
3. **A push to `master` needs two warnings.** `master` is production on Vercel: whatever lands there goes live. If the user asks to release or push to `master`, warn once, saying what goes live, and ask for confirmation; then warn a second time, separately, and wait for a second explicit go-ahead. A go-ahead for `staging` never counts. Never force-push `master`.
4. **Work only on the branch that is checked out.** No edit, commit, merge, rebase, reset, stash, push or delete on another branch without the user's explicit permission. Reading and `git fetch` are fine. Use `git worktree` only to create a new branch, never to edit an existing one.
5. **QC is documented, and honest.** Before a PR: lint, type-check and build pass; look at the Vercel preview or run the dev server and check the page at phone, tablet and desktop widths, in light and dark if supported. Record in the PR what was checked and what was not (and why). Never claim a check that was not run. If QC needs the user (a real device, a domain, a Vercel setting), say so.
6. **Update every doc a change touches, in the same commit.** `git grep` the docs for what you changed and update everything that mentions it. A historical record is not rewritten: add a dated status note.
7. **The release gate for `master`:** lint, type-check, production build, CI and Security green and really run (a check that fails in seconds with no log is a broken run), and the Vercel preview of `staging` looked at. Report each item and everything not run. One failure or "not run" means "not ready for `master`". An earlier result is not reused after a later change.
8. **Never touch Vercel project settings, domains, DNS or environment variables** unless the user explicitly asks; say what you would change and why first.
9. **Keep content in sync with the app.** When the Nofy repository ships a release, the site's feature list, download link and screenshots are checked against its `CHANGELOG.md` before the next release of the site.

## Don't

- Don't install agent skills in bulk. Add one only when it is necessary, after reading its `SKILL.md` and scripts.
- Don't add speculative abstractions or feature flags for one-shot changes.
- Don't add comments that restate the code. Only comment a non-obvious why.
- Prefer `Edit` over `Write` when modifying existing files.
