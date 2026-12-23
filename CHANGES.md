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

### Session 513 — Warp timer: loops pause outside of their rounds (2026-12-23)
- Asked (by the session that started this one): research and, if safe, build a better warp timer; results identical, never freeze, setting and 500 ms limit unchanged.
- Changed (VM, section 496): with the timer on, loops of core blocks are written as fast as with it off and only count their work; the pause sits outside of the loop. Bug fixed: with the timer off, other scripts saw old variable values while a loop around a "repeat until" with the timer block paused. To reverse: revert its VM commit.
- Verified: ScratchBench in the app 1.77 and 1.72 times with the timer on (0.53 → 0.91 of the speed without it), timer off the same code; same variables at every forced pause as the old code (about 30,000 random scripts); 25 endless scripts pause after 0.50 to 0.55 s and Stop ends them; regression set, block-eq 1,215 blocks the same · Not verified: nothing open; loops calling custom blocks with loops are not faster, compiling such loops takes 2 to 5 times as long (ms)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
