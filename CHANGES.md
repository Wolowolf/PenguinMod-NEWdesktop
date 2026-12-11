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

### Session 450 — Joined tile shapes (2026-12-11)
- Asked: join neighbouring solid tiles into one hitbox (e.g. an L of 3 tiles), shaped tiles only where a side lies flat against another (a half-square triangle on a square).
- Changed: section 433 (Render 4a94a0f, VM 6c2e228): per chunk, plain squares as boxes, shaped tiles joined with neighbours sharing a whole side while the result has no inward corner (an L becomes 2 boxes); touching and "move out of" use them, rebuilt only for a changed chunk. To reverse: revert both fork commits + upstream.json.
- Verified: test app: row of 10 = 1 box, L = 2, 3×3 = 1, square+triangle = 1 slope, triangle with hypotenuse against a square = 2; solid off/on and removed shapes rebuild; touching answers equal to per-tile in 6,000 random cases, 1.5-2.5× faster; moved-out sprites still inside 73 → 19 of 877 (worst 0.94 → 0.23); chunk rebuild 0.08-0.17 ms (floor, full), 2 ms random noise; block-eq auto: 1,348 blocks same in every mode, page 532 same (Canvas Effects canvas-size noise only) · Not verified: animated tiles with shapes, very large maps
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
