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

### Session 375 — Running, waiting and error colours on sprite tiles and script bars (2026-12-02)
- Asked: sprite tile border green while a script runs, yellow ring just inside while one waits (both at once), red over both after an error until the scripts change or a reset; the bar left of scripts shares the colours, one state at a time; every state at least 0.2 s.
- Changed: section 360 (VM, GUI) — engine sends per-sprite and per-script running/waiting changes; new lib/pm-script-activity.js draws rings and bars. To reverse: revert both fork commits and upstream.json.
- Verified (test app): running / waiting / both / error / never-firing hat on 6 sprites, compiled and interpreted; script bars green, yellow, red; short script lit 207 ms, a re-run gets its own 0.2 s; clones light their sprite; error kept across sprite switches and dragging, cleared by an edit, stop, green flag; rings 2/2/2/2 px at scale 1.4, zoom 0.93 and 3 px at 1.1; 12 us per frame with 602 scripts; compiler proofs passed.
- Result after build: assumed working.

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
