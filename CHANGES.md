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

### Session 419 — No interpreter (2026-12-06)
- Asked: conversation 2 of 3 of removing the interpreter: every click/bubble/hat/flyout path compiled, editing while running safe, debugging addons, then delete execute.js and every interpreter-only path; test tools get a new reference; full proofs and a speed check.
- Changed: section 402 (VM, GUI) — see SECTIONS-details. To reverse: revert the two fork commits and upstream.json. Still open: "Running block border" addon (shows nothing since section 401; delete or rebuild on compiled code: user's choice).
- Verified: test app clicks (stack, reporter bubble, hat, predicate hat, flyout, define, call, unknown block, editing while running, half-built script) all compiled, no errors; verify-compiler s419: fuzz ×3 + 3 more against the section-401 VM nothing new, vm-regress ×2 0 verdicts changed, block-eq every extension new = old except the known live-video / key-timer jobs, page test 0 differences (also vs compiler-only); speed (bench, 3 runs, before = section 401 build): no real change on projects 1, 4, 11, 15, UNRELIABLE (PC busy) · Not verified: unit tests (tap not installed), CI build.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
