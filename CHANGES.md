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

### Session 393 — Hitbox mode in the costume editor (2026-12-04)
- Asked: (second hitbox tweak) a Hitbox mode in the costume editor: faded costume, hitboxes on top, add box / circle / polygon, drag corners, move, delete, reset to automatic, several shapes, vector and bitmap, any zoom, undo.
- Changed: section 376, Paint (hitbox-shapes, hitbox-session, hitbox-mode overlay and tools, paint-editor container and component) and GUI paint-editor-wrapper. To reverse: revert the 2 fork commits and this PR.
- Verified: test app: drag-made box, move, corner resize, undo/redo by keys and buttons, delete, circle, concave L saved as 2 convex pieces (area kept), Escape/Enter for polygons, Automatic, Done and reopen, costume switching, vector and bitmap boxes aligned, edited hitbox changes "touching" (45: true, 55: false; automatic 55: true), saved in project JSON, paint tool keys blocked, no button on the stage; lines 1 screen px on every side at scale 1.4 and paint zooms 1.29 / 1.79 / fit · Not verified: touch input, right-to-left layout, the automatic outline of a hidden sprite (none drawn).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
