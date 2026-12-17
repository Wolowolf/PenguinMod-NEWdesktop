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

### Session 485 — Run order of scripts and order number on hats (2026-12-17)
- Asked: scripts start by priority, y, x, id; show the order on each hat; priority editable.
- Changed: section 468 — VM Blocks.getScripts sorted + cached (priority on the hat, saved in sb3/XML), GUI src/lib/pm-run-order.js (number under each hat's peak, click to set priority). Rule added to CLAUDE.md + docs/PROCEDURES.md: every test runs inside a 2× time limit. To reverse: revert both fork commits + upstream.json.
- Verified: test app: order d,a,c,b,e for priorities -5,-2,0,0,3 with y/x ties; prompt sets priority, undo/redo, saved JSON keeps it, numbers return after the sprite reloads; number only at scale 1.4 and zoom 0.93; equality test: 472 of 474 blocks identical, the rest is noise that also shows without this change (theshovelcanvaseffects canvas size differs between modes and runs; SPscenes/SPsoundWaves old-mode differences are already in the s465 reference run, new vs old there); sort of 10,000 scripts 5 ms once per change, cached 0.0002 ms; bench project 36 work ms before 2.66 2.56 2.70 / after 2.56 2.35 2.44 (PC busy: unreliable, no slowdown seen). bench.mjs hang (also without this change): a call made while the page reloads got no answer, so it waited for ever; every bench.mjs call now has a time limit (fixed, 3 runs of project 36 finish) · Not verified: project 37 (106 MB: loading takes over 180 s, also before this change), projects with several sprites.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
