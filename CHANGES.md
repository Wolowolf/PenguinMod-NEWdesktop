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

### Session 381 — Error focus and red error comments (2026-12-03)
- Asked: the red script bar stays like the ring; a new error centres the code area on its script (at once, or when its sprite is selected); a red comment with useful information on the block responsible.
- Changed: section 365 (VM, GUI) — the engine says which block threw and whether a clone ran it; the editor centres on the script and puts a read-only red comment on that block (not saved). To reverse: revert both fork commits and upstream.json.
- Verified (test app): red bar kept after a real click and a real drag; comment on the throw block, on a failing compatibility-layer block, on the bottom of a 41-block script, on the hat when the block has the user's comment, "(in a clone)" for a clone, compiled and interpreted; centring at once and after a real tile click; not in the saved project, the sprite's comments or undo; edges 1 px on every side at zoom 0.675, 0.93, 1.17 (scale 1.4); compiler proofs passed.
- Result after build: assumed working.

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
