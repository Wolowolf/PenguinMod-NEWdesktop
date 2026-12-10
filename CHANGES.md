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

### Session 439 — Hitbox box filters for the touching grid and hitbox blocks (2026-12-10)
- Asked: is the touching grid (section 190) still useful with hitboxes, can it be improved; then do points 1-3: box filters for push/distance, no pixel preparation for hitbox candidates, grid walk stopping at the first overlap.
- Changed: section 422 (Render a2f3a4d): see SECTIONS-details. Switch `pmNoHitboxBoxes` = earlier path. To reverse: revert the fork commit + upstream.json.
- Verified: new `hitbox-box-eq.mjs`: 1.25 M touching, 56 k distance, 58 k push answers vs the earlier path (6 projects + 1,500-step mutation test: move, hide, size, effects, hitbox off, layers, clones, private, offscreen): 0 differ. block-eq auto: 0 blocks differ (worker 1,345; page: only the known theshovelcanvaseffects flake). Bench (UNRELIABLE load, gains far above spread): 123 move-out swarm -73 %, 124 distance -41 %, 49 packed -38 %, 47 -27 %, 50 -25 %, 46/48 no real change · Not verified: real phone
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
