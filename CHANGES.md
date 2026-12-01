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

### Session 363 — Sprite eye in the corner, folder eye, folder colours, drop into folders (2026-12-01)
- Asked: eye at each sprite tile's top left so the name spans the width; a folder's eye hides/shows all its sprites (mixed: hide first); right-click a folder to set a colour with the built-in picker; slide sprites into folders instead of the folder moving away.
- Changed: section 352 (GUI sprite tile + folders addon, VM save/load of folderColors). Also fixed: renaming a sprite in a folder through its name box took it out of the folder; a folder's name box now renames the folder. To reverse: revert both fork commits and `upstream.json`.
- Verified (test app): eye in the corner, name box full width; folder eye mixed -> all hidden -> all shown; colour via menu + picker input shows at once, saved and loaded, reset works, new project empty; folder and sprite name boxes; real mouse drag onto a folder puts the sprite at its end, folder dragged on a sprite still reorders; focus outline 1 px on all sides at scale 1.4; `block-eq auto s363`: only the known Tween/SPtempVars differences · Not verified: the native colour dialog itself (hidden desktop), page zoom (no zoom control in the test harness), costume/sound folder drops (same code path).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
