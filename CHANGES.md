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

### Session 447 — Clicks and dragging by hitbox (2026-12-11)
- Asked: clicks, dragging and "when this sprite clicked" by the hitbox system; decide box or no touching for pictures without a costume; rework or delete Pen Papers' touching blocks; remove the pixel loop if unused.
- Changed: section 430 (Render 228c434, VM 72a503e): pick by hitbox (topmost), sprite pictures that are not costumes touch by their box, pen layers/papers, bubbles, camera layer, extension layers touch nothing; camera motion/face blocks by hitbox; Pen Papers touching blocks deleted. Pixel loop kept for tile maps only. To reverse: revert both fork commits + upstream.json.
- Verified: test app: pick/"_pickTarget"/click hats hit the sprite inside its hitbox, stage at a transparent corner; ghost 100, hidden, hitbox off not picked; real drag moves the sprite only inside the hitbox; camera moved + zoom 200 still picks; pen skin worn by a sprite = box, pen layer drawable touches/picks nothing; video motion with fake frames; Pen Papers lists 9 blocks; block-eq auto: 1,348 blocks same in every mode; page test 532 same, 2 Canvas Effects blocks differ between modes (canvas size noise) · Not verified: real camera (motion, face), Lily Video and Iris text on sprites, touch screens
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
