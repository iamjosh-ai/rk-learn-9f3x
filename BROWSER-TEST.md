# BROWSER-TEST — manual QA checklist (run on the laptop)

Serve first (`python -m http.server 8123`), open `http://localhost:8123`. The work machine could not do this step (no browser). Tick each item.

## Theme
- [ ] Header, nav, panels, buttons are forest-green / brown. No blue anywhere.
- [ ] Open a stage with a sim (e.g. Weibull). Chart axes, curves and labels are green/red/amber, not blue. No `#3fb6ff`/`#1f6feb` on the canvas.
- [ ] Installed/standalone status bar and splash use the brown `#161310` (manifest + meta).

## Diagrams
- [ ] M2 bathtub stage: SVG bathtub curve renders, three zones labelled, colours match theme.
- [ ] M6 availability concept: MTBF/MTTR timeline SVG renders.
- [ ] M7 safety: fault tree + parallel RBD render.
- [ ] M8 lifecycle: V-model + series RBD render.
- [ ] Shrink the window to phone width — diagrams scale, do not overflow.

## Interactivity
- [ ] Recall card: tap flips to the answer; Got it / Shaky / Missed buttons appear; pick one — it highlights.
- [ ] Reload the page — the chosen rating is still highlighted (persisted).
- [ ] Quick-check: pick a wrong option → it goes red, the correct one goes green, explanation shows. Gate is **not** affected.
- [ ] Predict block (before a sim): answer is hidden until "Reveal" is clicked.
- [ ] Match block: tap a term then its definition → locks green; a wrong pair flashes red; score counts up to complete.

## Regression (must still work)
- [ ] Phase test still requires 100% to unlock the next stage.
- [ ] Existing progress survives: if a prior version had passed stages, they remain passed after this update (schema change is additive).
- [ ] Search returns hits, including from new quick-check / match text.
- [ ] Offline: load once online, switch DevTools to Offline, reload — app still boots (SW active, old cache purged).
- [ ] Console shows no errors on boot or when rendering any stage.

If anything fails, check the browser console first, then compare the failing block against `CHANGESET.md`.
