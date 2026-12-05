# Project-protection brief — stop packaged games carrying a reopenable project

Working note. It gathers everything decided so far about keeping the source project out of (or out of reach in)
games exported by our packager. Section 399 (Session 416) built Solution 1 and ran the §4 measurement: results in §8. Separate **verified** (read in the code) from **reasoned** (not run/measured) — this note marks both.

---

## 1. The goal

When a user exports a game with our packager (targets: web/HTML, ZIP, Windows, Linux, Mac, and later Android),
the **full source project is currently shipped inside the download, unchanged**. Anyone can extract it and
reopen the complete project — all blocks, costumes, sounds, comments — in the PenguinMod editor.

Goal: make an exported game **not hand the reopenable source project to whoever downloads it**, so creators can
publish to itch/Steam/etc. while keeping their project private. Must work across all export targets and must not
change how the running game behaves (parity) or its speed.

**Scope note:** this is a *first-party* feature. It protects a creator's **own** project inside games **they**
choose to export, giving them control over whether their source is handed out. It is not about accessing,
inspecting or circumventing anyone else's software. All "what remains recoverable" notes below are honesty about
the feature's own limits, not instructions for extracting someone else's content.

**Honest ceiling (true for every approach below):** a game runs on the player's machine, so it must carry
everything it needs to run. A determined person can therefore always extract *something*. Images and sounds are
always recoverable (the game shows/plays them). Any JavaScript that ships is readable. So the realistic target is
"the clean, reopenable **project** is gone or out of reach," **not** "nothing can be copied."

### What the current packager does (VERIFIED)
`PenguinMod-test/src/PenguinMod-Packager/src/packager/packager.js` — around lines 980–1120, 1682, 1717:
- The whole project (`this.project.arrayBuffer`) is embedded as one of:
  - base64 text written into the HTML (`getProjectDataFunction`, chunked ~line 1029),
  - `./project.zip` next to the game (line 1044, written at line 1717 `zip.file('project.zip', ...)`), or
  - an `assets/` folder + `assets/project.json` (line 1048).
- At runtime scaffolding calls `getProjectData()` then `scaffolding.loadProject(projectData)` (lines 1682–1683).
- `PenguinMod-test/src/PenguinMod-Packager/src/packager/download-project.js` also references the `.2DC` ending.

### Relevant constraints (from CLAUDE.md / repo state)
- Our save format is our own **`.2DC`** (docs section 326). So "someone opens my file in *Scratch/TurboWarp*"
  is already partly mitigated for our own games — only PenguinMod could reopen a `.2DC`. Protection still matters
  if you want **no** reopenable project in the download at all.
- Engine is the real **`scratch-vm`** (+ scratch-render/blocks/paint), which **requires `project.json` at runtime
  to run anything**. This is why we can't trivially "leave the project out" the way a from-scratch player can.
- Share code, don't fork it: whatever is built should live in the packager and apply to all targets; an exported
  game must not depend on editor-only code.
- No old-project compatibility is wanted; English only; Windows is today's only build target but design for all.

### Prior art that sparked this (BetterSB3, https://bettersb3.top)
A **from-scratch** alternative to the TurboWarp Packager. Key facts from the author:
- A **Rust compiler** precompiles all scripts to JS (yielding scripts → generator functions, others → plain
  functions). A **from-scratch player** (own VM, WebGL renderer, audio, scheduler) runs that JS.
  **No `project.json`, no interpreter, no blocks in the build.**
- Not a fork: "scratch-vm requires project.json at runtime, which is not something I want to distribute."
- Extension compat API mirrors the parts of vm/renderer/runtime that gallery extensions use. 90/104 gallery
  extensions fully supported, 6 partial, 8 load-but-untestable.
- Parity by **differential testing**: same `.sb3` run in TW packager and BetterSB3, headless, compared tick-by-tick
  (26 synthetic in sync; 48/50 real; 1378/1473 extension blocks match). Perf: their game 28 ms/s vs TW 68 ms/s,
  heap ~7 MB vs ~56 MB; arithmetic loops currently ~20% slower in some cases.
- Compiler runs **server-side** on purpose (harder to pick apart; ~100 MB Electron template stays on server).
- Explicit caveat: "Copying is more difficult, but not impossible. The JS can be viewed."

**Takeaway for us:** BetterSB3's full approach = replace the engine entirely. Out of scope for this fork, which is
built on and optimises `scratch-vm`. Our options are lighter-weight cousins.

---

## 2. The three solutions

### Solution 1 — Encrypt / scramble the embedded project
**How:** instead of embedding the project as a readable zip/base64/JSON, embed it encrypted or in an obscure binary
layout. The game decrypts it in memory just before `scaffolding.loadProject`.

