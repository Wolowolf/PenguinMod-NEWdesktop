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

### Session 436 — Tilemaps extension (2026-12-10)
- Asked: "a fully fledged extension to have native tilemap drawn in chunks (one draw per chunk, tiles looked up on the graphics card)".
- Changed: section 419 (VM 1eb96c4, Render b4f6554, GUI 30ae957): new built-in extension Tilemaps (34 blocks); the renderer draws each map with one draw per 32x32 chunk on screen, tiles looked up in the shader from a costume's skin; maps touch by pixels, follow the camera, saved with the project. To reverse: revert the three fork commits + upstream.json.
- Verified: test app: GPU pixels = CPU lookup (80 points, all 8 turns), no seams at fractional sizes/positions (1,165 px), touching map/tile and cache, ghost/brightness, layers, camera, compiled script, save + reload, renamed/deleted costume, SVG tileset; 4M-tile map: 16 chunks on screen 0.3 ms per draw, 4,096 chunks 6.7 ms; inventory test; equality test: new vs old 0 differ · Not verified: a real mobile GPU
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
