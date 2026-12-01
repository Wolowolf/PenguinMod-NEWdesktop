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

### Session 366 — Hat checks and core blocks off the compatibility layer (2026-12-01)
- Asked: items 5 and 6 of the call audit: hats and dynamic extension blocks still on the compatibility layer; whether every core block is inline; cautiously, with stress speed tests.
- Changed: VM sections 348 (extension hat checks are guarded direct calls) and 349 (core "when <>" inline, "when timer/loudness >" direct call). Dynamic blocks: none ship, nothing changed. Core audit: 18 of 210 core blocks stay on the layer on purpose (wait, start/stop scripts, need the page). Local: bench project 122, core-compat-audit.mjs, oddhats-check.mjs, --set for the hat checks. To reverse: revert the two VM commits.
- Verified: hat checks (edge, extension, level, odd inputs) identical new / old / interpreted; verify-compiler ok except ceq-projects (differences only in hat scripts, by design; known freeze at projects 37-39, rest rerun clean); block-eq 0 differ; core-eq unchanged. Speed: project 11 -12.7%, every-frame hats 15/16/122 -12/-11/-8%, ScratchBench no change · Not verified: nothing open.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