- **Protection:** stops casual "unzip and open in editor".
- **REVERSIBLE** (key insight): the game must decrypt to run, so the **key ships inside the build**. A determined
  recipient can therefore recover the **full clean project**. This is inherent to any scheme where the game itself
  must read the data — it only raises the bar against casual copying.
- **Cost:** small. One packager option; no engine change; no effect on running game or parity.
- **To check before building:**
  - Where exactly to hook decrypt for each output type (inline HTML base64 vs `project.zip` vs `assets/`) in
    `packager.js` (the `getProjectDataFunction` branches).
  - That the decrypt step doesn't measurably delay load for big projects.
  - That `assets/` mode (separate asset files) is also covered, or is excluded from this option.

### Solution 2 — Strip editor-only data before embedding
**How:** before embedding, remove data the running game doesn't need: comments, block canvas positions, unused
costumes/sounds; optionally rename variables/lists/custom-block (procedure) names to meaningless strings.

- **Protection:** even if extracted, the project opens as a messy, hard-to-read, partially-stripped copy. Still
  fully functional and openable — this is about making an extracted copy *hard to read or reuse*, not unopenable.
- **Cost:** small-ish. Pure data transform on the project before embedding.
- **To check before building (IMPORTANT correctness risks):**
  - Renaming is dangerous: some blocks/extensions look variables/lists up **by their text name** (e.g. dynamic
    `join`-built names, some extension blocks). Renaming could break those. Must audit, or make renaming opt-in and
    conservative. Grep `docs/EXTENSION-RISKS.md`.
  - "Unused" costume/sound detection must account for assets referenced only dynamically (by name at runtime) —
    don't strip an asset a script switches to via a computed name.
  - Dropping block positions/comments must not break load (they're editor-only — VERIFIED they aren't needed to
    run, but confirm the loader tolerates their absence).

### Solution 3 — Hybrid: compile out what compiles, keep interpreter + blocks for the rest
**The user's idea.** Pre-compile (at build time) the scripts the compiler *can* handle, ship that JS, and **omit
those scripts' blocks** from the embedded project. Scripts that can't compile keep their blocks + the interpreter.
Result: the compiled scripts' logic is **genuinely absent** from any extracted project — irreversibly (unlike
encryption, there's no key; reconstructing blocks from the JS is hard and lossy). This is the
**strongest** option for the goal because it *removes* rather than *hides*.

**How our compiler works today (VERIFIED):**
- `scratch-vm/src/compiler/` — `compile.js`, `jsgen.js` (generates JS **source as template-string text**),
  `jsexecute.js`, `environment.js`, `compat-block-utility.js`.
- Compilation happens **at runtime, lazily**, the first time each script's thread starts:
  `scratch-vm/src/engine/thread.js:624` `tryCompile()` → `require('../compiler/compile')` → `compile(this)`.
  It builds JS text, turns it into factory functions, binds them to the thread/target/runtime, and **caches per
  top block** (`cacheCompileResult` / `cacheCompileError`). On failure it **throws and falls back to the
  interpreter** for that script (`emitCompileError`, then runs interpreted).
- So the raw material (blocks) is in the project, and JS is produced fresh on each player.

