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

### Session 449 — Notches at the left edge (2026-12-11)
- Asked: move every block's notch and bump to the left edge, text right after it, shorter blocks; a setting to choose a right-angle triangle (right angle top left or top right) or a narrower, deeper V.
- Changed: section 432 (Blocks 3776d5e, GUI f82e68f): Block shape and text addon setting "Block notch shape" (Cut corner default, Sawtooth, Narrow V); notches at x 0, text after them, stack blocks 20 instead of 24 tall at default padding. To reverse: revert both fork commits + upstream.json.
- Verified: test app, all three shapes: block paths (cut corner starts at (0,8), 2 points per edge), screenshots of stacks, if-else, forever, switch/case, flyout; snapping a block under another works; collapsing works; 100 % padding draws right; a gap under the last block in a C mouth (cut corner) found and fixed · Not verified: right-to-left languages, changing the setting live in the addon settings window (tested by reload)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
