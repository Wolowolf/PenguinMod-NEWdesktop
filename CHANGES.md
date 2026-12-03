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

### Session 392 — Folder tiles: bar controls, growing grid, script hairlines (2026-12-04)
- Asked: folders without sidebar, bar = eye, speaker (mutes all sprites in the folder), name; picture grid that grows with the item count (2, 2x2, 3x2, 3x3, "..." past 9); a hairline in the three script colours on each cell's left edge, the "..." one for the hidden sprites.
- Changed: section 375, GUI sprite-selector-item (jsx, css), container, lib/pm-script-activity.js, folders addon. To reverse: revert the fork commit and this PR.
- Verified: test app with folders of 1, 4, 6, 12 sprites: grids 2 / 2x2 / 3x2 / 3x3 with "...", hairlines lit per cell and on "..." for a hidden sprite; folder speaker mutes all, unmutes all, mutes all again when one was muted; folder eye; opened folder; costume folder grid (no hairlines); folder drag without errors; hairline 1 screen px at scale 1.4. · Not verified: hairline at other real zooms (emulated scales blur the screenshot itself, a plain control bar too).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