**Mapping the idea onto this:** run the compiler at **build time**, capture the generated JS text per compiled
script (and per procedure), ship the text + a trimmed project (compiled scripts' blocks removed), and add a loader
that **installs the captured factories into the per-block compile cache** instead of recompiling. Interpreter
handles the rest.

- **THE decisive catch to check (reasoned, NOT yet measured):** "compiled" usually ≠ "fully compiled." Our
  compiler frequently inlines easy blocks but emits **compatibility-layer callbacks** for harder/most-extension
  blocks — the compiled JS calls back into the interpreter mid-script (e.g. `executeInCompatibilityLayer(...,
  runtime.getOpcodeFunction(opcode), ..., "<node.id>", ...)`, seen in `jsgen.js` ~lines 2202/2222). **If such a
  callback needs the original block data at runtime, you cannot remove that block.** So the fraction of blocks you
  can actually strip may be far smaller than "half," and varies per project/extension. This single unknown
  determines whether Solution 3 is worth it. **Measure it first (see §4).**
- **Other things that must stay shipped (so this never removes them):** everything non-block — sprites/targets,
  variables, lists, broadcasts, costumes, sounds, monitors, custom-block signatures the compiled JS references by
  identity — plus **all interpreter-fallback scripts' blocks** and blocks of procedures called by them.
- **Parity burden:** two code paths now exist (compile-at-load vs compile-at-build-then-reload). They must behave
  **identically** on every project and extension — the same tick-by-tick differential testing BetterSB3 does. This
  is the bulk of the work and the main risk to the engine the fork is built on.
- **Cost:** large, multi-session research project. Touches the engine → requires the extension check
  (`docs/EXTENSION-RISKS.md`) and the equality test (`block-eq.mjs auto`).
- **To check before building:**
  1. The measurement in §4 (how much compiles out cleanly).
  2. Whether compat-layer callbacks inside otherwise-compiled scripts dereference block data at runtime (audit
     `executeInCompatibilityLayer` and `compat-block-utility.js`). This decides what's actually removable.
  3. Whether the generated factory closure signature is stable enough to eval captured source at load and re-link
     against runtime objects built from the trimmed project (i.e. can we reproduce the link step without recompiling).
  4. How caching keys (per top block) survive when the block is removed — the loader must key the installed factory
     some other way, or keep a stub.
  5. Procedures: a procedure compiled into one script's `result.procedures` map — can its blocks be removed only if
     *all* its callers compiled it, else it's still needed interpreted.

---

## 3. How the three combine

They are **complementary, not either/or**, and address different copying scenarios:

- **Casual copying** (unzip, open in editor): Solution 1 (encrypt) is strongest — nothing opens at all. Solution 3
  leaves a project that *does* open, just with scripts missing (the missing scripts may go unnoticed).
- **Recovery by a determined recipient** (inspecting the build): Solution 3 is strongest — compiled-out blocks are
  irreversibly gone; encryption can be undone once the key is found.
- **Reusing an extracted copy:** Solution 2 degrades whatever remains openable.

**Best stacked order (build on the trimmed project):**
1. Solution 3 removes the blocks of cleanly-compiled scripts (irreversible).
2. Solution 2 strips editor-only data + optionally renames what remains.
3. Solution 1 encrypts the resulting trimmed project blob (so casual extraction gets a blob; skilled extraction,
   once decrypted, still finds the compiled scripts gone).

**Pragmatic sequencing recommendation:** ship **1 + 2 together now** as one small packager tweak
("Protect project" checkbox applied to all targets) — cheap, immediate, no engine risk. Treat **3** as a separate
long-term research track gated on the §4 measurement, and designed to layer under 1+2 later.

---

## 4. The measurement that gates Solution 3 (do this before any Solution-3 build)

Resolve the one unknown: **what share of real-project scripts compile with *zero* compatibility-layer fallbacks**
(i.e. are fully inlined JS that never reaches back to block data)? That share is the ceiling on how much Solution 3
could ever remove.

- Use the existing compiler on a handful of representative real PenguinMod projects.
- Instrument/inspect `compile.js` / `jsgen.js` to flag, per top block: compiled? contains any
  `executeInCompatibilityLayer` / compat-layer node? references block data at runtime?
- Report: % scripts fully compiled, % compiled-with-compat, % interpreter-only; and of the "fully compiled," how
  many have blocks that are truly removable (no runtime block deref).
- Existing tooling that helps: `PenguinMod-test/bench/block-eq.mjs auto`, `bench/verify-compiler.mjs` (compiler
  proofs — `docs/PROCEDURES.md` "Compiler proofs in one command"); local test harness (`run-local-test.ps1`,
  `cdp.mjs`). These are also the parity-test backbone for Solution 3 itself.
- Decision rule: high clean-compile share → Solution 3 worth planning; low share → stop at 1+2.

---

## 5. Other / complementary directions worth searching

Not yet evaluated — leads for a future conversation to research:
- **WASM instead of JS text** for compiled scripts: harder to read than JS (addresses the "JS is readable"
  caveat), but bigger engineering and the same removability limits.
- **Server-side compile** (as BetterSB3 does) vs our current client-only build: keeps the compiler private, but
  conflicts with our fully-local desktop/offline model — probably not a fit. Note why.
- **Asset obfuscation**: rename/repack assets so they're not trivially browsable (doesn't stop extraction; cosmetic).
- **Minify/obfuscate the shipped scaffolding + JS** generally (makes the whole build harder to read).
- **A "no project.json at all" packager** = the full BetterSB3 route (own player). Record as the known upper bound
  and why it's out of scope (replaces the engine the fork optimises; parity cost; loses our VM/Render work).
- **What TurboWarp Packager already offers** for project protection (if anything) — check before reinventing.
- **Legal/licence angle**: CLAUDE.md note — the app may be sold; bundle only commercially-licensed assets. Any
  protection feature is about the *user's* project, not ours, but keep the commercial-redistribution rule in mind.

---

