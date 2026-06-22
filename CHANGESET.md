# CHANGESET — re-applicable patch spec

Apply these to a base copy of the app. Each item is find→replace or an insertion. If the laptop's base differs textually, match on the anchor and adapt. Order does not matter. After applying, run `node qa.js`.

Files: `index.html`, `curriculum.js`, `manifest.webmanifest`, `sw.js`.

---

## A. Theme (index.html)

### A1. Meta theme-color
Find `<meta name="theme-color" content="#0f1419">` → set content to `#161310`.

### A2. CSS `:root` palette
Find the three lines:
```
--bg:#0f1419; --panel:#171e26; --panel2:#1e2730; --line:#2b3742;
--ink:#e6edf3; --muted:#9fb0bf; --accent:#3fb6ff; --accent2:#1f6feb;
--ok:#3fb950; --bad:#f85149; --warn:#d29922; --lock:#6e7b87;
```
Replace with:
```
--bg:#161310; --panel:#1f1a14; --panel2:#2a2219; --line:#3a3026;
--ink:#ece3d4; --muted:#b3a590; --accent:#5cb36b; --accent2:#2f7d43;
--ok:#6fbf73; --bad:#c75b4a; --warn:#c9952b; --lock:#8a7d6a;
```

### A3. Input/canvas backgrounds
Replace each literal `#0b0f14` in CSS with `var(--bg)` (sim canvas, `.step input[type=text]`, `#search-box`). `.search-result mark` background → `rgba(124,191,106,.30)`.

### A4. Canvas sims read theme via a palette helper
Immediately before `const SIMS = {};` insert:
```js
const PAL = (()=>{ const s=getComputedStyle(document.documentElement);
  const g=n=>s.getPropertyValue(n).trim()||"#888";
  return {bg:g('--bg'),panel:g('--panel'),panel2:g('--panel2'),line:g('--line'),
          ink:g('--ink'),muted:g('--muted'),accent:g('--accent'),accent2:g('--accent2'),
          ok:g('--ok'),bad:g('--bad'),warn:g('--warn')}; })();
```
Then replace hardcoded canvas hex with `PAL.*`:
- `axes()`: `ctx.strokeStyle="#2b3742"; ctx.fillStyle="#9fb0bf";` → `ctx.strokeStyle=PAL.line; ctx.fillStyle=PAL.muted;`
- `ticks()`: `ctx.fillStyle="#9fb0bf";` → `ctx.fillStyle=PAL.muted;`
- poisson: bar `#1f6feb`→`PAL.accent2`; line `#3fb6ff`→`PAL.accent`.
- weibull: hazard `#f85149`→`PAL.bad`; pdf `#3fb6ff`→`PAL.accent` (curve + the two label `fillStyle`s).
- duane & crowamsaa: cumulative `#3fb6ff`→`PAL.accent`; instantaneous `#3fb950`→`PAL.ok` (curves + labels).
- availability: ring `#2b3742`→`PAL.line`; arc `#3fb950`→`PAL.ok`; `#e6edf3`→`PAL.ink`; `#9fb0bf`→`PAL.muted`; downtime `#f85149`→`PAL.bad`.

After applying, no `#3fb6ff`/`#1f6feb`/`#f85149`/`#3fb950`/`#2b3742`/`#9fb0bf`/`#0b0f14` should remain inside the `<script>`.

### A5. manifest.webmanifest
`background_color` and `theme_color` `#0f1419` → `#161310`.

---

## B. Diagram block (index.html)

### B1. CSS — add before the `/* mobile */` comment:
```css
.block.diagram{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:14px}
.block.diagram svg{width:100%;height:auto;display:block}
.block.diagram .cap{color:var(--muted);font-size:13px;margin-top:8px;text-align:center}
.dg-stroke{stroke:var(--ink);fill:none;stroke-width:2} .dg-line{stroke:var(--line);stroke-width:1}
.dg-accent{stroke:var(--accent);fill:none;stroke-width:2.5} .dg-fill{fill:var(--panel2)}
.dg-fill-accent{fill:var(--accent2)} .dg-bad{stroke:var(--bad);fill:none;stroke-width:2.5}
.dg-ok{stroke:var(--ok);fill:none;stroke-width:2.5} .dg-warn{stroke:var(--warn);fill:none;stroke-width:2.5}
.dg-txt{fill:var(--muted);font:11px var(--sans);text-anchor:middle}
.dg-txt-b{fill:var(--ink);font:600 12px var(--sans);text-anchor:middle}
.dg-txt-l{fill:var(--muted);font:11px var(--sans);text-anchor:start}
```

