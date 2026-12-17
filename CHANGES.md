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

### Session 474 — speech bubbles and glide blocks removed (2026-12-17)
- Asked: delete say / think (+ for secs), stop talking, bubble font / colour / shape, bubble width / height, the Speech Bubbles extension, glide to x y / glide to; check the reporter value bubble, credits screen and library descriptions.
- Changed: section 456 (GUI, VM, Blocks, Render, Packager, SharkPool gallery) — blocks, bubble drawing, texts and translations gone; Sharktilities "what is [SPRITE] saying" also removed (read bubble text; missed by the earlier review); "ask and wait" from a sprite shows its question in the answer box; the credits screen scrolls with repeat until + change y by (delta time) instead of glides. To reverse: git revert the merge.
- Verified: toolbox, primitives, renderer have none of them; reporter click still shows its value; sprite ask shows the question, queue and stop OK; 11-page credits ran 105 s, pages exactly one stage height apart, all clones gone; equality test 1342 + 515 identical (only known flakes); VM regression set unchanged (2 glide tests dropped) · Not verified: packaged game (same VM blocks)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
