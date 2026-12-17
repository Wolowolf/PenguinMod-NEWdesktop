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

### Session 486 — More keys: left/right shift, alt, tab, F1-F12 (2026-12-17)
- Asked: engine keyboard reports the keys Keys+ V2 covered; Input Map can bind them.
- Changed: section 469 — VM keyboard.js (new key names, shift side from event code, releaseAll), Input Map (press key via shared Keyboard.eventOf; bound tab/F-keys keep their default while the editor's project is stopped), GUI + packager forward the event code and let go of keys on window blur, "key pressed?" menu takes the engine's key names. cdp.mjs got a `key` command. To reverse: revert the three fork commits + upstream.json.
- Verified: test app via CDP key events: left/right shift separate, shift stays down while one is held, alt, tab, f5, f12, control + f1 in "key pressed?" (getKeyIsDown) and Input Map actions; stopped: tab still moves focus; running: tab and f5 prevented; window blur lets go of alt; shift up with shiftKey false clears both; press key "right shift" works; menu lists the new keys; equality test: 1221 of 1222 + 473 of 474 page blocks identical, differences are known noise (SPscenes deleteAll, canvas effects size, video sensing old ref) · Not verified: a real keyboard, packaged game (3-line forwarding change).
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
