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

### Session 480 — Animation system replaces Animations, Spritesheeter, GIF frame import (2026-12-17)
- Asked: one game-engine-style animation system (named animations of costume frames, fps, loop/once/ping-pong, play/stop/frame/"when finished"); sheet cutting and GIF import in the costume editor; keep GIF export; delete what it replaces.
- Changed: section 463 (VM, GUI, SharkPool + PenguinMod galleries): new Animation extension (21 blocks); costume tab "Import Sprite Sheet" (grid or atlas: TexturePacker/Aseprite JSON, XML); GIF uploads become costumes + animation; SharkPool Animations, Spritesheeter, GIF Manager's frame blocks removed. Bugs fixed: GIF as sprite made one sprite per frame; sprite files lost per-sprite extension data. To reverse: revert the fork commits + upstream.json.
- Verified: test app 69 checks (blocks compiled and interpreted, hat, clones, save/load, duplicate, sprite file, GIF/sheet/atlas import), state snapshots 13, inventory + contacts tests, block-eq (only known flakes), dialog lines 1 px at scale 1.4 · Not verified: line thickness at other scales (emulated-scale screenshots blur all lines, also existing ones), packaged games on Android/Mac/Linux
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
