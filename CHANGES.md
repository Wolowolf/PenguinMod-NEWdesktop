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

### Session 388 — True Fantom Math and Text in Operators Expansion, delta time and fps in Sensing (2026-12-03)
- Asked: move True Fantom Math (all blocks) and Text (split, repeat, reverse, trim, is case) into Operators Expansion, delete "case of", "to case", "glitch" and the two extensions; move Delta Time's blocks into core Sensing; check every unverified claim first.
- Changed: section 371 (GUI, VM, Blocks, Packager, TurboWarp gallery). Kept after checking (claims were wrong): "convert to case" (15 cases vs the built-in 2) and "case of" (no built-in equivalent), both moved. To reverse: revert the 5 fork commits and this PR.
- Verified: test app: the 16 moved blocks in Operators Expansion, the 3 extensions "Unknown extension", delta time / fps in the Sensing palette and right in compiled and interpreted scripts; inventory + engine-contacts tests pass; fuzz tests ok, equality test 0 differences in every mode; the VM regression set changed only for the 2 projects using section 370's removed blocks · Not verified: monitor labels in a packaged game.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
