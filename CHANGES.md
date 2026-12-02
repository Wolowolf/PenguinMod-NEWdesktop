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

### Session 372 — Image compression uses the whole PC (2026-12-02)
- Asked: packager image compression (section 355) uses the whole PC: Basis threaded encoder, biggest images first, no background throttling; measure a native basisu.
- Changed: section 358 (Packager, app/electron-main.js) — threaded encoder in the cross-origin-isolated packager window (Document-Isolation-Policy), threads shared out by image count, largest first, packager window not throttled. To reverse: revert the fork commit, upstream.json and electron-main.js.
- Verified (test app): 16 photo-like images (4x 1920x1200, 12x 960x720) 1015 s -> 889 s; 3 images 809 s -> 227 s; output byte-identical at 1-12 threads (levels 2 and 4), gate verdicts unchanged; fallback to one thread works; HTML, zip, Windows program, preview, fonts, import_from work; editor not isolated; minimised packager keeps full timer speed (200/200 vs 3/200). Not verified: native basisu (no Windows build at v2.50, no compiler installed); other PCs.
- Found: level-4 retry costs 45-60x level 2 (610 s vs 14 s per 1920x1200) and is most of the time.
- Result after build: assumed working.

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
