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

### Session 468 — Compacted blocks merge and keep their connections (2026-12-16)
- Asked: " ⟦" never ends a line (stays with its block and the first block inside), " ⟧" stays with the block before it; compact block and compact script work the same way, Compact All = compacting every script, compacted blocks keep their top/bottom connections; touching compacted blocks become one resizable black block; menu names Compact, Compact In, Compact Script, Unpack, Unpack Script, Compact All, Unpack All.
- Changed: section 451 (GUI 69ab512, src/lib/pm-collapse.js). To reverse: revert the fork commit + upstream.json.
- Verified: test app: Compact Script / Compact In / Compact All / two single Compacts all give one merged block; real drag drops a block under it (joins the last block), nothing can be dropped between its parts; cap at the end = flat bottom; delete, undo/redo, save + reload, double-click, Ctrl+click, nested C blocks; wrap lines as asked; 300-block script: Compact All 0.3 s, Unpack All 0.85 s, load 0.5 s · Not verified: real right-click menu clicks (menus called directly)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
