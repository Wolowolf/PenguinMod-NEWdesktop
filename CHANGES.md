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

### Session 499 — Block texts and code made to agree (2026-12-21)
- Asked: fix every block whose text does not match what it does (wording and/or code), check the Box2D distance 0 case, re-check the "touching x y bounce" claim against the hitbox system.
- Changed: section 481 (VM 1c0a98b, Blocks da68fd4): 13 texts reworded (copy to clipboard, for each from 1 to, delete first N items of, phone or tablet, ID and name of sprite with, orbit, in front of, scripts started, is safe integer, Mbit/s, is true, format fraction); 15 code fixes (bounce by hitbox instead of costume pixels, uppercase = first character any alphabet, replace keeps "$", shift ignores ≤0, Box2D distance with 0, seeded random sequence, Sound Waves pitch shift, Color Master mix/softness, file size in bytes, Variables Expanded "=", days in month this year). To reverse: revert the PR.
- Verified: test app: each fixed block answered as expected (list in archive); compiler proofs: fuzz ×3 nothing new, block-eq 473 blocks identical in every mode, regress only the known Music failure · Not verified: Sound Waves heard (pitch read back only), the bounce seen on screen
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
