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

### Session 466 — Collapse fixes (2026-12-16)
- Asked: an if/else made, compacted inside, collapsed, then "expanded" broke (summary over the block, extra "else if" rows each time); test every combination of collapse, compact and expand and fix everything.
- Changed: section 449 (GUI d3e273a, Blocks e2b3e61): no modular Expand/Contract menu entries on collapsed blocks (that was the "expand" used: it added branches); no leftover invisible handle after expanding (it blocked the + button); blocks changed while collapsed (custom block edited) stay folded; ✗/✓ for checkboxes in summaries; shadows drawn again when connected (new text inputs were round). To reverse: revert both fork commits + upstream.json.
- Verified: 17 scripted scenarios (nested C blocks, compact script/inside, Alt+C, delete/undo, copy-paste, sprite switch, rename, modular and custom blocks, undo/redo of everything) with a state check after every step: all clean; real clicks: collapsed menu has no Expand/Contract, handle click expands, + works right after · Not verified: real custom block editor dialog (its function was called directly)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
