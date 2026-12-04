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

### Session 400 — Automatic hitbox: cheapest shapes per level, thorough fit in workers (2026-12-04)
- Asked: an automatic hitbox generator as good as possible (any algorithm, all CPU), the slider from tight to cheap, for bitmaps, vectors, small and large costumes.
- Changed: section 383 (Render, VM, Paint, GUI): new search (cost + price x error, every level picks from all sets found), thorough fit in up to 8 workers saved in the costume, quick fit 400 cells in games without one; slider Tight .. Cheap (levels 1..20, default 8); faster touching test; own hitboxes kept when a costume changes between vector and bitmap. To reverse: revert the 4 fork commits and this PR.
- Verified: penguin fit in ~1.5 s (10 sets, 1..5 shapes), 480x360 bitmap ~8 s; save/load keeps the fit, a new picture is refitted; undo of the slider; touching near/far; equality test 0 differences (3 noisy blocks rerun identical) · Not verified: projects with hundreds of costumes; how the fits feel in real games.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
