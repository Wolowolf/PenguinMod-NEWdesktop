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

### Session 424 — Protected exports encrypted with a real cipher, assets included (2026-12-09)
- Asked: protected exports only. Replace section 399's reversible scramble (protect-check undid it with the page key) with a real cipher; encrypt costume/sound bytes; decrypt in memory at load (one pass, never per frame); cross-platform.
- Changed: section 407 (Packager) — protect-project.js now uses ChaCha20 (RFC 8439, self-contained pure JS; WebCrypto is out on plain-http). Every asset already rides inside the one protected blob, so encrypting it means nothing on disk is a usable PNG/MP3; decrypted once before loadProject. Key = 32-byte key + 12-byte nonce, random per export, shipped base64 via projectKeyLiteral, not a decimal array a copier can grep. packager.js/en.json/svelte text; protect-check.mjs reworked to model the casual copier and count plain assets. To reverse: revert the fork commit + upstream.json.
- Verified: ChaCha20 == OpenSSL (KAT); all 4 targets (HTML, zip, single-file zip, Windows) decrypt to a valid zip + 3/3 valid assets; packed HTML game runs (costume rendered, sound loaded, 0 errors); protect-check on all 4 recovers nothing, 0 plain assets; block-eq auto not needed (no engine change); protect-study --table unchanged on 3 projects · Not verified: a protected game on real Windows/Android/Mac (web pipeline ran; files checked); determined reverse-engineering (key must ship)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
