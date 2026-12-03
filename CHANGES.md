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

### Session 389 — Tune Shark V3 merged into Sound Expanded (2026-12-03)
- Asked: merge Sound Expanded and Tune Shark 3 into one sound extension; first check that they really overlap. Checked: they did the same kinds of jobs on different sounds (Tune Shark kept its own copies played by Pizzicato), so the user chose to rebuild Tune Shark's features on the sprites' own sounds.
- Changed: section 372 (VM, GUI, SharkPool gallery): Sound Expanded has 32 blocks (per-sound pause, overlap, reverse, "when sound starts/stops", analysis, crop/join, 13 effects per sound); Tune Shark V3 removed. To reverse: revert the 3 fork commits and this PR.
- Verified: test app: every block run on a sprite sound (effects heard at the engine's input, pause/resume position and loop, reverse, overlap, reset, green flag reset, missing names), hats fire once per start/stop and not after the stop sign, palette shows 32 blocks, Tune Shark "Unknown extension"; inventory and engine-contacts tests; equality test for Sound Expanded's blocks · Not verified: how the effects sound by ear, a packaged game.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
