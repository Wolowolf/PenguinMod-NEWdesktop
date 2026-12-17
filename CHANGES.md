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

### Session 487 — Duplicate merge part 4: Sharktilities vs Events/Operators Expansion (2026-12-17)
- Asked: merge Sharktilities "when [] is changed" + "old value" into Events Expansion's, "type string" (|| / ??) into Operators Expansion's "or else".
- Changed: section 470 — Sharktilities' 4 blocks deleted (VM + gallery file + inventories); Operators Expansion "or else" is now "[a] [|| / ??] [b]" (menu; modular symbols | and ?; "??" = null/undefined/"null"/"undefined"). To reverse: revert the VM and gallery commits + upstream.json.
- Verified: test app: single block interpreted and compiled for all || / ?? cases, modular chains (mixed symbols, 0, 1, 4 inputs) interpreted and compiled, block renders with menu, Sharktilities loads without the blocks; equality test: 1217 + 472 blocks identical in every mode, differences only known noise (shovel canvas effects) and Sharktilities test inputs shifted by the removed blocks · Not verified: words-mode display of the new menu; Events Expansion old value on a project saved with Sharktilities' blocks (not taken into account).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
