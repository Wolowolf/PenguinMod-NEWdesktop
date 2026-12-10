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

### Session 437 — Rays extension (2026-12-10)
- Asked: roadmap idea "Native ray casts": ray reporters exact against hitboxes, candidates from the touching grid, hidden sprites ignored, stopping at tile map tiles; correctness test and speed against bench project 27.
- Changed: section 420 (VM d4e1aef, Render 0e369b0, GUI 69d68a4): new built-in extension Rays (4 blocks); RenderWebGL.pmRaycast, TouchingGrid.queryRay, rays in pm-hitbox.js and pm-tilemap.js. Fix: turned circles/pills away from the stage's middle touched as 24-sided polygons. To reverse: revert the three fork commits + upstream.json.
- Verified: test app: 600 random rays vs a 0.05 step march over 90 turned/scaled clones (boxes, circles, pills, polygons): 0 wrong; grid = no grid on all; 400 tile map rays: 0 wrong; project 27 rebuilt with rays: same depths (one exact 45° corner differs), work 0.93 → 0.25 ms; 5,000 rays over 1,000 clones 312 → 6 ms with the grid; equality test: see archive · Not verified: real phone
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
