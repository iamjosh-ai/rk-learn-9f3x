# HANDOFF — RAMS Course App update (theme + diagrams + interactivity)

Read this fully before changing anything. You are Claude Code running on Josh's personal laptop (admin rights available). This folder is a **reference build** carrying three changes made on the work machine. Your job is to land those three changes on the laptop's copy and verify them in a real browser, which the work machine could not do (no Chrome there).

## STOP — check for a newer existing version first

This build may be **older** than what already exists on this laptop. Do not assume it is the latest. Before touching files:

1. Search the laptop for an existing `rams-course` app (look for `index.html` containing `RAMS Engineering — Mastery Course`, plus a `curriculum.js`). Likely places: Desktop, Downloads, Documents, any `rams-course*` folder, the deployed GitHub Pages repo if one exists.
2. If you find one, compare it against this build:
   - Check `sw.js` `CACHE_VERSION` on both (`rams-v1`, `rams-v2`, or higher).
   - Diff `curriculum.js` and `index.html` (line counts, module/stage count, any content the laptop copy has that this one does not).
   - Ask Josh which is authoritative if it is not obvious.
3. Decide the base:
   - **If this build is the newest** (laptop has nothing, or an older copy): use this folder as the new version, then run QA below.
   - **If the laptop copy is newer** (more modules, later content, higher cache version, edits this build lacks): do **not** overwrite it. Treat this build as a patch source and **re-apply the three changes described in `CHANGESET.md`** onto the laptop's newer `index.html` / `curriculum.js` / `sw.js` / `manifest.webmanifest`. The changeset is written so it can be applied to a different base.
4. Always back up the existing copy before writing (`*.backup-<date>.zip`).

The whole point of this step: never destroy newer curriculum content by dropping an older build on top of it.

## What the three changes are (summary)

1. **Deep-forest theme** — bark-brown/green palette replacing the blue-on-dark scheme. CSS vars, canvas-sim colours (via a `PAL` helper), meta `theme-color`, manifest colours.
2. **Inline SVG diagrams** — new `diagram` block type + `DIAGRAMS` registry (6 diagrams: bathtub, rbd-series, rbd-parallel, v-lifecycle, fta, mttr-timeline), seeded into the relevant lessons. Offline-safe, themed via CSS classes.
3. **Interactive recall** — flip flashcards with self-rating (upgraded `recall`), inline `quickcheck` MCQs, `predict`-then-reveal, and tap-to-`match` pairs. State extended with a non-breaking `recall:{}` map; mastery gate untouched.

Full detail, with exact before/after text, is in `CHANGESET.md`.

## QA — run after landing the changes (needs admin once)

The work machine validated syntax, asset resolution, data integrity, and SVG well-formedness (all passing). It could **not** run the live browser test. Do that here.

### 1. Automated checks (no admin)
```
cd <this folder>
node qa.js
```
Expect: `RESULT: PASS`. This runs syntax checks, the `verify.js` offline-asset check, curriculum/registry integrity, and SVG well-formedness.

### 2. Live browser test (admin: install a browser engine if needed)
```
npx playwright install chrome        # one-time, needs admin
python -m http.server 8123           # serve from this folder (SW + KaTeX need http, not file://)
```
Then drive `http://localhost:8123` (via the Playwright MCP, the Chrome extension, or by hand) and confirm the checklist in `BROWSER-TEST.md`.

### 3. Repackage
After QA passes, bump `sw.js` `CACHE_VERSION` if you re-applied onto a newer base, re-zip the folder, and hand back to Josh / redeploy.
