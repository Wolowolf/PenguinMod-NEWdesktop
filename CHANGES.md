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

### Session 364 — Window buttons in every window (2026-12-01)
- Asked: check close/minimise/full screen buttons in every menu; fix the full-screen stage overlap, the double buttons in addon settings, the double buttons and overlap in the packager.
- Changed: section 353, `app/preload.js`, `app/electron-main.js`: buttons hidden while the stage is full screen; addon settings and packager windows lose Windows' title bar; buttons in the addon header and in a bar of their own above the packager page. To reverse: git revert the merge.
- Verified (test app): full-screen stage (also player-only) shows only the stage's buttons, back after leaving; addon settings and packager open without title bar (page 800x600 instead of 790x573), one set of buttons, addon header and packager bar without overlap, packager page and scroll bar below the bar; packager full screen on/off and close, addon close work; library modals unchanged; packager Preview keeps Windows' title bar only · Not verified: dragging the windows by header/bar (hidden desktop, no real mouse drag of a window), other websites opened in a window (logic only).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
