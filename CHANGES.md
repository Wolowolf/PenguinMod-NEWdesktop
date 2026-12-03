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

### Session 390 — One hitbox system for touching (2026-12-03)
- Asked: keep Box2D, make one hitbox system that core "touching" uses, remove the overlapping collision extensions; the user added hitboxes per costume (editor in its own tweak) and a "distance to [sprite]'s hitbox" block.
- Changed: section 373 (Render, VM, Blocks, GUI, SharkPool and TurboWarp galleries): sprites touch by each costume's hitbox shapes or else its outline; 6 new Sensing blocks (touching x y, touching rectangle, distance to hitbox, side touching, move out of, hitbox on/off); Rigidbodies, Lazy Collisions, HyperSense's 2 and Motion Expansion's 2 touching blocks removed; "ID of clone with variable" moved into Clones+. To reverse: revert the 6 fork commits and this PR.
- Verified: test app, compiled and interpreted identical: 15 block answers (touching, distance, side, move out, hitbox off/on, edge), custom box saved and loaded, clones share it, Clones+ block; inventory and engine-contacts tests; equality test 1,292 blocks, new vs old/interp equal except the known Tween and SPtempVars plus video sensing (now gets live camera frames) and a Sensing Expansion key-held time counter, neither using touching; page test 534 blocks, 0 differences · Not verified: the costume editor's Hitbox mode (next tweak), camera-moved sprites with "move out of".
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
