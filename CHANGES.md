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

### Session 402 — Faster touching for circles and pills, hitbox cost score (2026-12-04)
- Asked: make circles and pills as cheap to test as boxes (fast paths for every pair kind), then show each hitbox's cost (1 = simplest shape, 2 decimals) for drawn and automatic hitboxes.
- Changed: section 385 (Render, Paint, GUI): one-pass shapesTouch for rounded pairs (same answers), new measured costs (circle 1.58, pill 1.75, polygon 1.28 + 0.075/corner, box = polygon of 4), "Cost n.nn" beside the slider in hitbox mode. To reverse: revert the 3 fork commits and this PR.
- Verified: 2,000,000 random pairs same answer as before; touching pairs with circles/pills 2-6x faster, near misses as fast or faster; hand-made penguin hitbox shows Cost 12.13 (checked by hand), automatic Tight 6.77 (now with a circle head); equality test (touching/hitbox blocks) 0 differences · Not verified: how the fits change for other costumes.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
