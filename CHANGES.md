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

### Session 517 — Warp timer: custom blocks that call custom blocks with loops (2026-12-23)
- Asked (by the session that started this one, after your yes): with the warp timer on, make loops fast that call custom blocks with loops of their own; same results, pauses and Stop as before; check late pauses with growing numbers.
- Changed: section 499 (VM 9fee248). To reverse: revert the VM commit and this pull request.
- Result: such code runs 2.8 times as fast (average of 10 small cases in the app; about two thirds of the speed without the timer, before one quarter). Everything else about the same. Three mistakes of section 496 fixed: scripts whose loops always end by "return" never paused (frozen editor), a "repeat" after comparing very long texts could run too often, a number growing very long delayed the pause to 2.8 s.
- Verified: pauses at chosen moments compared with the old engine in 62,500 random projects, 43 endless or heavy scripts in the app (longest frame 563 ms, Stop works), verify-compiler, the same code with the timer off · Not verified: a large real project with many nested custom blocks (none in the test folder)
- Noticed, not changed: "add (custom block) to list" is lost when that custom block empties the same list (as before, timer on or off).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
