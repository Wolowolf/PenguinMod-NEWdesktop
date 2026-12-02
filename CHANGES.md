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

### Session 376 — Electron 44.12.0 (2026-12-03)
- Asked: check whether TurboWarp's Chrome/Edge 157 save-dialog bug (save always downloads a copy) hits us; then update Electron within 44.x after reading every patch's release notes.
- Changed: `package.json` + `bun.lock` electron 44.6.0 -> 44.12.0 (Chromium 152.0.7977.130 -> .169, Node 24.23.0); npm snapshot 6; test folder's Electron. Packager Electron (packaged games) stays 44.6.0. To reverse: revert the merge commit.
- Verified: we were on Chromium 152, so the 157 bug can't apply (Electron 45 = 156, 46 = 160: no Electron ships 157). Release notes 44.7.0-44.12.0: no breaking changes. Test app on 44.12.0: editor loads; packager window and addon settings open with their own window buttons, no Node, same preload APIs; a Windows game packaged (154.8 MB). Not verified: saving over an opened file (dialogs are auto-answered in the test app).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
