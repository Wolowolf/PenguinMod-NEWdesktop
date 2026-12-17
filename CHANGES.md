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

### Session 477 — Motion and looks duplicates merged: direction/distance, costume info, layers (2026-12-17)
- Asked: merge duplicate direction/distance, costume info and layer blocks after reading their code (part 2 of 4; Sharktilities and Resolution/3D Math run as separate tweaks).
- Changed: section 460 (VM, Blocks, GUI): removed Motion Expansion "direction to x y" / "distance from x y", Looks+ "set layer # of", "layer # of", "[attribute] of [costume]"; added "layer" to "set [ ] of [sprite] to" and "file format" to "[ ] of costume"; Layer Control kept (pen, video, backdrop, 3D layers), its moves now also update the scripts' run order. To reverse: revert the fork commits + upstream.json.
- Verified: test app, interpreter and compiler: set [layer] of Sprite3 to 1 moves it to 1 and the run order, [layer] of gives 1, file format svg, drawing mode still Vector, stage ignored; removed opcodes gone, palettes intact; Layer Control move updates the run order; inventory 92/92, engine contacts ok; block-eq: new vs old 0 of 1,293 blocks differ, page test 502 of 504 (Canvas Effects set border, as in 459) · Not verified: real projects using the removed blocks
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
