# CHANGES.md — open points and the last session

Printed by `tweak.mjs start`; kept short on purpose. Grep-only: `docs/STATE.md` (current state of the app, build, releases and tools), `docs/CHANGES-archive.md` (every session in full, newest first), the other docs listed in `CLAUDE.md`.

## Open points

- **Not verified yet:**
  - The updater's window and its downloads from a real release while installing a new offline library or packager Electron (its install steps are checked by the local `updater-check.cjs`, Session 116; an update itself worked end to end in Session 30).
  - Opening a `.2DC` by double-click (the test app cannot be started by Windows with a file; a second start of the test app with a file opens it in a new window, Session 235; a saved file's bytes loaded in a fresh app keep the category order, Session 116).
- **Ideas offered, not applied** (offer when relevant):
  - Make the stage's WebGL context after the rest of the first render: at most ~700 ms off the editor's start (`docs/BENCH-BASELINE.md` "Start-up").
  - Code area (Sessions 329, 349, `docs/BENCH-BASELINE.md` "Code-area drawing"): zooming lays out all visible text again. A Canvas 2D drawing of blocks was planned (Session 329 archive: inventory, architecture, 10 steps) and set aside for culling. Tried and dropped (Session 351, `docs/BENCH-BASELINE.md` "Round pills as rects, light fields"): round pills as `<rect rx>` (slower on the main thread), light number/text fields (about 5 % of load at most).
  - Loading like a game engine: "load on first use" is done (sections 162, 164, 165). Not chosen so far: scenes, asset groups, sprites on demand, streaming.

## Last session (written by `tweak.mjs finish`; the full entry is at the top of the archive)

### Session 362 — 24 small extension reporters inline; doc of the rest (2026-12-01)
- Asked: inline every small/medium, not high risk call-heavy reporter as cautiously as possible; a doc of the rest.
- Changed: section 351 (VM): 10 pure (ext-pure.js) + 14 plain (new ext-plain.js, compiler hook) reporters inline; 17 of the 41 survey candidates left out after reading their code (helpers, caches, module state). Docs: new `docs/INLINE-REMAINING.md` (349 blocks: why, what it would need), EXTENSION-INTEGRATION, PROCEDURES, CLAUDE.md list. Local: `bench\inline-time.mjs`. To reverse: revert the VM commit and `upstream.json`.
- Verified: inventory unit test passes; build OK; `block-eq auto s362d s360` (all modes, page test): only the known Tween `tweenVal` and SPtempVars differences, page 0; plain blocks 2-5x faster per call in a warp loop (e.g. framerate 3.3 → 0.7 ms per 200,000) · Not verified: pure blocks' gain with changing inputs (fixed inputs fold in both modes).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
