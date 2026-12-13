<!-- Base branch: `staging` for feat/fix/chore/docs/refactor/perf. `master` only for the release PR (or a hotfix).
     GitHub defaults to `master`: check the "base:" box above before creating. -->

## What and why

## QC

- Checked (how, result; include the Vercel preview URL for a visible change):
- **Not checked** (and why; write "not checked: <why>", do not leave it empty):

## Docs updated

## Before merging

- [ ] Branch is named `<type>/<slug>`
- [ ] Cut from up-to-date `staging`; `git log --oneline <base>..HEAD` shows only this PR's commits
- [ ] Lint, build and the checks in CI are green; Security is green
- [ ] Every claim on the page is true for the current Nofy release (no feature that is not shipped)
- [ ] No third-party tracker, cookie banner trigger or external script was added without a decision in `docs/`
