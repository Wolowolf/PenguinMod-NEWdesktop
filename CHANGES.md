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

### Session 469 — Tighter fields, corner menu arrow, square tick and cross (2026-12-16)
- Asked: less space left/right of the text in every kind of field; menu arrow kept but as a triangle in the bottom-right corner; square minimal tick and cross in Boolean fields, also in compacted blocks; Boolean fields as wide as empty text/number fields.
- Changed: section 452 (Blocks 08d821a, GUI f710331). To reverse: revert both fork commits + upstream.json.
- Verified: test app: go to (position), and (tick/cross), letter (empty) of (apple), set (color) effect, set (my variable): text 2 px from square edges, Boolean and empty fields all 24 px, arrow flush in the corner after value changes, text dropdown arrow in its corner, compacted "and" shows the square symbols, fixed-menu outline 1 px on every side at 1.4 (checked by eye; outline-sides.mjs counts the background 2 px under the box as the bottom side) · Not verified: a round or hexagonal shadow menu (none in the core blocks; drawn square by section 449's input-shape rule in my test)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
