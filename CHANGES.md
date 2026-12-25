# CHANGES.md — open points and the last session

Printed by `tweak.mjs start`; kept short on purpose. Grep-only: `docs/STATE.md` (current state of the app, build, releases and tools), `docs/CHANGES-archive.md` (every session in full, newest first), the other docs listed in `CLAUDE.md`.

## Open points

- **Not verified yet:**
  - The updater's window and its downloads from a real release while installing a new offline library or packager Electron (its install steps are checked by the local `updater-check.cjs`, Session 116; an update itself worked end to end in Session 30).
  - Opening a `.2DC` by double-click (the test app cannot be started by Windows with a file; a second start of the test app with a file opens it in a new window, Session 235; a saved file's bytes loaded in a fresh app keep the category order, Session 116).
- **For later:** pictures for sprite, costume, backdrop, clone, effect and touching in blocks, when these symbols are reworked (e.g. a new default sprite instead of the penguin): `docs/COMPACT-SHORT-FORMS.md` "For later".
- **Ideas offered, not applied** (offer when relevant; all planned work and ideas, these too, are in the roadmap sheet: `docs/PROCEDURES.md` "Engine Roadmap"):
  - Make the stage's WebGL context after the rest of the first render: at most ~700 ms off the editor's start (`docs/BENCH-BASELINE.md` "Start-up").
  - Code area (Sessions 329, 349, `docs/BENCH-BASELINE.md` "Code-area drawing"): zooming lays out all visible text again. A Canvas 2D drawing of blocks was planned (Session 329 archive: inventory, architecture, 10 steps) and set aside for culling. Tried and dropped (Session 351, `docs/BENCH-BASELINE.md` "Round pills as rects, light fields"): round pills as `<rect rx>` (slower on the main thread), light number/text fields (about 5 % of load at most).
  - Loading like a game engine: "load on first use" is done (sections 162, 164, 165). Not chosen so far: scenes, asset groups, sprites on demand, streaming.

## Last session (written by `tweak.mjs finish`; the full entry is at the top of the archive)

### Session 530 (section 510): online and website parts removed
- Step 2 of 5 of the leftovers request. Removed: cloud variables, accounts, sharing, remixing, telemetry, username window, player/embed/playground/fullscreen/contact/privacy/terms/wait/rating/vote pages, service worker, the empty tutorials. "☁ name" is an ordinary variable. CloudLink stays.
- New: Settings menu > Credits; the credits page has no internet pictures any more and follows the theme.
- Fixed: a project opened from Explorer got 60 FPS and 1920x1080 when it had no own settings (Scratch defaults now).
- Notes that were wrong: there is no username block; the username window could not be opened; the online saving code never ran.
- New check: `bench\ui-smoke.mjs` (19 everyday actions, 30 s).
- Next: step 3 (old formats, packager targets), 4 (name "2D Cure"), 5 (search and docs).
Result after build: assumed working.

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
