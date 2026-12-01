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

### Session 365 — Fastest plain calls: Tune Shark runs, two more plain blocks (2026-12-01)
- Asked: check the 26 run-ending plain blocks the call audit never called; make guarded blocks plain where provably identical, with stress speed tests.
- Changed: VM sections 346 (Tune Shark 3's 26 blocks left setup-state-blocks.json, 30 -> 4) and 347 (Sharktilities "old value", Tween "tween value" plain). Local: block-eq tests Tune Shark with an imported sound, call-audit lists _pushThread apart (1b), bench projects 120/121, project 51 fixed (it froze the app). To reverse: revert the two VM commits.
- Verified: inventory unit test; block-eq auto (new = old, only known tweenVal new-vs-interp) and Tune Shark 36 blocks identical in every mode, 0 setup-audit failures; call audit group 1 empty; project 121 work 20.6 -> 15.9 ms (UNRELIABLE: busy PC), 120 and 51 no real change · Not verified: no other guarded block can move (all start hats, stop threads, wait or switch costumes).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
