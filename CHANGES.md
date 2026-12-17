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

### Session 478 — Resolution into Runtime Options, 3D Math camera and sprite 3D removed (2026-12-17)
- Asked: move Resolution's useful blocks into Runtime Options and delete Resolution; delete 3D Math's camera and sprite 3D blocks, keep its vector and quaternion maths (part 4 of 4; verdicts from the code).
- Changed: section 461 (VM, GUI, PenguinMod gallery): Runtime Options gains "window size" in "when [ ] changed", "suggested stage [width/height]", "device pixel ratio"; Resolution removed (its edge/anchor position blocks were sums of their own inputs); 3D Math loses camera, fov, sprite 3D, "projected from camera", "behind camera?", Pen+ 3D triangles (fov fixed at 300). To reverse: revert the fork commits + upstream.json.
- Verified: test app, compiler and interpreter: suggested 495 x 360 for a 1100 x 800 window, 360 x 720 portrait, 360 x 360 for a 0 x 0 window, pixel ratio 1.4, window resize hat ran twice for 2 resizes, projected [10,20,100] from origin = [30,60], magnitude/quaternion rotate unchanged; Resolution refused as unknown; 3D Math 51 blocks, none of the removed; block-eq: new vs old 0 of 1,263 blocks differ, page test 502 of 503 (Canvas Effects canvas, as in 459/460); 8 bench projects rebuilt without the removed blocks · Not verified: a real window resize on Android/Mac/Linux
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
