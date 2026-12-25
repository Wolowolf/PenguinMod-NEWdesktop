# CHANGES.md — open points and the last session

Printed by `tweak.mjs start`; kept short on purpose. Grep-only: `docs/STATE.md` (current state of the app, build, releases and tools), `docs/CHANGES-archive.md` (every session in full, newest first), the other docs listed in `CLAUDE.md`.

## Open points

- **Not verified yet:**
  - The updater's window and its downloads from a real release while installing a new offline library or packager Electron (its install steps are checked by the local `updater-check.cjs`, Session 116; an update itself worked end to end in Session 30).
  - Opening a `.2DC` by double-click (the test app cannot be started by Windows with a file; a second start of the test app with a file opens it in a new window, Session 235; a saved file's bytes loaded in a fresh app keep the category order, Session 116).
- **For later:** pictures for sprite, costume, backdrop, clone, effect and touching in blocks, when these symbols are reworked (e.g. a new default sprite instead of the penguin): `docs/COMPACT-SHORT-FORMS.md` "For later".
- **Ideas offered, not applied** (offer when relevant; all planned work and ideas, these too, are in the roadmap sheet: `docs/PROCEDURES.md` "Engine Roadmap"):
  - Make the stage's WebGL context after the rest of the first render: at most ~700 ms off the editor's start (`docs/BENCH-BASELINE.md` "Start-up").
  - Code area (Sessions 329, 349, `docs/BENCH-BASELINE.md` "Code-area drawing"): zooming lays out all visible text again. A Canvas 2D drawing of blocks was planned (Session 329 archive: inventory, architecture, 10 steps) and set aside for culling. Tried and dropped (Session 351, `docs/BENCH-BASELINE.md` "Round pills as rects, light fields"): round pills as `<rect rx>` (slower on the main thread), light number/text fields (about 5 % of load at most).
  - Loading like a game engine: "load on first use" is done (sections 162, 164, 165). Not chosen so far: scenes, asset groups, sprites on demand, streaming.

## Last session (written by `tweak.mjs finish`; the full entry is at the top of the archive)

### Session 526 — Why a Windows game sometimes "did not open its page" (2026-12-25)
- Asked: find and fix the reason for the oddity of Sessions 523 and 524 (1 of 16 and 1 of 37 starts).
- Cause: the test scripts, not the games. A stopped game can take several seconds to end on a busy PC, the script waited only 0.8 s. The next game ran, but its debug port was still taken, so the script could not see its page.
- Changed (test folder only, no app change): `Stop-PMPrograms` in `hidden-desktop.ps1` waits until the program is gone and the port free; used by the five game and release start scripts and `run-local-test.ps1`. New `bench\game-start-check.ps1`. `pack-game.mjs` no longer stops when a file in `saved\` disappears while it looks.
- Verified: 8 failed starts provoked, all with the old game still there; same load after the fix 60 of 60 opened; 24 of 24 opened with a port of their own while the last game was still ending · Not verified: `rel-start.ps1`, `game-variant.ps1`, `pkgwin-check.ps1` were only checked for syntax
- Result after build: nothing to build

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
