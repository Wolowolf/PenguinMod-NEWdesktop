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

### Session 445 — Block wording: words or symbols, ghost everywhere (2026-12-10)
- Asked: an app setting to show symbols or words in blocks; one wording for the same thing everywhere (also symbol to symbol, * → ×); opacity/transparency become ghost; loudness → "volume heard"; conventions written down for new extensions; later a custom mode.
- Changed: section 428 (GUI 5cc36ce, VM 86ecd8a, Blocks 9bdec16): "Block wording" setting (default symbols), dictionary per concept; texts unified in core and ~40 extensions; ghost with inverted values in 5 extensions, renamed in 6; docs/BLOCK-WORDING.md. To reverse: revert the 3 fork commits + upstream.json.
- Verified: test app: 31 blocks in both modes, live switch, switch while on Costumes, category names and headings, category click after renaming, German unaffected, collapsed block, ghost values (Lighting 30→30, Pen+ 25→25, Files 20→20, Iris markup 25 ghost → 75 opacity); glyphs render; equality test: 1350 blocks identical in all 3 modes, page 532 of 534 (Canvas Effects border: DOM order, seen before) · Not verified: Variables Expanded monitor ghost on a real monitor, Lighting settings window by hand
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
