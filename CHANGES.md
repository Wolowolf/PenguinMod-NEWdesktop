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

### Session 443 — Tilemaps loads Tiled maps (2026-12-10)
- Asked (Tilemaps batch): load maps made in Tiled (JSON map format), finite and infinite, flips, several tilesets, a solid property; bad input fails quietly; large maps fast.
- Changed: section 426 (VM 622dbed, GUI 700e765): "load Tiled map … layer … tileset … into … at column … row" (CSV, base64, zlib, gzip; not zstd) and "… of Tiled map" (layer names, tileset names, width, height, tile width, tile height). The layer replaces the map's tiles; Tiled flips become turns; a "solid" tile property sets solid tiles. To reverse: revert the 2 fork commits + upstream.json.
- Verified: test app: all 8 flip combinations drawn as Tiled draws them (32 of 32 tile corners read back), zlib map loaded by a compiled green-flag script (tiles, position, solid, saved), 13 bad inputs change nothing; Node: finite, infinite (negative chunks), 2 tilesets, CSV/base64/zlib/gzip, 1000 x 1000 map in 12 ms; equality test new vs old: 0 differ · Not verified: a map exported by Tiled itself (hand-written JSON only)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
