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

### Session 467 — −/+ on block edges, no Expand/Contract (2026-12-16)
- Asked: no padding beside −/+ at the start or end of any block (the − of a round block should look rounded); remove right-click Expand/Contract.
- Changed: section 450 (Blocks 6feb9ed, GUI efcb5ac): one-row round/hexagonal reporters lose the padding beside an edge −/+; the button outline stops where the round/pointed edge starts; outlines are hairlines; Expand/Contract menu entries and the code only they used removed. To reverse: revert both fork commits + upstream.json.
- Verified: test app: math (round), compare and and/or (hexagonal) start flush with −; test blocks with −/+ at the right end and at both ends; outline sides 1 px at scale 1.4, zoom 0.93 and 1.5; real clicks on − (also in the curved half) and + work; drag from − moves the block; right-click menu: Duplicate, Add Comment, Collapse Block, Copy as Text, Delete Block · Not verified: no shipped block has −/+ at its right end (checked with a test block only)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
