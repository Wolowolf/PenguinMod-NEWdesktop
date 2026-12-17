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

### Session 473 — Off-screen culling: already in place, measured (2026-12-17)
- Asked: roadmap idea "Off-screen culling": sprites entirely outside the view are not drawn (needs "Real camera", Done in the tracker).
- Changed: nothing in the app. Culling already exists: PenguinMod's "Disable off-screen rendering" (RenderWebGL `_drawThese` + `Drawable.inViewport`, normal drawing only, sensing untouched), on by default since section 21, tested against the camera's world box since section 427. The planning notes assumed it had to be built.
- Verified: test app, 3000 clones of Sprite1: off-screen 0.14 ms per drawn frame with culling vs 0.58 ms without (about 4x less, small in absolute terms because batching, section 163, already made them cheap); on-screen 0.55 vs 0.60 ms (no cost); camera moved onto the clones: none culled, they show (centre pixel changes) · Not verified: packaged game (same VM option and renderer)
- Result after build: assumed working (docs only, nothing builds)

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