### B2. renderBlock — add a `diagram` branch (before the `sim` branch):
```js
if(b.type==="diagram"){
  const e=el("div","block diagram"); e.setAttribute("data-diagram", b.id);
  if(b.caption) e.setAttribute("data-cap", b.caption);
  return e;
}
```

### B3. renderLesson — mount diagrams alongside sims. After the existing
`wrap.querySelectorAll("[data-sim]").forEach(...)` line add:
```js
wrap.querySelectorAll("[data-diagram]").forEach(node=>mountDiagram(node, node.getAttribute("data-diagram")));
```

### B4. DIAGRAMS registry + mountDiagram
Insert the whole `const DIAGRAMS = {...}` object and `function mountDiagram(node,id){...}` before the TEST ENGINE section. **Copy these verbatim from this build's `index.html`** (search `const DIAGRAMS = {` to `function mountDiagram`) — the SVG strings are long and class-driven, so lift them as-is rather than retyping.

---

## C. Interactivity (index.html)

### C1. State — `loadState()` ensure a recall map:
```js
function loadState(){
  try{ const s=JSON.parse(localStorage.getItem(STORE_KEY)); if(s&&s.progress){ if(!s.recall) s.recall={}; return s; } }catch(e){}
  return { schemaVersion:1, progress:{}, recall:{} };
}
```
Reset handler: `state={schemaVersion:1,progress:{}}` → `state={schemaVersion:1,progress:{},recall:{}}`.

### C2. Pass block index + unit into renderBlock
- renderLesson: `(u.unit.blocks||[]).forEach(b=>wrap.appendChild(renderBlock(b)));`
  → `(u.unit.blocks||[]).forEach((b,bi)=>wrap.appendChild(renderBlock(b,bi,u)));`
- Signature: `function renderBlock(b){` → `function renderBlock(b,bi,u){` and add a `shuffle()` helper just above it.

### C3. Replace the `recall` branch + add `quickcheck` / `predict` / `match` branches
The new `recall` (flip + self-rate), `quickcheck`, `predict`, and `match` branches are in this build's renderBlock. **Lift them verbatim** from this build's `index.html` (the block running from `if(b.type==="recall"){` through the `match` branch, just before the `diagram`/`sim` branches).

### C4. Search index — include new block text. In `buildSearchIndex()` add inside the blocks loop:
```js
if(b.explain) parts.push(b.explain);
if(b.options) parts.push(b.options.join(" "));
if(b.pairs) b.pairs.forEach(p=>parts.push(p[0]+" "+p[1]));
```

---

## D. Service worker
`sw.js`: bump `CACHE_VERSION` (this build is `rams-v2`; if the laptop base is already `rams-v2`+, go one higher). No new files to pre-cache — SVG is inline.

---

## E. Curriculum block insertions (curriculum.js)
This build seeds new blocks at these lessons. Re-add the same blocks near the same anchors on the base (exact JSON is in this build's `curriculum.js` — copy each object):

- **M1 L3** (memoryless): `predict` (survived 1yr → equally likely) + `quickcheck` (constant hazard ⇔ exponential).
- **M1 L1** (poisson): `predict` (R at MTBF ≈ 0.368) before the poisson sim.
- **M2 L3** (bathtub): `diagram` id `bathtub` after the bathtub prose + a `match` (3 regions).
- **M2 L2** (weibull): `predict` (β 1→3 hazard rises) before the sim + `match` (β bands) + `quickcheck` (63.2% at η).
- **M3 L3** (metrics): `match` (MTTF/MTBF/MTBM/MTBSAF) + `quickcheck` (high MTBF low MTBSAF).
- **M4 L3** (growth): `quickcheck` (infancy = growth phase).
- **M4 L2** (Duane): `predict` (α doubles → steeper) before the duane sim.
- **M5 L3** (maintainability): `quickcheck` (LRU vs deep repair → MTTR/availability).
- **M6 L3** (availability): `diagram` id `mttr-timeline` + `quickcheck` (rare-long vs frequent-quick).
- **M6 L2** (inherent A): `predict` (500h MTBF, 8h MTTR → ~98.4%) before the availability sim.
- **M7 L2** (safety analyses): `diagram` id `fta` after the FTA prose + `quickcheck` (AND gate 0.01×0.01).
- **M7 L1** (apportionment): `diagram` id `rbd-parallel` after the AND-gate redundancy prose.
- **M8 L3** (lifecycle): `diagram` id `v-lifecycle` after the V-model prose.
- **M8 L1** (apportionment): `diagram` id `rbd-series` + `quickcheck` (apportion via FTA/RBD).

Counts in this build: 6 diagram, 8 quickcheck, 5 predict, 3 match (plus the 27 recall now rendered as flip-cards, 8 sims). `node qa.js` checks these resolve.