## 6. Key file pointers (for fast ramp-up)
- Packager embedding: `PenguinMod-test/src/PenguinMod-Packager/src/packager/packager.js` (~980–1120, 1682, 1717).
- Packager project ending: `.../packager/download-project.js`.
- Compiler: `PenguinMod-test/src/penguinmod.github.io/node_modules/scratch-vm/src/compiler/`
  (`compile.js`, `jsgen.js`, `jsexecute.js`, `environment.js`, `compat-block-utility.js`).
- Lazy compile + interpreter fallback: `.../scratch-vm/src/engine/thread.js:624` (`tryCompile`).
- Parity/equality & compiler proofs: `PenguinMod-test/bench/block-eq.mjs`, `bench/verify-compiler.mjs`;
  `docs/PROCEDURES.md` ("Compiler proofs in one command"), `docs/EXTENSION-RISKS.md`,
  `docs/EXTENSION-INTEGRATION.md`, `docs/INLINE-REMAINING.md` (reporters not yet inline — directly relevant to §4).
- Save format `.2DC`: `docs/SECTIONS.md` section 326; `docs/STATE.md` (`package.json` `.2DC` association).

## 7. One-line status
Built (section 399, Session 416): **Solution 1** ("Protect project" in the packager, on by default). **Solution 2**'s
safe part already existed in every export (packager `minify/sb3.js`: comments except `_twconfig_`/`_gamepad_`, block
positions, shortened block ids); renaming was left out (§8). **Solution 3**: the §4 measurement says it is feasible
(§8); not built.

## 8. Results (Session 416)

### Built: section 399 "Protect project"
- `src/packager/protect-project.js`: one self-contained keystream function (xorshift128, a new random 128-bit key per
  export) scrambles the project at export and, written into the game, unscrambles it in memory before
  `loadProject`. About 0.3–0.7 ms per MB. Plain JavaScript rather than WebCrypto, which is missing on plain-http pages.
- HTML: the inline data is the scrambled bytes. Zip, single-file zip and desktop targets: one `data.bin`
  (no `assets/` folder when protected).
- Protected Electron games also turn off developer tools and quit when started with a debugging switch;
  unprotected games are unchanged (bench `pack-game.mjs` unticks the option unless `--protect`).
- Fixed on the way: a single-file zip of an .sb3 project had no `project.zip` (operator precedence in the zip step).
- Left out: renaming custom blocks (My Blocks Plus and `scratch3_procedures.js` look procedures up by name while
  running), renaming variables/lists (monitors show names; "of" and extensions look them up by name), removing
  "unused" costumes/sounds (they can be chosen by a computed name).
- Ceiling (inherent to any scheme where the game must read the data): the key ships in the game, and a browser
  always offers developer tools, so this keeps the files from opening in the editor, not more.

### §4 measurement (`PenguinMod-test/bench/protect-study.mjs`)
Per project: compile every script, then run 150 frames with a fixed clock and seeded random: untouched twice, and
once with every compiled script's body deleted from memory after compiling (hat block, its inputs and custom block
prototypes kept). Compare sprites, variables, lists and thread counts.
- 110 bench projects (104 load, 6 need removed extensions): 405 scripts; 348 compiled fully inline, 53 inline plus
  direct extension calls, **0 with compatibility-layer calls**, 4 failed (blocks this fork deleted).
  **5,668 of 6,500 blocks (87 %) deleted; 103 of 103 repeatable projects ran identically**; no deleted block was
  looked up; no compatibility-layer call from a compiled thread at run time.
- The user's own projects (6 of 16 load; the rest need removed extensions): identical; one script failed to
  compile (deleted block `pen_changePenShadeBy`).
- Still interpreted after deleting: monitor threads (every visible reporter monitor) and scripts the compiler rejects.

### What fully dropping the interpreter would need
1. Compile at export instead of in the player: ship each script's generated code and re-create it at load (the
   generated code refers to variables, lists and broadcasts by id, which stay in the trimmed project).
2. Keep hat blocks (opcode, fields, inputs): the runtime finds scripts by scanning them.
3. Compile monitors (today every reporter monitor runs in the interpreter).
4. Unknown or deleted blocks compile to "do nothing" instead of sending the whole script to the interpreter.
5. No block data at run time: 7 shipped extensions read their block while running (Dictation, Controls / Events /
   Sensing Expansion, Extra Controls, My Blocks Plus, Sharktilities; also core procedures and control): keep those
   scripts' blocks or give them the data another way. The 18 core blocks still on the compatibility layer are fine
   (it passes inputs, not blocks).
6. The packager's "disable compiler" option goes away; compile options are fixed at export.
7. Proof: `block-eq.mjs` on every extension block in a trimmed mode, plus `protect-study.mjs` on real projects.
With these, `execute.js` and the script bodies leave the export; the block functions and the compatibility layer
stay (ordinary JavaScript, no blocks needed).
