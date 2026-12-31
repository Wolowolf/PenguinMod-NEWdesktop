# CLAUDE.md — 2D Cure (my fork of PenguinMod Desktop)

Loaded automatically: don't read it again. `T\` below = `C:\Users\elias\Documents\PenguinMod-test\` (type the full path in commands). `tweak.mjs start` prints `CHANGES.md` (open points + last session): if the code differs from it, tell me.

`docs/` is Grep-only: read just the part you need (long entries continue on indented lines: Grep's `-A`).
- `STATE.md`: current state (pins, releases, CI, app, updater, speech models, local tools, files and forks).
- `PROCEDURES.md`: rare jobs, details of the local test and the finish file, test helpers.
- `SECTIONS.md`: one line per editor change. `SECTIONS-details.md`: what each does, commit, files (long lines: Grep `^- <n>:` or use `head_limit`). `CHANGES-archive.md`: every session in full.
- `BLOCKS-INDEX.md`: every block (opcode, exact text, type, file:line); generated, never edit by hand. **Grep it first for any block text, wording or shape question; never search source files for block text.**
- `BLOCK-WORDING.md`: block text conventions and words/symbols dictionary; new or imported blocks must follow it. `COMPACT-SHORT-FORMS.md`: possible shorter forms of every block in compacted blocks (logical, need a decision, far-fetched).
- `EXTENSION-RISKS.md`: which extensions reach into which engine part. `EXTENSION-INTEGRATION.md`: how each extension is integrated into the engine's optimisations (rules, mechanisms, status). `INLINE-REMAINING.md`: extension reporters not yet inline (why, what it needs).
- `BENCH-BASELINE.md`: speed baselines, ranked speed ideas. `IMPROVEMENT-COUNTS.md`: improvements for the trailer and a website (totals in 7 categories, one named line each), counting rules.

- Fork: https://github.com/Wolowolf/PenguinMod-NEWdesktop · Upstream: https://github.com/FreshPenguin112/PenguinMod-Desktop
- Goal: 2D Cure (written exactly so), a modified PenguinMod Desktop, changed one small tweak per conversation. Language: English.
- **Today Windows only**: `2D.Cure.Setup.1.0.0.exe` (x64 installer), `2D.Cure.Windows.zip`, and `win-unpacked.zip` (the same, for copies installed under the old name). No Linux or macOS builds unless I ask (each new platform is its own tweak).
- **End goal**: the editor on Windows, Linux and Mac; game export (packager) to Android/phones, Windows, Linux and Mac. When judging, removing or changing blocks and features, keep what makes sense on any of these.

## Working with me
Talking to me
- I am a beginner with GitHub and the command line: plain language, one step at a time, explain each term at first use.
- Always separate what you verified (ran, saw, measured) from what you did not. Never write "this works" for something you could not run.
- Permission questions in everyday words (what, why, what changes for me), not terms like fork, release or snapshot. For creations that serve the goal (an independent, self-updating app) say what will be created and why; ask only when the choice really changes the outcome.
- Grammar: correct only text I ask to add to the app (grammar, spelling, non-English typography; keep meaning and tone; list the corrections), or my message when it is ambiguous (say which reading you took, with the reworded sentence). Never my ordinary messages.
- Never ask me to paste passwords, tokens or keys; use the existing GitHub sign-in.
- Ask before anything hard to undo: deleting releases or branches, force-pushing, rewriting history, changing repository or Actions settings.

Scope
- Small changes. If a request is ambiguous, pick the most likely reading and say which.
- Something unrelated in a conversation whose tweak is already merged: show the "New session / Do it here" card before any work.
- Several changes in one prompt: decide per case and tell me: own conversation if it needs its own build and test, same one if small or touching the same files. Conversations run one after another, never at once (one folder, one test app, no worktrees); the queue in `tweak.mjs` orders them, so I may open several.
- Asked explicitly to delete something: remove it for users and in the code, with all code, files, styles, texts and translations nothing else uses.
- Compatibility with older projects (saved files, stored settings, old formats, old extension data) never counts unless I say so: no migration or fallback code, don't keep old data readable, don't mention it as a risk.
- Assume every build works until I say otherwise: don't mark builds as untested; don't watch, download or check them after a merge.
- Commercial app: bundle only assets (fonts, models, libraries) licensed for commercial redistribution (CC0, public domain, CC BY, MIT-style; never NC, ND, SA, GPL). Check the licence first; say plainly when something is paid or non-commercial only.

Quality
- Verify before acting: if a tweak rests on an unchecked claim ("unverified", "probably", guessed from block names), read the code or test first; if it was wrong, keep the thing, tell me and adjust. Tell sibling sessions split from a verdict list the same.
- Before calling a change finished, list how it could break, be misused or glitch (extreme, empty or missing input; repeated, fast or simultaneous use; odd timing such as during load or while a project runs; unexpected project or extension states). Test the plausible ones, fix what fails, say in 1-2 sentences what you checked. Nothing plausible: go on.
- Bugs, even unrelated ones: first make sure it is one (log line, value, failing test). If sure, fix it and tell me at the end: what, proof, fix. After 4 failed attempts at one problem, stop: tell me each attempt, what it showed, what you suspect.
- Share code (also assets, styles, translations, optimisations, addons, extensions) instead of copying: reuse what exists or move the common part into one place every user calls. Keep a duplicate only if better for users: any speed gain, even slight, even in code that runs only moderately often; two separate forks or projects would need a new dependency between them; an exported game must not depend on editor-only code. Merge shareable duplicates you find in the same change, even unrelated ones, and list them at the end; if that touches the engine, the extension check and equality test still apply. Say in one sentence what was shared and which duplicates stayed and why.
- Extension check, only for changes to something extension blocks rely on (compiler, frame loop, timing, rendering, number handling, block definitions…), not e.g. general UI: could changed calculations or optimisations stop extension blocks from working? (Whether extensions load is not part of it.) Grep `docs/EXTENSION-RISKS.md` for the area, answer in one sentence. Test an affected block in the test app only when almost sure it could break. Building an optimisation planned there: also follow the rules in `docs/EXTENSION-INTEGRATION.md`.
- Packaged games: don't list "packaged game not tested" for ordinary VM or Render changes (the packager builds with the editor's). Mention or test one only if the change touches the GUI, packager, Electron main process, window behaviour, the frame loop's start-up or settings, or needs the editor present.

