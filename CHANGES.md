# CHANGES.md — open points and the last session

Printed by `tweak.mjs start`; kept short on purpose. Grep-only: `docs/STATE.md` (current state of the app, build, releases and tools), `docs/CHANGES-archive.md` (every session in full, newest first), the other docs listed in `CLAUDE.md`.

## Open points

- **Not verified yet:**
  - The updater's window and its downloads from a real release while installing a new offline library or packager Electron (its install steps are checked by the local `updater-check.cjs`, Session 116; an update itself worked end to end in Session 30).
  - Opening a `.2DC` by double-click (the test app cannot be started by Windows with a file; a second start of the test app with a file opens it in a new window, Session 235; a saved file's bytes loaded in a fresh app keep the category order, Session 116).
- **For later:** pictures for sprite, costume, backdrop, clone, effect and touching in blocks, when these symbols are reworked (e.g. a new default sprite instead of the penguin): `docs/COMPACT-SHORT-FORMS.md` "For later".
- **Ideas offered, not applied** (offer when relevant):
  - Make the stage's WebGL context after the rest of the first render: at most ~700 ms off the editor's start (`docs/BENCH-BASELINE.md` "Start-up").
  - Code area (Sessions 329, 349, `docs/BENCH-BASELINE.md` "Code-area drawing"): zooming lays out all visible text again. A Canvas 2D drawing of blocks was planned (Session 329 archive: inventory, architecture, 10 steps) and set aside for culling. Tried and dropped (Session 351, `docs/BENCH-BASELINE.md` "Round pills as rects, light fields"): round pills as `<rect rx>` (slower on the main thread), light number/text fields (about 5 % of load at most).
  - Loading like a game engine: "load on first use" is done (sections 162, 164, 165). Not chosen so far: scenes, asset groups, sprites on demand, streaming.

## Last session (written by `tweak.mjs finish`; the full entry is at the top of the archive)

### Session 506 — A project load that hangs no longer blocks later ones (2026-12-23)
- Asked: a load that neither finishes nor fails blocked every later load until a restart (gap in section 227).
- Changed: section 488 (VM 573071c, GUI 4307468): the newest load wins, the older one is cancelled and thrown away; no time limit. New button "Cancel and Open a New Project" on the loading screen after 5 s. To reverse: revert both fork commits + upstream.json.
- Fixed on the way: a late-registering extension that fails made the load wait forever; a file that failed to open became the Save target of the project still open and cleared its "unsaved changes"; a load that failed late left an empty editor.
- Verified: hang reproduced on the old build, gone now (picture, sound, font, extension, decoding); section 227 cases; start, restore point, 106 MB project, packaged game, equality test · Not verified: how often a real load hangs
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
