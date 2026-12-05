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

### Session 408 — App settings cleanup (2026-12-05)
- Asked: delete Editor Animations; trim options and set new defaults for block palette, single/modular, block shape, nested colors, theme colors, app font, custom styles, new sprite position, reshape handles; remove theme/beta badges; fix descriptions.
- Changed: section 391 (GUI). Speeds were Quick 0.2 s, Default 0.3 s, Slow 0.5 s, now 1X 0.6 s, 2X 0.3 s, 3X 0.2 s, Instant (default). To reverse: revert the GUI fork commit and this PR.
- Verified in the test app: palette hover and click modes, 1X timing, lock, single/modular filter, 50 % blocks, nested shading, live changes from the settings page, clamping, new sprite to x/y, reshape handles 8 and 20 px, settings page layout · Not verified: app font choices after the shared list, light theme look, costume reshape clicking at 20 px
- Open: reshape click area stays about 6 px around a point however large the handle is.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
