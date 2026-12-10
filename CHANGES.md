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

### Session 438 — Pathfinding extension (2026-12-10)
- Asked: roadmap idea "Native pathfinding": grid W x H, blocked cells and costs, A* (binary heap, typed arrays) in 4 or 8 directions, path length and points, grid from the tile map; check mazes and 256 x 256 time.
- Changed: section 421 (VM 73a87ab, GUI b26e51b): new built-in extension Pathfinding (12 blocks). Planning notes corrected: tile maps have no "solid" tiles (a block names which tile numbers block) and no size (the grid takes the used area and keeps the map's column/row numbers); the path is kept per sprite. To reverse: revert the two fork commits + upstream.json.
- Verified: Node: 2,000 searches on 400 random grids (walls, costs, 4/8 directions) vs a plain Dijkstra: 0 wrong (cost, valid steps, no corner cutting); edge cases right. Test app: compiled script 30x30 two-wall maze = Node result; tile map grid path right; 256 x 256 serpentine maze (32,896 points) 1.8 ms; equality test pmPathfinding new = old · Not verified: real phone
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
