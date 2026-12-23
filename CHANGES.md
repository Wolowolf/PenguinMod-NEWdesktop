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

### Session 502 — Shorter forms in compacted blocks (2026-12-23)
- Asked: build the short forms marked Yes on the "Compact short forms: decisions" page, keep pictures for sprite, costume… for later; then, from another conversation, release it.
- Changed: section 484 (GUI 7db0aa1): and → &, character → char, number → # (not "number of"), angle → ∠, magnitude², px / % / min / h after an input; no "when" on hats, no "do" before a mouth, no "color" beside its swatch. Compacted blocks only, English only. Every rule in `docs/COMPACT-SHORT-FORMS.md` is now marked Yes or No. To reverse: revert the fork commit + upstream.json.
- Verified: production build in the test app: all 1,814 blocks (85 extensions) compacted, only the intended words changed; custom block texts, variable and list names keep their words; "for each item in list" and unpacking right; not applied in German · Not verified: other languages one by one, "%", "min", "h" (no block uses them)
- Result after build: assumed working
- Open: the three gallery copies on GitHub can be deleted (needs the owner's sign-in with the right to delete)

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
