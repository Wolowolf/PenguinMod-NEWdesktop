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

### Session 423 — Protect project obfuscates names, comments and table order (2026-12-09)
- Asked: protected exports only. Rework the renamer so every name-based identifier comes from one shared pool of code-like tokens (no type logic), strip all comments, shuffle order; obfuscate the generated code too (parts 4-6, split to a follow-up).
- Changed: section 406 (Packager) — rename-names.js draws every name from one shared globally-unique token pool and now also renames broadcasts, costumes/backdrops and sounds, each left alone when a game could surface or build the name or holds it in a slot not rewritten (equality-safe); sprite names are not renamed (inline string inputs) and sprite order is not shuffled (thread order is behaviour); all comments stripped; compiled-export.js shuffles the table's lookup-map order. Also fixed a section-400 gap (sensing_getspritewithattrib). To reverse: revert the fork commit and upstream.json.
- Verified: editor==protected game unchanged on 52 projects (protect-study --table, 0 diffs) + 234 offline with no dangling reference; block-eq auto: nothing to run (no VM change); protect-check on HTML, zip, single-file zip and Windows all scrambled with 0 blocks, 0 comments, names shown as tokens; comment stripping removes injected block+workspace comments · Not verified: a protected game running on real Windows (its files were checked)
- Result after build: assumed working

## Template (this short entry: at most 1500 characters; the full proof goes into the archive entry)

```
### Session N — <title> (YYYY-MM-DD)
- Asked: …
- Changed: <files or section> — <what, how to reverse>
- Verified: <the result in one line> · Not verified: <…> (not the CI build or installer: builds are assumed to work)
- Result after build: assumed working
```
