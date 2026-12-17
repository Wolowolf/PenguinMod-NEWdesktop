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

### Session 475 — Music, Printing, Tile Grids, itch.io, redirect and easter eggs removed (2026-12-17)
- Asked: delete Music, Printing, Tile Grids, itch.io, Network's redirect block and the your_mom / other easter-egg blocks completely.
- Changed: section 458 (GUI, VM, Blocks, Packager, TurboWarp and PenguinMod galleries): extensions, tiles, gallery files, texts, translations, inventories; Scratch.redirect API and its permission window; stage tempo; April fools texts; the packager builds one scaffolding (the full/min split existed only for Music's sounds). To reverse: revert the fork commits + upstream.json.
- Verified: test app: the 4 IDs are no longer built in (87 left), Network has no redirect block, a saved stage has no tempo, the library shows none of the four; a packaged HTML game (22 gallery extensions, 57 blocks) gives the same answers as the editor; type fuzz 3/3 ok, regress only the Music test project newly fails (expected), block-eq: modes equal except known flaky ones · Not verified: the gallery tiles in the test app (no galleries there)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