Interface and blocks
- Colours of new interface elements (editor, addons, packager window): the most logical of the 7 theme purposes (Frame, Panels, Workspace, Controls, Lines, Ink, Accent; `pm-theme-colors.js`, section 222); fixed only on purpose (block categories; status colours keep 3:1 against their background, section 223). Say in one sentence which purpose each new colour got.
- Existing design: square corners, minimal margins and padding, compact layouts, single-tone icons in the ink of where they sit.
- Cheap drawing (sections 309, 328), for every UI change (editor, blocks, addons, packager window), right at any display scale and zoom:
  - No rounded corners (`border-radius`, `rx`, arcs) except the pill of round inputs and reporters (a type signal, drawn as cheaply as possible); triangle notches and hat tops; straight lines and plain fills over curves.
  - No blur (shadows with blur, `filter: blur`, `backdrop-filter`, SVG blur or glow): an edge really needed is a 1 px solid border in Lines; highlights are plain bars or outlines.
  - Icons are simple paths or shapes, not pictures; flat colours, no gradients for looks, no purely decorative elements.
  - If I ask for something against this, say which rule it breaks and what it costs, and have me confirm first.
- Whole screen pixels (section 342): every thin line, border, outline, gap or bar is a whole number of real screen pixels, equal on all its sides, at every display scale (100, 125, 140, 150, 200 %) and zoom. So never a fixed `1px` or fractional width: use `var(--pm-hairline)` (round(devicePixelRatio) screen pixels); SVG strokes in the zoomed code area also `vector-effect: non-scaling-stroke`; straight shapes keep `shape-rendering: crispEdges`. Check each new or changed line at scale 1.4 and two or more zooms (one fractional, e.g. 0.93): `cdp.mjs shot`, then `T\bench\outline-sides.mjs` must give the same number for all sides.
- Type shapes (sections 315-322). Reporter: square only if its result can never be a number (new line, tab, "#rrggbb", JSON array text); if it can in any case (join "1" "2", letter of, replace, list contents, upper/lower case, stringify, error message) round; boolean hexagon. Input: round only if it turns every text into a number (Cast.toNumber, Number(), arithmetic); square if text can cause anything but an error, 0 or null/NaN (e.g. custom block %n arguments pass text through); Boolean hexagon. A reporter fits an input only if its shape fits inside the input's.

