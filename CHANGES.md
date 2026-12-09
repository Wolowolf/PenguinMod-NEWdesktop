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

### Session 425 — Protected exports obfuscate their compiled code (2026-12-09)
- Asked: protected exports only. Parts 4-6 of "Protect project" (after section 406): move compiled-code strings into a table decoded once at load (not per frame); minify the code and shorten table keys/hat labels; inject decoy noise (unused variables, unreferenced broadcasts, dead functions).
- Changed: section 408 (Packager) — compiled-export.js obfuscate() rewrites the compiled table the export carries, no VM/compiler change (the engine runs it unchanged). Each script's strings move into a per-script array decoded once by an IIFE around the factory (per-frame code only indexes it); the debug self-source log is cut; code minified; block-id keys shortened, freezing the ids the game reads back; decoy vars/broadcasts/dead functions added. Local tools protect-study.mjs and protect-check.mjs updated. To reverse: revert the fork commit + upstream.json.
- Verified: protect-study --table on 59 bench projects (every mechanism) table==untouched true, errors 0/0; protect-check on the obfuscated tables: 0 readable strings in code bodies, keys shortened; 4 package types (html, zip, single-file zip, Windows) recover nothing, 0 plain project assets (Windows build has only the Electron app icon); packed HTML game runs, renders, 0 errors; block-eq auto: engine unchanged · Not verified: a protected game on real Windows/Android/Mac (web pipeline ran; files checked)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
