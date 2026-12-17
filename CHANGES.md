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

### Session 482 — Boxed Physics objects from hitbox shapes (2026-12-17)
- Asked: build Box2D bodies from the costume hitbox shapes (boxes, circles, pills, polygons, section 376) instead of tracing the costume again; remove its own tracing; impacts agree with hitbox touching; extension check and equality test.
- Changed: section 465 (Render, VM): Drawable.pmHitShapes shared, renderer.pmHitboxBodyShapes / pmShapesTouch; Box2D "define shape as this sprite's hitbox" makes one fixture per hitbox shape (pill = 2 circles + box), hull/edge tracing removed, impacts and touching found after each step by the hitbox test. To reverse: revert the 2 fork commits + upstream.json.
- Verified: bench/box2d-hitbox-check.mjs: shapes probed point by point (size 150, mirrored, stretched, hitbox off, other define blocks), 2400 steps of two falling objects: physics touching = hitbox touching every step; block-eq auto s465: 0 blocks differ new vs old; page test only definePoly finishing in the same frame (no longer async) + known flakes (canvas effects border, Scenes/Sound Waves chain broadcast) · Not verified: packaged games on other platforms, speed benchmark
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
