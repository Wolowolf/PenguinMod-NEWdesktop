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

### Session 442 — Tilemaps solid tiles and move out of the map (2026-12-10)
- Asked (from the Tilemaps batch): solid tiles and "move out of the map", Pathfinding and Rays on solid tiles instead of the tile list, the 200 x 200 map vs clones benchmark.
- Changed: section 425 (VM 3e0fd90, Render 6a0ebc9): 5 Tilemaps blocks (move out of / side of tilemap, make tile / all tiles solid or not, tile solid?); touching the map, rays, move out and Pathfinding see only solid tiles (all solid by default); Pathfinding's "blocking tiles" input removed; Sensing's move out of / side of now right under a zoomed or turned camera (bug). Bench projects 126/127. To reverse: revert the 2 fork commits + upstream.json.
- Verified: test app: push out of floor/wall/inner corner exact (seams don't catch), non-solid tile not touched/pushed/hit by rays but "touching tile" still true, Pathfinding blocks only solid, camera zoom 2 + turn 30 exact, save + reload keeps solid tiles; bench: tilemap 60 FPS (limit, 0.06 ms work) vs 40,000 clones 27.7 FPS; equality test: new vs old only known noise · Not verified: a real phone GPU
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
