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

### Session 524 — Protected games decrypted with AES-GCM (2026-12-24)
- Asked: roadmap idea "Protected exports decrypted with AES-GCM": built-in crypto, decrypt on first use, in a worker; measure the start.
- Changed (section 505, Packager 8c6b77a): `docs/SECTIONS-details.md`. To reverse: revert that commit.
- Result: game with 2201 costumes and 200 sounds loads in 767 instead of 2179 ms (zip), 1021 instead of 2394 ms (HTML), in Edge. Most of it comes from no longer unpacking with JSZip, about 0.15 s from the cipher.
- Not built: a worker of our own (the built-in crypto already works beside the main thread) and decrypting at first show or play (at most 45 ms of 57 MB).
- Verified: files byte for byte (3 ways of reading), plain http, 3 bench games frame by frame against unprotected ones, sounds, Windows game starts · Not verified: Safari, Firefox, Android, Mac, Linux; Windows start time before and after
- One Windows start of 37 did not open its page, as 1 of 16 in Session 523 without this change; 22 further starts to provoke it all worked. Cause unknown.
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
