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

### Session 359 — Block joins overlap instead of seam strips (2026-11-30)
- Asked: replace section 333's hidden seam strips with the cleanest, cheapest solution.
- Changed: section 340 (Blocks, GUI): connected blocks sit 1 unit inside the block they attach to (next block up, C mouth's first block up and into the wall, mouth 2 units shorter); strip code (pmSeamBands_, pmTopW_) removed; C mouth notch/arm dip (0.8 units off) and switch/case notch (0.4 off) now line up exactly. To reverse: revert both fork commits and `upstream.json`.
- Verified: seam test (6 display scales × 6 zooms) 0 seam pixels at joins for the standard script and a switch/case + cap + collapsed + define script (only screenshot-edge lines); s329 check (drag, snap, delete, undo, culling) all passed; palette drags snap into a C mouth and under a block; typing redraws 176 blocks as before; speed before/after within run-to-run noise · Not verified: right-to-left layout, other block-shape addon settings, extension-registered custom notches.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
