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

### Session 479 — Input Map replaces keyboard duplicates (2026-12-17)
- Asked: one input map like game engines (named actions bound to keys, gamepad, touch; pressed / just pressed / released / held time), built from Keys+ V2's keybinds; keep "key pressed?"; delete the duplicate key blocks; keep simulated presses; works on every target.
- Changed: section 462 (VM, Blocks, GUI, SharkPool gallery): new Input Map extension; Keys+ V2, "when key pressed", "when key hit", "key hit?", Events Expansion key hats, Sensing Expansion key reporters, Hyper Sense key blocking removed; Events/Sensing Expansion palettes placed by opcode (fixes Events Expansion blocks shown twice or never). To reverse: revert the fork commits + upstream.json.
- Verified: test app: 49 checks (keys, combos, sub-frame taps, gamepad via a stand-in, sticks, simulated click and key, finger on sprite, hats 3 presses = 3 runs each, compiled "action pressed?", map save/load, page default of bound keys, palettes, toolbox); compiler proofs and block-eq (see archive) · Not verified: a real gamepad, real touch screens, packaged games on Android/Mac/Linux
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