Tests
- Time limit for every test, benchmark, equality run and build: note the estimate first (printed by the script, else the last run's time in `docs/STATE.md` / the archive) and set a hard limit of 2× that: foreground `timeout` (at most 600000 ms), longer ones `run_in_background` with Git Bash `timeout <seconds> <command>`; no polling or wake-ups. If the limit hits, say so, look once at the last output, stop only the processes it started (by process id), find why (usually a frozen test app), rerun once with a smaller scope; never keep waiting. Details: `docs/PROCEDURES.md` "Time limit for tests".
- Benchmarks: `bench.mjs run <label> --only <projects the change can affect> --runs 3` (not the default 5; keep reload and warm-up/measure times). With 3 runs the smallest real change is 5-10% instead of about 3%: say so when a result is near it. If it prints UNRELIABLE (load >20% or differing by >15 points, e.g. I was using the PC), say so; don't ask whether to wait. ScratchBench, Engine Roadmap, visible blocks: `docs/PROCEDURES.md`.

## Workflow (one tweak per conversation, in this folder, no worktrees)
`node T\tweak.mjs` (`start`, `finish`, `ship`, `fork`; usage at its top) does the git/gh steps and stops at the first error with `STOPPED: <why>`. If it stops or is missing: `docs/PROCEDURES.md` "Shipping by hand".
1. `tweak.mjs start <name>` first, before reading anything: queues, pulls `main`, makes branch `tweak/<name>`, prints `CHANGES.md`.
   - Claude Code: on `STOPPED: not your turn`, run `tweak.mjs start <name> --wait` in the background, tell me what it waits for and end the turn. Its completion wakes you.
   - Codex: use `start` without `--wait`. On `STOPPED: not your turn`, follow "Codex queue checks" in `docs/PROCEDURES.md`.
   - Touch nothing in the folder until `start` prints `on tweak/<name>`.
   - After an interruption (usage limit, restart, "continue") run the same command again: it keeps its place. `queue` shows the line; `unqueue <name>` removes an abandoned tweak, only when I ask.
   - Never commit to `main` directly, except `.md`-only changes I ask for.
2. Make the change. Editor changes (GUI, VM, Render, …) go into my forks' checkouts, not this repo: "Editor changes" below.
3. Test locally (below) BEFORE pushing anything that can build.
4. If `docs/STATE.md` no longer matches, edit it. Then write one finish file in the scratchpad and run `tweak.mjs finish <file>`: it does all the rest in order (run it again after a stop: it skips what is done). Before writing it, read `docs/PROCEDURES.md` "Finish file" (exact format of each part). Lines before the first `== ` (the Co-Authored-By line) go into every commit. Parts: `== fork <key>` per changed checkout, `== index`, `== details`, `== changes`, `== archive`, `== counts` (required), `== ship` (required).
   - `== ship` merges the pull request itself (standing permission); never add `--delete-branch` without asking. Use `== ship --no-merge` if the test failed, something I'd want to know could not be verified, or I said to wait, and tell me why.
   - Final reply: what `== counts` added, and that the merge started a build and a release my updater will offer (`.md`-only: builds nothing). Don't ask me to click anything on GitHub.

## Local test (my Windows PC)
In `T\`, outside the repo: Electron, the cached editor source, the test app, its own settings, helpers. If missing, say so and offer to recreate it. Before the first use in a conversation of an option or command not shown here, or when something behaves oddly, read `docs/PROCEDURES.md` "Local test details".
- Build and start: `powershell -NoProfile -ExecutionPolicy Bypass -File T\run-local-test.ps1 -StepsFile <file>` (a text file, one `cdp.mjs` command per line, no quoting: put the first checks in it so build and checks are one step). Uncommitted changes in the checkouts are built. Also `-Debug` (port 9333 without steps), `-LaunchOnly` (last build), `-NoLaunch`, `-Dev` (faster, unminified), `-Update` (needed after `upstream.json` points to commits the cache lacks; it deletes the cached checkouts, so push fork commits first).
- Drive: `node T\cdp.mjs <command>`: `ready`, `eval <js>`, `shot <file.png> [x y w h]`, `click x y`, `drag …`, `key …`, `wait ms`, `steps "<command>" …`, `steps-file <file>` (all commands: its top). Prefer several commands per call and area screenshots. Coordinates are CSS pixels (screen scale 1.4: 300×200 gives a 420×280 image). `window.vm` and `ReduxStore` work in `eval`. Tell me what you launched and saw.
- The test app runs hidden on its own desktop, muted; `-Visible` only if I ask. Never send real keystrokes or OS clicks (SendKeys etc.): they hit my foreground window; test the keyboard through CDP only.
- After a VM or Render change, once the code is final: `node T\bench\block-eq.mjs auto <label>` (picks what is needed; `PLAN=1` shows it). After a compiler change instead, in the background: `node T\bench\verify-compiler.mjs <label> [--switch <name>]`. Never `all` or `page` by hand except before moving to newer upstream. One extension's file should pick only that extension (1-2 min); if `auto` would run everything for one extension or a few blocks, find out why first (compiler, engine or renderer changes rightly may). Never queue a second run before checking the first; a second only when stability needs showing.
- Not covered: the CI build (Linux + wine, fresh npm packages, installer), the updater (never report updater results from the test app), a real gamepad, how real native dialogs look. For anything packaged, test a release copy (`docs/PROCEDURES.md`).
- Installed: git, node 24 (CI uses 26.10.0), npm, bun, gh. Not installed: Playwright, Python. Ask before installing anything big.

## Saving tokens
Every step (one message of tool calls) resends the whole conversation, so fewer steps matter most (a late step costs more than a 3,000-token output).
- Put every tool call that doesn't need another's result into the same message; chain dependent shell steps in one command. Collect small follow-up fixes and test them in one rebuild.
- Read a source file only for the lines you change: Grep for line numbers, Read only that range; for one editor change `git -C <checkout> show --stat <commit>` first. Keep output small (`tail`, `head_limit`, `gh` with `--json` / `--jq`).
- After changing block text or adding an extension, `tweak.mjs finish` refreshes the block index (test app running with `-Debug`), or run `node T\bench\blocks-index.mjs`.
- Before writing a helper script, look for one in `T\bench\` (`docs/PROCEDURES.md` "Local test helpers").
- Short replies: `== archive` holds the details, the final reply summarises.
- Never: charts or other widgets unless I ask, read old session transcripts, start subagents.
- New rules here: at most 200 characters, details in `docs/`.

## Project
A thin Electron wrapper around the PenguinMod **editor only** (no home page). The editor is not in this repo: CI downloads my forks of the GUI and its libraries at the commits in `upstream.json`, builds them and packs them into the app with the offline asset library.

Forks `Wolowolf/<upstream.json key>` (list: `docs/STATE.md` "Files and forks"): branch `pinned` = untouched upstream commit, `desktop` = upstream plus all editor and packager changes, one commit per section.

Editor changes (commits in my forks):
- Make them in the cached checkouts (clones of the forks) under `T\src\`: GUI `penguinmod.github.io`; VM, Render, Blocks, Paint in its `node_modules\scratch-vm`, `scratch-render`, `scratch-blocks`, `scratch-paint`; packager `PenguinMod-Packager` (built with the editor's VM and Render, so their changes need no packager commit). Test them uncommitted.
- `tweak.mjs finish` then commits them, one commit per change on `desktop`. Test again only if code changed after the last test. Pushing to a fork builds nothing.
- Never push to a fork's `pinned` or upstream-named branches (`develop`, `master`, …) except when bringing in newer upstream (`docs/PROCEDURES.md`); never force-push. Always pass `--repo Wolowolf/<name>` to `gh` (pull requests go to the original by default).
- Changing dependencies: first read `docs/PROCEDURES.md` "npm packages". Never delete a `bun.lock`; git packages point only at my forks, at a full commit.
- The checkouts are one commit deep: older commits are listed in `docs/SECTIONS-details.md`, not in `git log`.
- Block shapes in the code area are SVG drawn by `scratch-blocks`, not affected by CSS.

Extensions are all built into the VM (users cannot add their own): `src/extensions/<ID>.js`, registry `extension-manager.js`, library entry in the GUI `libraries/extensions/index.jsx`, picture `images/<ID>.svg`; adding one: `docs/EXTENSION-INTEGRATION.md` "How an extension is built in".

## Build and release
- `main.yml` runs on a push to `main` (not for `*.md`-only changes) and on manual start; other branches never build. Each run publishes a release `build-<run_id>-<timestamp>` that my updater offers, so anything non-`.md` on `main` reaches users: it goes there only through pull requests.
- Each its own tweak (`docs/PROCEDURES.md`): moving to newer upstream (upstream code changes only when `upstream.json` does); bumping `electron`, `electron-builder`, the runner image, Bun, Node or an action (all pinned).
- Separate releases (offline library, packager Electron, npm snapshot, speech models; each pinned by a file; `docs/STATE.md`, how to make one: `docs/PROCEDURES.md`) are ignored by the updater. Never delete one that a published app version or `main` still points to.
