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

### Session 448 — Tile maps by tile shapes (2026-12-11)
- Asked: tile maps touch by squares, plus per-tile hitbox shapes from the tileset costume (slopes), in one tweak; remove the pixel touching loop.
- Changed: section 431 (Render 95feb9b): touching, tiles touched, push and rays use each tile's shapes (tileset costume's own hitbox shapes inside its cell, turned with the tile; else the whole square); all pixel touching removed. To reverse: revert the fork commit + upstream.json.
- Verified: test app: squares (touching, ray 24, push out through the open side), a triangle hitbox on the tileset makes tile 1 a slope (empty corner not touched, ray hits the slope at 50 with a 45° normal, push perpendicular to it), flipped tile mirrors it, plain tile 2 stays square, sprite touches/point/tiles/push through the renderer; block-eq auto: 1,347 blocks same in every mode (only camera "video on?" differed between modes: camera state), page test 533 same · Not verified: speed with very large sprites over many tiles, Tiled imports with turned tiles at other sizes
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
