# AGENTS.md

Guidance for anyone, human or AI agent, working in this repository. It is the website for the Nofy app (repository `NofathZ/nofy`); the app's own rules live in that repository and do not apply here, except where this file repeats them.

## Project state

The landing page exists as a single static page (`index.html`, `assets/site.css`, `assets/site.js`, `assets/icon.svg`), styled after the Notchlet site's layout (dark, large tight headings, a live notch demo) with the app's own colours and copy. Not yet committed or reviewed on a real device. Decision 2026-12-13: plain HTML/CSS/JS instead of the Next.js stack first proposed, to keep zero dependencies and no build step.

## Stack

- Plain HTML, CSS and a small vanilla JS file. No framework, no build step, no npm dependencies
- Hosting: Vercel, connected to this repository, serving the repository root as static files. `master` is production, other branches get preview URLs
- CI: GitHub Actions. `Security` (gitleaks secret scan, blocking; also weekly). A `CI` job (HTML/CSS/JS checks) is still to be added
- Lint and format: none set up yet
- Dependency updates: Dependabot, weekly on Monday (Asia/Makassar), PRs into `staging`

## Content rules

- **The page tells the truth about the app.** Only claim what the latest Nofy release does. Today: Now Playing for Apple Music and the Spotify desktop app only (not YouTube or other browser media), Shelf, Clipboard history, Home widgets, no network access, ad hoc signed (not notarized, so macOS shows a warning on first open). Check `CHANGELOG.md` in `NofathZ/nofy` before writing a feature.
- **Downloads come from GitHub Releases of `NofathZ/nofy`.** Never host the binary here and never link a build that is not a tagged release.
- **No tracking.** No analytics, no cookies, no third-party scripts, no remote fonts or embeds unless a decision is recorded in `docs/` first. Nofy is a privacy-first app and its site follows.
- **English only for now.**
- **Look and feel match the app**: black pill, the lavender accent `#C0AFF8`, system font stack (San Francisco). Accessible by default: semantic HTML, contrast, keyboard, `prefers-reduced-motion`.

## Boundaries

- Do not add dependencies without the user's go-ahead.
- Do not commit secrets, tokens or `.env` files. Environment variables live in Vercel.
- Do not send user data anywhere. A contact or sign-up form needs a recorded decision first.
