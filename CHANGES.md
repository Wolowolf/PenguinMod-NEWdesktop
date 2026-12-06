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

### Session 417 — Rename custom block and variable names in protected exports (2026-12-06)
- Asked: add renaming of custom block and variable names to "Protect project", reworking My Blocks Plus / the "of" block so names aren't looked up by name.
- Changed: section 400 (Packager) — with "Protect project" on, the export's custom block, argument and variable / list names become meaningless (src/packager/rename-names.js, run before scrambling). No VM change: the engine still looks up by name, but every stored copy of a name is renamed by one map, so same-named things get the same new name and every lookup (My Blocks Plus by proccode, "of" by property, argument reporters) still resolves. Kept: names players see, cloud variables, engine-reserved names; a project is left unrenamed when a block builds a variable name while running. To reverse: revert this PR.
- Verified: 48 projects (46 bench + 2 built, incl. a global MBP block on a sprite-local and a stage variable, "of" with a fixed and a computed sprite, recursion, set/current PARAM, a monitor, a cloud var) each run identically to the untouched one in a fresh page with a fixed clock + seeded random (bench\protect-study.mjs --rename). A protected HTML export built in the real packager with no readable project. Fixed on the way: MBP's saved data was keyed by the base proccode but blocks used the full proccode — broke global blocks; now all agree. · Not verified: CI build/installer
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
