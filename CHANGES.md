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

### Session 370 — Backdrops scaled by whole numbers (2026-12-02)
- Asked: remove the "contain" backdrop scaling mode; a checkbox right of the scaling button: when on, stretch and cover grow by the smallest whole number that fills the stage, greyed out for original size; the arrows become "nX"; adapt the scaling code.
- Changed: section 356 (Render, VM, GUI, Packager): shared pmFitScale (pm-backdrop-fit.js) used by the editor and the packager's baking; costume.pmFitWhole saved; stage bar checkbox and "nX" text. To reverse: revert the four fork commits and upstream.json.
- Verified (test app, 1920×1080 stage, 200×100 backdrop): stretch on 10×11X 2000×1100, cover on 11X 2200×1100, off arrows as before, original greyed and unclickable; real clicks cycle 3 modes and toggle without selecting the stage; save/reload keeps it; 480×360 stage gives 4X; packager baking (7 cases) cuts and bakes as expected; checkbox border 1 px on all sides at scale 1.4; equality test 0 differences (574 blocks, every mode). Not verified: other display scales (emulation blurs the picture), a real packaged game with it.
- Result after build: assumed working.

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
