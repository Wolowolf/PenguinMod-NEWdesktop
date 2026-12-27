# Bench baseline on game-shaped projects (Session 170, 2026-10-30)

Where the time goes in the engine after sections 36–162, measured to rank the next speed changes. Tool: `bench\game-bench.mjs` (local test folder; how: `docs/PROCEDURES.md` "Game benchmark"). Build: current `main` (GUI `47b7237`, VM `0278b3d`, Render `bbe61e2`), test app, 60 FPS limit, RTX 4060, 3 runs per project, page reloaded before each run. Raw result: `bench\results\game_20261029_234646_baseline-main.json`.

**UNRELIABLE:** the PC was busy before the runs (27% CPU idle load), so absolute milliseconds may be high. The shares (which part of a frame is biggest) were the same in a 1-run trial before, so the ranking below should hold; repeat on an idle PC before comparing exact numbers.

## Projects (made by `bench\make-projects.mjs`, deterministic, no random numbers)

Since section 259 (Session 278) projects 13, 15, 16, 18, 22, 24, 31, 45, 51–57, 60, 62, 65, 66 and 110–119 use other blocks in place of the removed ones (59, 79, 89, 90 and 112 are gone), so their numbers here and in older results no longer compare with new runs.

Since section 263 (extension merges) projects 17, 18, 22, 67, 117 and 119 use the merged blocks (Variables & Lists, More Events, Text, Encoding, Random Utilities) and 71, 81, 83 and 113 are gone (Utilities' "parse JSON" and Variables Expanded's "set to color" removed): their numbers here and in older results no longer compare with new runs.

| # | Project | What it does |
|---|---|---|
| 25 | bouncing-clones | 10,000 clones moving 4 steps + "if on edge, bounce" every frame |
| 26 | bullet-hell | 2,000 bouncing bullet clones, each asking "touching Player?"; player moves on a fixed path |
| 27 | raycaster | stage only: 320 rays per frame stepped through a 32 × 32 map list, distances into a list |
| 28 | tile-map | 400 × 18 level in one list, scrolling, 468 tile clones picking costumes from it, 200 walkers colliding with tiles |
| 29 / 30 | custom-blocks | 3,000 hidden clones, 9 custom-block calls each per frame; 29 normal, 30 "run without screen refresh" |
| 31 | physics | Physics Objects & Joints (pooiod's Box2D; Box2D Physics (griffpatch) until section 259), 300 circle objects in the stage's walls, each attached to its clone |
| 33 | pen | one sprite: clear, 2,000 lines and 100 stamps every frame |
| 34 | sound | 50 hidden clones, each starting a 0.2 s sound every frame (test app muted, audio running) |
| 35 | (removed) | say bubbles: removed with the say blocks in section 456 |
| 36 | broadcasts | one broadcast heard by 5,000 hidden clones and 20 nobody hears, every frame |
| 37 | big-project | 106 MB: 200 sprites, each 10 SVG and 1 256 × 256 PNG costume (resolution 1), a 1 s sound, 40 scripts of 25 blocks; for load and memory |
| 46 | player-vs-bullets | one Player asking "touching Bullet?" once per frame, 2,000 Bullet clones moving (`gridBullets`) |
| 47 | swarm | 2,000 bouncing clones, each asking about its own sprite after moving; most overlap a neighbour (`gridSwarm`) |
| 48 | swarm-sparse | 1,000 small clones on a wide lattice, all moving together, never touching: the case a grid helps most (`gridSparse`; stays apart up to about ×4, reasoned) |
| 49 | swarm-packed | 1,000 large clones stacked in a 16 × 16 area, nearly all real candidates: the case a grid cannot help (`gridPacked`) |
| 50 | swarm-churn | about 2,000 clones asking about their own sprite, 20 made per frame and the oldest deleted, so the list keeps changing (added while building the grid) |
| 123 | hitbox-moveout-swarm | 2,000 bouncing clones, each "move out of" its own sprite's hitboxes after moving (section 422) |
| 124 | hitbox-distance-sparse | 1,000 small clones on a wide lattice, each "distance to" its own sprite's nearest hitbox (section 422) |

## Monitors updated directly (Session 440, section 423)

`bench\monitors-direct.mjs <label> [--set pmNoMonitorDirect]`, project 125 (50 visible monitors, all changing every frame: 40 normal, 4 large, 3 slider, 3 lists of 200 items), 3 rounds each, both paths in the same build (switch), editor page reloaded every round. Busy = main-thread task time / wall time over 6 s at the project's 30 FPS (React, style, layout, paint); uncapped = engine steps per second with no frame limit.

| | earlier path → direct | change |
|---|---|---|
| main thread busy | 45.1 % → 24.1 % | -47 % |
| of it JavaScript | 27.5 % → 8.7 % | -68 % |
| engine FPS (capped) | 30.3 → 30.3 | already at the project's 30 FPS |
| uncapped steps/s | 114 → 633 | 5.5 × |

Spread between rounds: busy 40-57 % before, 24-28 % after. A first try against the old build (Session 440) drew no page frames before (hidden window throttled), so only the same-build numbers count.

## Hitbox box filters (Session 439, section 422)

Before/after, same options, `--runs 3`, marked UNRELIABLE (PC load 23 % before the after-runs), but every gain is far above the spread. Work ms where both at 60 FPS.

| project | before → after ms | change |
|---|---|---|
| 123 moveout swarm | 706.6 → 190.6 | -73 % (1.4 → 5.2 FPS) |
| 124 distance sparse | 59.4 → 35.3 | -41 % |
| 47 swarm (work) | 5.86 → 4.30 | -27 % |
| 49 swarm packed | 26.0 → 16.0 | -38 % (38.5 → 60 FPS) |
| 50 swarm churn (work) | 6.30 → 4.75 | -25 % |
| 46, 48 (work) | 2.88 → 2.70, 1.76 → 1.57 | no real change |

## Words used in the tables (Session 170's own table: raw file above)

Words: **frame** = time from one frame to the next (16.0 = the 60 FPS limit); **p99** = the slowest 1% of frames take at least this long (stutter); **work** = time the engine is busy inside a frame; **GC** = garbage collection, the JavaScript engine pausing to clean up memory no longer used (ms per second, and the longest single pause); **load** = `vm.loadProject`; **first** = from load start to the end of the first frame after the green flag (it creates the clones; for 25 that first frame alone took ≈ 420 ms); **split** from the engine's profiler (scripts = running blocks, touching = inside the touching checks, draw = the renderer drawing, rest = the step's own bookkeeping); **heap / live** = JavaScript memory after 30 s, as is / after a forced clean-up. GPU memory and GPU time are not measured: "draw" is the main-thread time spent handing the drawing to the graphics card.

## Windows idle mode spoils benchmarks (Session 179)

Solved in Session 181. When Windows turned the screen off after no input (System log, Kernel-Power 566, `NextSessionType` 1), Chromium counted the window as covered and put the page's process in the background: 25 fell from 62.5 to 45-47 FPS (about 40 before section 169), recovering at once on input. All with the screen off: `--no-concurrent-recompilation`, `--no-concurrent-sparkplug`, `--single-threaded-gc`, power throttling off + High priority, `disable-background-timer-throttling` stayed at about 45; `disable-renderer-backgrounding`, `disable-backgrounding-occluded-windows` and `disable-features=CalculateNativeWinOcclusion` each gave 62.5. The app now sets the first (`app/electron-main.js`), and the built app measured 62.5 with the screen off. The number in event 566 is a counter, not a state. Earlier "busy PC" results may partly be this.

## Idle baseline (Session 179; 3 runs, build VM `4e2f831`, Render `b193075`, GUI `47b7237`)

Marked UNRELIABLE for one moment only (CPU 36% in one run of 32; idle before 15%). Max FPS = steps per second with no frame limit (2 runs). Raw: `bench\results\game_20261030_203126_idle-baseline.json`, `game_20261030_203543_uncapped-x1.json`.

| # | FPS | p99 | work | GC ms/s | GC max | load | first | scripts | touch | draw | other | max FPS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25 | 62.3 | 19.4 | 12.3 | 9.9 | 7.6 | 117 | 538 | 9.4 | 0.0 | 2.0 | 0.7 | 75 |
| 26 | 62.5 | 17.7 | 3.5 | 3.3 | 0.9 | 108 | 258 | 2.2 | 0.9 | 0.4 | 0.8 | 308 |
| 27 | 62.5 | 17.7 | 1.1 | 1.3 | 8.5 | 169 | 295 | 1.0 | 0.0 | 0.0 | 0.0 | 1,016 |
| 28 | 62.5 | 17.6 | 0.6 | 1.2 | 0.8 | 153 | 293 | 0.2 | 0.0 | 0.3 | 0.1 | 2,167 |
| 29 | 62.5 | 17.7 | 1.1 | 1.6 | 0.7 | 142 | 289 | 1.0 | 0.0 | 0.1 | 0.2 | 1,239 |
| 30 | 62.5 | 17.7 | 1.0 | 1.6 | 0.8 | 129 | 267 | 0.7 | 0.0 | 0.1 | 0.2 | 1,218 |
| 31 | 62.5 | 17.7 | 1.5 | 0.5 | 0.8 | 122 | 254 | 0.7 | 0.0 | 0.1 | 0.0 | 1,494 |
| 32 (new: 100 clones made per frame, each deleted after 30 frames) | 62.4 | 18.7 | 9.1 | 17.4 | 10.0 | 118 | 222 | 7.8 | 0.0 | 1.2 | 0.8 | 122 |

## Headroom: how far each project grows at the 60 FPS limit (Session 179; 1 short run per size)

| # | Largest size tested that holds about 60 FPS | Next sizes (FPS) | Growth |
|---|---|---|---|
| 25 | ×1.25 (12,500 clones, 59.8) | ×1.5 52, ×2 36 | about linear |
| 26 | ×4 (8,000 bullets, 59.0) | ×6 26 (marked UNRELIABLE), ×8 30 | faster than size |
| 27 | ×16 (5,120 rays, 58.5) | ×24 42, ×32 34 | linear |
| 28 | ×64 (62.3) | ×96 59 | linear |
| 29 / 30 | ×8 (24,000 clones, 61.9) | ×16 about 32 | linear; ×24 and ×32 read 1.8 FPS, but they were probably still making clones (reasoned: the 500 ms limit of "run without screen refresh"), so not a real limit |
| 31 | ×2.5 (750 bodies, 61.7) | ×3 24, ×4 12 | much faster than size |
| 32 | ×1.5 (59.6) | ×2 41, ×3 19, ×4 11 | much faster than size |

Reading: the engine is limited by clones. Project 32 is the steepest, and `disposeTarget` is 63% of its allocation (7.8 MB per frame; `filter` on the target list, one per deleted clone, so more clones cost more per delete: the last part reasoned). Physics also has a cliff. Lists, rays and tile maps have ×16 or more to spare, so typed variables, a collision grid and an engine worker have no project that needs them yet.

## Why some frames of project 25 are slow (Session 179, `bench\frame-probe.mjs`)

- The earlier 25 ms p99 can be explained by Windows' idle mode or a busy PC (not proven per run). In the normal state p99 is 18–23 ms, varying by run.
- About 17.7 ms is the floor of every project: 28 has 0.6 ms of work, and its slowest frames are just late starts (18.2 ms at most). This is timer unevenness, not engine work.
- 25 uses 11–13 of its 16 ms, so any wobble goes over: 0.75–5.5% of frames are ≥ 18 ms. Those frames' scripts take 13–16 ms, the others 8–9 ms.
- Session 180: every frame during a full clean-up's marking is a spike (100%, 2–11 frames per run); quick clean-ups show no link (2–3% with or without); no code is thrown away in steady running (V8 log). Most of the rest is the PC's shared memory traffic: in spikes all functions slow together, and with no engine at all a memory-walking loop spikes (1.7–12.9% of rounds over 1.4×) while a maths loop never does (`noise-probe.mjs`; reasoned link, not separable per frame).
- After section 169 (less garbage, 3 runs, marked UNRELIABLE: 32% CPU before): 25 work 12.3 → 9.9 ms, p99 19.4 → 17.8, GC 9.9 → 4.7 ms/s; 32 work 9.1 → 7.4, p99 18.7 → 17.8. Garbage 10.7 → 3.3 MB per frame.

## Clone deleting and creating (Session 183, section 171; `bench\clone-prof.mjs`, `clone-parts.js`)

- Before, project 32 at ×2 (39 FPS): `stopForTarget` 25% (walked all threads, twice per delete), the "already running" check of `startHats` about 10%, removing from lists most of `dispose` and `disposeTarget`' 18%. `makeClone` itself 1.3%.
- After: ×2 62 FPS, ×4 60 FPS (was 11). Normal size, work 7.4 → 2.9 ms (the "before" run is marked UNRELIABLE), GC 15.2 → 9.2 ms/s. 25: first frame 538 → 375 ms, work about the same (9.9 → 10.1, no clones made or deleted while running). Deleting 3,000 clones one by one 88 → 6 ms; stop-all with 10,000 clones 791 → 30 ms; making 10,000 165 → 66 ms.
- Why no pool of clone objects: one clone costs 6.3 µs, of which the target object 0.7, the drawable 1.1, effects and variables 0.7 (not all reusable), so a pool saves at most about a third of a cost that is about 11% of project 32 at ×4, about 3% in all (reasoned from these times). The risk is real: `WeakMap`s and fields extensions keep per target would see a deleted clone come back as another one. Offer it again only if creation dominates a real project.
- What is left at ×4: `updateThreadMap` 15%.

## Clean-up pauses (Session 186, section 173; 40 s runs with Chrome's tracing, allocation sampling)

- 27 makes almost no garbage (0.03 MB per frame), so its one long pause was not about garbage: V8's memory reducer started a full clean-up about 26.5 s after the flag in 3 of 3 runs, 16-20 ms (a third of it compacting the page's C++ memory), frame gap 25-30 ms, one lost frame. With `--no-memory-reducer`: none in 3 of 3 runs, quick clean-ups in 40 s 37 → 3, GC 1.9 → 0.8 ms/s. Left: one full clean-up at about 8 s (load-time memory, global limit), 6-10 ms, as before; its frame gap varied 16-20 ms before and 20-25 ms after (3 runs each, likely timing, not explained).
- 25 before: 2.31 MB per frame: drawing 1,092 KB (3 arrays per sprite for the scale; batch lists regrown each frame), `_moveSteps` 394, thread list copies about 450. After: 0.79 MB. GC 3.1 → 1.4 ms/s, draw 2.1 → 1.7 ms, work 7.4 → 7.0 (`game-bench`; `bench.mjs` work 7.38 ±0.83 → 7.46 ±1.60, so the work change is within noise). Both before and after runs had 20-24% CPU idle load; the before run is marked UNRELIABLE.
- 25's "261 MB heap, 14-16 ms" from the ranking is out of date. Now: heap still climbs to about 280-300 MB in the first 21-25 s (V8's limit after load), then a 6 ms full clean-up, then 4 ms ones every 2-2.5 s, frame gap about 16 ms (they fit in the frame). Not lowered by this work; no frame lost after the first 2 s, except one 33 ms gap at 26 s in one run with an earlier build, cause not looked at.
- What is left in 25 (0.79 MB): `_moveSteps` 387 KB (numbers passed on to `setXY`, reasoned), generator results 196 KB and `stepThread` 138 KB (each compiled script's `yield`, reasoned). Removing them means changing how compiled scripts run or call `setXY`, which extensions wrap: not worth it at 1.4 ms/s.
- The profiler charges inlined functions to their caller, so "`_drawThese` allocates" misled: a matrix-copy helper changed nothing (reverted); replacing parts in the running app found the getter.

## Pen, sound, say bubbles, broadcasts, big project (Session 194; roadmap item #2)

3 runs, 2 without the frame limit for max FPS, build VM `0ce264a`, Render `56bde15`, GUI `8bcc339`. Both runs are marked UNRELIABLE (CPU 23% before the runs, 36% once during 35), so trust the sizes more than the exact milliseconds. Raw: `bench\results\game_20261031_233624_s194-areas.json`, `game_20261031_234103_s194-areas-uncapped.json`; causes: `bench\area-probe.mjs`.

| # | FPS | p99 | work | GC ms/s | GC max | load | first | scripts | draw | live MB | max FPS |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 33 pen | 62.5 | 17.8 | 1.9 | 1.8 | 0.9 | 106 | 242 | 1.3 | 0.1 | 44 | 472 |
| 34 sound | 61.9 | 20.1 | 1.3 | 4.9 | 15.6 | 118 | 207 | 1.2 | 0.1 | 41 | 473 |
| 35 say | 62.2 | 25.8 | 2.3 | 9.9 | 8.7 | 122 | 242 | 2.3 | about 9 | 108 | 81 |
| 36 broadcasts | 62.4 | 24.8 | 9.0 | 55.1 | 12.4 | 116 | 263 | 8.5 | 0.1 | 63 | 94 |
| 37 big project | 62.5 | 17.9 | 0.1 | 0.7 | 1.2 | 6,839 | 7,197 | 0.0 | about 1 | 451 | not run |

Work leaves out bubble drawing in 35 at the limit: it seems to be drawn outside the measured step (reasoned, not checked), so it is in the draw column (the capped split reads 8.8 draw, -8.8 other); without the limit work is 11.3.

- **Pen, sound: no problem.** Sound has a rare single clean-up (15.6 ms; 91 ms once without the limit), measured but not explained.
- **Say bubbles: about 45-50 µs per changed bubble at drawing** (9 to 9.9 ms for 200). Only matters with very many bubbles changing every frame; the p99 of 25.8 ms shows a stutter not explained here.
- **Broadcasts: the largest cost found.** One broadcast heard by 5,000 clones costs 6.6 ms (1.3 µs per clone: thread start and restart), with 55 ms/s of clean-up. One nobody hears costs 0.08 ms with 5,000 clones. So a broadcast index (name → scripts) saves at most the 1.7 ms of the 20 unheard here; cheaper thread starts are the better idea.
- **Big project: load is the problem, 6.8 s for 106 MB.** In the profile 2.9 s of 7.3 s is `toDataURL`, the browser encoding pictures back into PNG (bitmaps at resolution 1); noise PNGs are the worst case for this. After loading: 451 MB live, 1 GB heap before a clean-up. Not looked into further: how a real project's pictures compare.

## Big project load (Session 196, section 182)

3 runs each, same options, before = VM `01a9cb4`, after = `0a43cd1`. Project 38 is 37 with flat game-like pictures instead of noise. Raw: `bench\results\game_20261101_011330_s196-before.json`, `game_20261101_012436_s196-after.json`.

| project | load ms, before → after | first frame ms | live MB | heap MB (highest seen) |
|---|---|---|---|---|
| 37 noise pictures | 6,683 → 3,715 | 7,001 → 4,069 | 451 → 437 | 825 → 1,242 |
| 38 flat pictures | 5,068 → 3,279 | 5,360 → 3,541 | 359 → 355 | 672 → 847 |

- Profile before: `toDataURL` 2.8 s of 7.9 s (37), 2.2 s of 6.1 s (38): flat pictures gain too, so the change is worth it on realistic art.
- **Memory hardly changed;** the highest heap went up (not explained, possibly later clean-up). Not a gain of this change.
- **The cost moves, it doesn't vanish, for what is used:** first save of 38 8.3 s against 7.6 s (the 200 files are made then). If every sprite's current costume is such a picture, the sprite list asks for all of them: 200 took 2.8 s right after load, about what the load used to spend. Opening the costume tab does the same for that sprite.
- **Only pictures at resolution 1 gain.** A project saved by this app holds resolution 2 files, which already waited for first use (section 164). JPGs and other formats at resolution 1 still load the old way.
- What's left in the load: blocks and workspace work, each piece small; nothing cheap and safe stood out, so nothing else was changed.

## Broadcast heard by many clones (Session 195, section 181)

3 runs each, same options, before = VM `0ce264a`, after = `01a9cb4`. The capped "before" run is marked UNRELIABLE (CPU 37% idle load, 40% in one run). Raw: `bench\results\game_20261101_000112_s195-before.json`, `game_20261101_000803_s195-before-uncapped.json`, `game_20261101_002348_s195-after.json`, `game_20261101_003040_s195-after-uncapped.json`. Causes: `bench\broadcast-probe.mjs`.

| project | work ms, before → after | GC ms/s | scripts ms | max FPS |
|---|---|---|---|---|
| 36 broadcasts | 8.9 → 3.8 | 54.3 → 36.8 | 9.6 → 3.7 | 101.8 → 213.2 |
| 25 bouncing clones | 5.0 → 4.3 | 1.6 → 1.0 | 4.5 → 4.0 | 167.7 → 178.6 |
| 26 bullet hell | 2.9 → 2.6 | 1.2 → 1.2 | 1.7 → 1.5 | 367.0 → 382.2 |
| 32 clone churn | 2.5 → 1.9 | 9.0 → 7.4 | 1.8 → 1.7 | 318.7 → 384.5 |

Without the frame limit GC goes up in 36 (92.9 → 114.1 ms/s) because it runs twice as many frames. Direct calls with 5,000 clones: unheard broadcast 0.11 → 0.013 ms; restart of all 5,000 7.5 → 3.0-3.5 ms. The gains in 25, 26 and 32 are small and may be partly the busy PC in the "before" runs.

- **Where the time went (before):** matching each clone's hat one by one, also for the 20 unheard broadcasts (largest own time, 22% of the profile); on restart, searching the thread list from the start for every clone; joining and hashing a thread ID string up to three times per clone; thread start objects.
- **Built:** matching once per shared set of blocks (this also gives the gain a broadcast index would have); restart tries the place after the last one first; each target remembers its last thread ID; `thread.variables` made on first read; first stack push without a 17-place array; no event array or `splice` array when not needed.
- **Left:** `tryCompile` and `stepThread` (each about 6% of the profile, idle included). Reasoned, not measured: most of that is each thread's own compiled function; sharing it would need a change to the compiler's output. Not tried.

## One broadcast, one receiver (Session 251, section 235)

ScratchBench, warp timer off, before = VM `56421f2`, after = `966b300`, rounds per ms (2 runs each; raw: `bench\scratch-bench\results\before-bcast*.json`, `after-bcast2.json`, `after-bcast3.json`; `after-bcast.json` was disturbed by PC use). sched_pingpong 72.3 / 74.7 → 377 / 446; sched_restart 75.0 / 72.1 → 365 / 437 (site's TurboWarp: 455 / 417, other machine). Cause: compiled broadcasts look their message up by name, which scanned all 133 stage variables (8.8 µs). What is left per round (`bench\bcast-one-probe.mjs`): spread over stepThread, stepThreads, the two compiled scripts, GC and startHats, none above ~15%.

Receivers remembered per message (Session 549, section 528; sched-study harness, turbo, runs per ms, ours / MistWarp): sched_pingpong 620 / 894 → 839 / 877; fan-out, clone and thread tests unchanged.

Thread map entered on demand (Session 550, section 529; same harness, 6 alternating rounds, before / after / MistWarp): sched_clonechurn 249 / 273 / 250; sched_fanout 2843 / 2994 / 1984; sched_fanwait 2924 / 3111 / 1993 (both within noise); sched_pingpong 910 / 881 / 911 and sched_threads (12 rounds) 22538 / 23024: no real change. Making and hashing the ID of a new clone was 334-419 of about 4,000 ns per operation; `target._pmThreads` 12-15 ns, constructor up to 6, `tryCompile` 19-41, `retireThread` 31-50.

## Variables in JavaScript locals inside loops that cannot pause (Session 264, section 245)

ScratchBench in the test app, warp timer off, switch `runtime.pmNoLoopLocals` on / off, alternating, after a warm-up (raw: `bench\scratch-bench\results\s264-*.json`): total 45,706 / 46,030 → 60,871 / 59,736 points (1.33 / 1.30 times), every checksum the same. Per test (two pairs): loops_until / while / foreach 2.8 to 3.3 times, math_collatz 2.9 / 2.7, str_join 2.4 / 2.3, loops_repeat, loops_nested, vars_setchange, list_read 1.9 to 2.2, math_mandel 1.9 / 1.8, algo_primes 1.7 / 1.6, algo_matmul, app_life, vars_many, vars_local 1.5 to 1.6, math_compare 1.5 / 1.3, app_raycast 1.29 / 1.23, app_projection 1.32 / 1.13, math_nbody 1.26, app_ast 1.09 / 0.96 (noise). Slower in both pairs: algo_sieve 0.87 / 0.82, algo_sort 0.83 / 0.92. Sieve alone (`one-vm.cjs`): its usual calls are 1.3 times faster (about 47 against 36 rounds per ms), but of the suite's 7 calls the 4th and 7th run wholly in the engine's middle tier (about 17), where the old code gets its best variant on those calls (about 60); both versions throw their optimised code away each time the timing loop ends ("insufficient type feedback" for the lines after the loop, `--trace-deopt`). Writing the locals as function-level `var` instead of a `let` block gave both outcomes in two runs, so the block is not the cause. Not solved. Idea not built: mark a floor / ceiling / round result as an integer where that is provably right; a throwaway `| 0` made app_raycast with all variables in locals 125 rounds per ms against 115 with the rule and 87 without it.

## Core blocks, second batch (Session 198, section 184)

Before = `--set pmNoCoreInline`, after = none, same build (VM `6d9cfc4`'s code), 3 runs, not marked UNRELIABLE (CPU 21-22% during runs). Project 39: 22 of these blocks in a warp loop. Project 40: 8,000 clones chasing a player, 4-7 of these per frame next to ordinary blocks (the best realistic case, not a typical game). Raw: `bench\results\2026-11-01_141923_s198old.json`, `2026-11-01_142456_s198new.json`.

| Project | work ms before | after | |
| --- | --- | --- | --- |
| 39 loop | 40.89 ±0.63 | 25.86 ±0.25 | -36.8% (24.5 → 38.7 FPS) |
| 40 chase | 12.16 ±0.92 | 7.60 ±0.48 | -37.5% |
| 4, 14, 24, 25, 34 (none of these blocks) | | | no real change |

- A loop of one block hides the cost (`bench\core-cost.mjs`): 40-80 ns per call for the layer, since the JavaScript engine optimises that one call. Mixed scripts pay much more: before the change the profile showed `executeInCompatibilityLayer` 19% self in 39 and 7% in 40, plus its generators and garbage.
- A game with few of these blocks per frame gains in proportion; the 37% is not a general number.

## Core blocks, last batch (Session 199, section 185)

Before = `--set pmNoCoreInline`, after = none, same build, 3 runs; **every comparison was marked UNRELIABLE** (CPU 21-29% around the runs, PC in use). Raw: `bench\results\2026-11-01_150928_s199old.json`, `2026-11-01_151548_s199new.json`, `2026-11-01_153554_s199old2.json`, `2026-11-01_153654_s199new2.json`.

- 41 (18 of these blocks in a warp loop), work ms: 376.88 ±275 → 208.62 ±1.7, repeated 432.81 ±313 → 241.12 ±23. bench's verdict is "no real change" because the old path swung so widely between runs (cause not looked into); after is below before in both rounds.
- 34 (sound) 1.24 → 1.21, 35 (say bubbles) 2.34 → 2.32: no real change, as expected: their own work outweighs the layer. 4, 14, 24, 25: no real change.

## x and y position rounding (Session 200, section 186)

Before = VM `c09e384`, after = the same with section 186, 3 runs, not marked UNRELIABLE. Project 42 does nothing but read x and y (2,000,000 reads per frame): work 4.18 → 5.77 ms, about 0.8 ns per read. Project 4: no real change. Project 25 was called slower (4.51 → 7.39) but has no x or y position block, so its compiled code is unchanged: its work ms varies that much by itself (4.65 to 9.15 this day on the same code).

## Optimized shortcuts (Session 201, section 187)

Before = VM `83f8cd0`, after = with section 187, 3 runs, marked UNRELIABLE (PC busy before the "before" runs). Work ms: 43 (these blocks in a loop) 32.47 → 32.57, 27 1.03 → 1.02, 28 0.30 → 0.33: no real change.

## Set and change volume and sound effect (Session 202, section 188)

Before = `--set pmNoCoreInline`, after = none, same build, 3 runs, not marked UNRELIABLE. Project 44 (the 4 blocks in a warp loop, 20,000 rounds, one sound): work 8.07 → 4.63 ms (-42.6%). 34 and 4: no real change. 35 2.35 → 2.19 is section 185's say blocks (the switch turns those off too), not this change.

## Pure blocks (Session 203, section 189)

Before = `--set pmNoCheapCall`, after = none, same build, not marked UNRELIABLE. Project 45 (10 pure blocks of 8 extensions in a warp loop, 50,000 rounds): work 9.62 ±0.27 → 8.54 ±0.35 ms (-11.2%, 5 runs); an earlier 3 runs 9.22 → 8.67 (-6%, called no real change). 13 and 14: no real change. The switch also turns off section 160, so 22 and 24 say nothing about this change.

## Small pure blocks as inline code (Session 225, section 202)
Projects 108-119 (`make-projects.mjs`, `pmi-`): one extension's small pure blocks, inputs from variables (nothing folded), each answer stored in a variable, 20,000 rounds per frame in a "run without screen refresh" custom block. Work ms per frame. Every comparison was marked UNRELIABLE (PC in use, CPU 18-36%).

With the direct call (step 1, 3 runs): 108 loop only 0.22; 109 loop with 10 "set" blocks 0.36 (one set about 0.7 ns); per call beyond loop and set: 110 Bitwise (12 blocks) 4.93 ms, about 19 ns; 111 True Fantom Math (29) 22.98, 39 ns; 112 Lily's utils (23) 20.70, 44 ns; 113 Utilities (8) 2.78, 15 ns; 114 Text (13) 38.09, 146 ns; 115 Number Utilities (8) 5.99, 36 ns; 116 Graphics 2D (7) 2.93, 19 ns; 117 Text case (4) 9.88, 120 ns; 118 Box2D points (4) 5.40, 63 ns; 119 other maths (geolocation distance, brightness, tween, resolution, smoothing, base, Perlin noise: 13 blocks) 246.55, about 950 ns (Perlin noise's work).

Direct call → inline, same build (`--set pmNoPureInline` for the direct call), each line one pair of results:

| Project | 3 runs | 5 runs | 5 runs | 5 runs |
| --- | --- | --- | --- | --- |
| 111 True Fantom Math | 20.49 → 16.73 (-18.3%) | 22.45 → 16.20 (-27.9%) | | |
| 112 Lily's utils | 18.91 → 16.32 (-13.7%, spread ±1.12) | 20.01 → 16.49 (-17.6%) | | |
| 113 Utilities | 2.47 → 2.10 (-15.1%) | 2.67 → 2.16 (-19.1%) | | 2.76 → 2.28 (-17.4%) |
| 116 Graphics 2D | 3.41 → 2.46 (-27.9%) | 3.72 → 2.61 (-29.8%) | | |
| 115 Number Utilities | | | 5.96 → 5.38 (-9.6%) | |
| 13 Bitwise (and, xor, shift, "is binary", section 118's loop) | 4.63 → 4.11 (-11.3%) | 5.07 → 4.27 (-15.8%) | | 5.32 → 4.49 (-15.6%) |
| 110 Bitwise, all 12 | 4.68 → 5.03 (+7.5%, not real) | 5.66 → 4.97 (-12.2%, spread ±0.94) | 4.82 → 4.81 (-0.2%) | 5.44 → 5.19 (-4.6%, not real) |
| 118 Box2D points | | | 5.34 → 5.73 (+7.3%, one slow run) | 5.84 → 5.94 (+1.8%) |
| 45 eight extensions mixed | 7.78 → 7.32 (-5.9%, not real) | | | |

Kept: True Fantom Math, Lily's utils, Utilities, Graphics 2D, Number Utilities (real in every run, 10-30%), and Bitwise as a judgement call: its operator blocks gain 11-16% (project 13, real three times), while project 110 is dominated by its three text and regex blocks ("to binary", "to number", "is binary"). Dropped: Box2D's point blocks. Saved per inlined call: about 2-7 ns (the call, the arguments object and the extension manager's conversion). Not built, estimated from that: Text (13 blocks, 146 ns each) at most about 5%, Text case about 5%, project 119 under 1%. All projects were at or near the 60 FPS limit, so only work ms shows the change; a game calling these blocks a few hundred times per frame would not notice.

## Answer types re-test (Session 209, on section 193; the final version shipped as section 194, the list dropped)

Work ms per frame, same build, switches through `bench.mjs --set`. `compare` marked the final pairs UNRELIABLE (idle load 17-30%); before / before differed by up to 4% (52: 10%), so only steady changes in both rounds count. Parked answer types: VM `71e388f` brought onto `cf156ca` (159 blocks: 77 number, 82 Boolean); first table 3 runs, two rounds averaged, other groups vs that average.

| Option | Blocks | 22 | 24 | 45 | 52 | 54 | 55 | 56 | 57 | 58 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Full parked list vs none | 159 | -3.4% | -11.5% | 0 | -5.4% (noisy) | -0.2% | +0.9% | -0.4% | | +0.2% |
| Boolean only, vs none (5 runs, 2 rounds; 2 builds) | 82 | -4.3 to -8.2% | -4.4 to -9.4% | ~0 | -2.7 to +0.6% | | ~0 | | | |
| Number only (Boolean off), vs full list | 77 | | +12% (loses Boolean gain) | | +4.8% | +0.5% | -2.4% | | | |
| Trust all plain number / Boolean answers, unsafe, vs full list | 295 | -4% | +1% | | -1% | +1% | +1% | | | |
| Text known (26 plain, 54 pure; own true/false test) | 80 | | | -0.9% | | | | -0.6% | | |
| Never-NaN numbers | 18 | | | 0 | | 0 | +5.8% (one slow run) | | | -2.9% |
| Guarded number / Boolean | 10 | | | | | | | | -2.5% (noise) | |
| Keep variable types across plain calls | | -5% | -1% | | +2% | -1% | -2% | | | -2% |
| Variable types into "if" | | -1% | | | | -1% | -2% | | | |

Final version, VM `c1848f1` (no list): the true/false test of every plain call's answer written out, and variables of known type passed to block inputs without `normalize`. Before = `pmNoPlainAnswerTest,pmNoTypedVariableArguments`; 5 runs, 2 rounds:

| Project | Round 1 | Round 2 |
| --- | --- | --- |
| 22 | 18.79 → 17.74 (-5.6%) | 18.60 → 17.61 (-5.3%) |
| 24 | 6.46 → 5.90 (-8.6%) | 6.47 → 5.73 (-11.4%) |
| 45 | 8.51 → 7.74 (-9.0%) | 8.41 → 7.47 (-11.2%) |
| 52 | 58.53 → 56.18 (-4.0%) | 58.70 → 57.97 (-1.3%) |
| 54 | 30.82 → 31.18 (+1.2%) | 31.21 → 29.30 (-6.1%) |
| 55 | 104.80 → 102.09 (-2.6%) | 105.05 → 99.08 (-5.7%) |
| 58 | 32.30 → 32.00 (-0.9%) | 32.09 → 30.81 (-4.0%) |

Per block (`bench\answer-types-perblock.mjs`, each typed block alone in a loop, about 12 ms per measure, 157 of 159 ran): median gain 0 for both kinds; 6 clearly faster, 3 clearly slower, all within a few ns. Every answer had its declared type with default inputs. So no smaller list exists by block: alone, the JS engine already inlines `toBoolean`; the gain appears in long scripts, and goes to Booleans in conditions, not to numbers. Number conversions gave nothing measurable anywhere.

Scan: of 233 plain `any` blocks the checker proves 0 as number or Boolean (117 can answer another type, 116 need reading by hand; not read). 80 of 280 text blocks provable, gain nil above. Reasoned, not measured: more typed blocks would not beat the written-out test, which already covers every plain call.

Equality of `c1848f1`: `block-eq.mjs auto s209` (everything; interpreted from s204): new vs old 0, new vs interpreted 0 (1 expected); page test: only `SPgeolocation_isAvailiable` (done count 2 | 1, in all modes; seen before). Experiment with all switches: `bench\answer-types-experiment.patch`; projects 54-58 in `make-projects.mjs`.

## Clones+ variable blocks (Session 217, section 198)
Projects 92-103 (`cvi-`, one sprite, 10 clones unless noted). Same build, before = `--set pmNoClonesVarInline`, 3 runs, work ms per frame. CPU load 19-21% (above the 20% busy mark in places), so the exact percentages are approximate; "real" is the tool's verdict.

| Project | Rounds | Direct call | Inline | Change | Verdict |
| --- | --- | --- | --- | --- | --- |
| 95 get main sprite | 200,000 | 8.04 | 4.74 | -41.0% | real |
| 96 set main sprite | 200,000 | 11.66 | 8.21 | -29.7% | real |
| 98 exists, first clone matches | 50,000 | 2.14 | 1.10 | -48.6% | real |
| 99 exists, last clone matches | 50,000 | 9.61 | 7.29 | -24.2% | real |
| 100 get of clone, first matches | 50,000 | 2.64 | 1.75 | -33.9% | real |
| 101 get of clone, last matches | 50,000 | 11.22 ±1.63 | 7.91 | -29.5% | not called real: one slow run; 10.13-10.22 in the two other direct-call results, so about -22% |
| 102 set of clone, 10 clones | 50,000 | 12.72 | 10.43 | -18.0% | real |
| 103 set of clone, 1 clone | 50,000 | 3.91 | 2.82 | -27.9% | real |

Loop-only baselines (direct-call build): 92 (200,000 rounds) 0.67 ms, 97 (50,000 rounds) 0.20 ms. Core variable read / write in the same loop: 93 0.75 ms, 94 0.68 ms. All five blocks passed the 5% bar. What remains in main get (about 20 ns per call) is the `hasOwnProperty` lookup; set also turns the number into text. All projects were at the 60 FPS limit, so only work ms shows the change.

Remembered lookups (Session 218, section 199), same build, before = `--set pmNoClonesVarRemember`, 3 runs, work ms per frame; the tool marks the comparison unreliable (CPU 17-21%), but every change is far beyond the spread:

| Project | Lookup every call | Remembered | Change |
| --- | --- | --- | --- |
| 95 get main sprite | 4.67 | 1.34 | -71.2% |
| 96 set main sprite | 8.21 | 4.81 | -41.4% |
| 98 exists, first clone matches | 1.10 | 0.52 | -53.3% |
| 99 exists, last clone matches | 7.33 | 2.03 | -72.3% |
| 100 get of clone, first matches | 1.80 | 0.64 | -64.5% |
| 101 get of clone, last matches | 8.06 | 2.15 | -73.3% |
| 102 set of clone, 10 clones | 10.53 | 4.17 | -60.4% |
| 103 set of clone, 1 clone | 3.01 | 1.74 | -42.2% |

The lookup was the main remaining cost, so the "about 20 ns" estimate above was right. Not measured: projects that keep creating variables, where the counter moves and lookups are redone.

What "set main sprite" costs (Session 219, projects 104-107, 200,000 rounds, same build, work ms per frame, 3 runs): loop only 0.69; get 1.39; set, fixed text 1.39; set, a variable holding text 1.85; set, a variable holding one number that stays the same 2.17; set, a number that changes every round 4.82; no Clones+ block, core "set" of "join i and nothing" 4.18. So the whole extra cost (4.82 - 1.39 = 3.43 ms, about 17 ns per call) is turning a new number into text inside the JS engine: the conversion alone costs the same without the block (4.18 - 0.69 = 3.49 ms), and a repeated number is much cheaper (the engine remembers recent conversions).
Left as it is: the block must store text, and a stored number is not the same (`-0` and `NaN` give other answers, as do blocks and saved files that see the type). A faster number-to-text written here was not tried: it must match the engine's text for every number, for at most 17 ns per call and only when the number changes on every call. The 0.46 ms of text input (about 2 ns per call) would need a change to `exactString`, which every inline block shares: not worth it.

## Blocks that search by name (Session 211, section 195)
`bench.mjs --only 59-,60-,61-,63-,66- --runs 3`, same build, before = `--set pmNoNameSearchInline`; marked UNRELIABLE (CPU 21% before the "before" run), the large changes are far beyond the spread. Work ms per frame. Projects 59-64 (`make-projects.mjs`): 20,000 rounds per frame in a "run without screen refresh" custom block; 66: 40 clones, each moving, bouncing, asking "touching" and 6 searching blocks per frame (240 calls, generous), 65 the same without them.

| Project | Remove all searches (first build, `name-search-memo.js`) | Section 195: off → on |
| --- | --- | --- |
| 59 Sensing+ list blocks (4 per round) | 17.86 → 2.93 | 17.62 → 5.82 (-67%; 55.4 → 60 FPS, the limit) |
| 60 sprite search (5 per round, not inlined) | 7.76 → 2.58 | 7.73 → 7.52 (no real change, as expected) |
| 61 Variables Expanded (3 per round) | 141.45 → 5.25 | 140.93 → 0.40 (-99.7%; 7.0 → 60 FPS) |
| 62 Sound Expanded (2 per round, not inlined) | 1.28 → 3.13 (remembering costs more) | not run |
| 63 is message received (2 per round) | 53.00 → 0.90 | 53.07 → 0.18 (-99.7%; 18.6 → 60 FPS) |
| 64 loop only | 0.12 | not run |
| 65 game without them | 0.12 | not run |
| 66 game with them | 0.37 → 0.14 | 0.37 → 0.14 (-63%) |

A game gains 0.23 ms in a 16.7 ms frame at this generous call count (66 stays at the 60 FPS limit either way, about 1.4% of the frame): it would not notice. A script calling these blocks thousands of times per frame would. Per call: Variables Expanded about 2.3 µs, messages 1.3 µs, list blocks 0.2 µs, sprite search 50 ns.

## Repeated searches and parses (Session 212, section 196)
`bench.mjs --only <projects> --runs 3`, same build, before = `--set pmNoSearchParseInline`. Work ms per frame; marked UNRELIABLE when the PC was busy before a run (all three rounds were or may have been), the changes are far beyond the spread. Projects 67-91 (`make-projects.mjs`): 20,000 rounds per frame in a "run without screen refresh" custom block. Project 80, the loop alone: 0.11.

| Project | Off → on |
| --- | --- |
| 82 Variables Expanded set | 29.34 → 0.21 (-99%; 33.4 → 60 FPS, the limit) |
| 83 set color | 29.25 → 0.15 (-99%) |
| 84 swap | 31.57 → 0.17 (-99%) |
| 85 is showing | 55.43 → 0.14 (-99.7%; 17.8 → 60 FPS) |
| 86 slider min/max | 55.32 → 0.15 (-99.7%) |
| 87 is button pressed | 61.57 → 0.16 (-99.7%; one slow "off" run) |
| 69 Timers read (3 blocks) | 4.24 → 2.04 (-52%) |
| 70 Timers commands (4 calls) | 5.42 → 4.10 (-24%) |
| 74 Keys+ are keys pressed (2) | 7.31 → 2.51 (-66%) |
| 75 Keys+ time of keys | 5.35 → 3.09 (-42%) |
| 91 Keys+ keys hit | 5.89 → 3.35 (-43%) |
| 76 3D Math add, dot, length | 7.44 → 2.45 (-67%) |
| 88 3D Math normalize, rotate, set sprite position | 11.87 → 8.86 (-25%, on-spread ±0.78) |
| 77 shuffle (sort) | 3.34 → 2.04 (-39%) |
| 78 translation with data | 6.40 → 4.68 (-27%) |
| 81 parseJSON, fixed text, path from a reporter | 17.47 → 7.34 (-58%; 55.8 → 60 FPS) |
| 89 List Tools set list to array | 1.61 → 0.38 (-76%) |
| 90 Shovel Utils set list | 29.12 → 26.75 (-8%) |

Already at the empty loop's cost with fixed text, so not changed (constant folding): 71 parseJSON with a fixed path 0.12, 72 Color Master 0.13, 73 graph 0.12. Keeping the timers with a `Map` instead (first look, `search-parse-memo.js`) made them slower: 69 4.25 → 5.73, 70 5.31 → 10.40. No game-shaped project was measured for these blocks; section 195's game gained 1.4% of a frame at a generous count, so expect a stress loop to notice this, not an ordinary game.

## Tune Shark keeps the run, two more plain blocks (Session 365, sections 346, 347)

`bench.mjs --only 120-,121-,51- --runs 3`, before = a build with the old block lists (VM `e04f9dc`), after = sections 346 + 347; both marked UNRELIABLE (idle CPU 27-28%). New stress projects (`make-projects.mjs`, a "run without screen refresh" custom block in a sprite and 4 clones): 120 (Tune Shark's newly run-keeping blocks between 3D Math plain calls, on an imported 2 s sound, with empty and missing names, 4,000 rounds): work 103.57 → 102.48 ms (no real change: the audio-node work dominates); 121 (`tweenVal` and `changeV` with nothing stored, as values and in comparisons, 40,000 rounds): work 20.57 → 15.93 ms (−23%, 47.5 → 61.1 FPS, the limit); 51 (guarded mix): work 9.27 → 8.13 ms (±13% spread, not a real change). Project 51 had frozen the app since section 265 (pen colour parameter given as an input, the compiler warned on every call); fixed in `make-projects.mjs`.

## Two more plain blocks (Session 208, section 193)

`bench.mjs --only 53- --runs 5`, before = the build without the change (VM `be819bb`), after = with it; `compare` marks it UNRELIABLE (load differed). Project 53 (Hyper-Sense "is scrolling" × 2 and Pen Papers "create paper" with an existing name, 100,000 rounds per frame in a custom block): work 15.00 ±1.11 → 11.59 ±0.32 ms (-22.7%, "real"; both at the 60 FPS limit). A stress case: a game that asks a few times per frame gains nothing it can feel; "create paper" is normally called once.

## More kinds keep a run of plain calls (Session 207, section 192)

`bench.mjs` on one build, before = `--set pmNoSetupKinds`, not marked UNRELIABLE (CPU 16-19%). Project 52 (plain calls mixed with motion, looks, list and "and"; `52-plain-mixed-loop`), frame ms, 5 runs: 65.04 → 56.68 (-12.9%, real); first round, 3 runs: 66.54 ±6.90 → 56.57 (-15%, too noisy to count). 3 runs, no real change: 20 work 11.49 → 11.35, 22 frame 18.20 → 18.25, 24 work 6.24 → 6.22.

## Guarded and branch calls (Session 206, section 191)

Before = `--set pmNoCheapGuarded` (only these calls), after = none, same build; `compare` marks both rounds UNRELIABLE (idle CPU 21-24% before the runs), but the two rounds agree. New project 51 (9 guarded blocks of 4 extensions, pen, Motion Expansion, Tween, Sharktilities, in a warp loop, 50,000 rounds; at the 60 FPS limit, so work ms): 12.62 ±0.39 → 9.86 ±0.08 (-21.9%, 3 runs), then in reverse order 12.63 ±0.09 → 9.87 ±0.08 (-21.9%, 5 runs). Project 23 (branch blocks): 5.75 ±0.10 → 5.03 ±0.53 (-12.4%, 3 runs), 5.67 ±0.24 → 5.60 ±0.28 (-1.1%, 5 runs): no real change.

## Collision grid (Session 205, section 190)

Question: does a grid help when the candidate set is large? Tools: `bench\game-bench.mjs`, `bench\touch-probe.mjs` (new, CPU profile), `bench\grid-eq.mjs` (new, equality). 3 runs each, RTX 4060. Reliability flags: baseline capped marked UNRELIABLE, uncapped marked UNRELIABLE, scaled marked UNRELIABLE (idle load 25-35%); before/after: off not marked, on marked UNRELIABLE, scaled off marked UNRELIABLE, scaled on marked UNRELIABLE. Gains this large are well above that noise, small differences are not.

Measured, current engine (selection = profiler samples in `_candidatesTouching` or `_cachedCandidatesTouching`, share of the samples in `Runtime._step`):

| Project | FPS capped | Max FPS | Work ms | Selection share | Selection ms |
|---|---|---|---|---|---|
| 46 | 62.5 | 414 | 2.1 | 27% | 0.58 |
| 46 ×8 | | 43 | 21.6 | 30% | 5.79 |
| 47 | 9.1 | 8.9 | 116 | 77% | 74.0 |
| 48 | 38.7 | 42 | 23 | 77% | 18.1 |
| 48 ×2 | | 11 | 90 | 77% | 65.8 |
| 49 | 21.3 | 21.8 | 45 | 58% | 29.2 |

Reasoned: the true share in 47-49 is higher, since `isTouchingDrawables` itself takes another 13-15% and its only loops there are the `filter` before the full check and the pixel test. The split between functions inside (for example `_touchingBounds` 42% in 48, called once per question) is not to be trusted: the optimiser merges functions. The touching cache does not absorb this: each clone moves before it asks, so the table of sections 39-42 is out of date at each question and the full check runs (`_cachedCandidatesTouching` under 1%, `_candidatesTouching` 58-76%). Project 26's "1.0 ms" could not show this: its list holds one sprite.

Decision: build. Selection is far above 5% in every new project. In 46 (one asker) it is real but small in ms; there the grid stays off, since a single question per frame gains nothing.

Before/after, same build, `--uncapped`, before = `--set pmNoTouchingGrid`:

| Project | Work ms | Max FPS |
|---|---|---|
| 47 swarm | 100.7 → 5.2 | 9.9 → 189 |
| 48 far apart | 22.5 → 1.1 | 44 → 865 |
| 48 ×2 | 89.4 → 2.1 | 11.2 → 461 |
| 49 packed | 43.0 → 30.4 | 23.2 → 32.7 |
| 50 swarm with changing list | 119.8 → 5.8 | 8.3 → 171 |
| 46, 46 ×8 (grid not used) | 1.7 → 1.9, 20.4 → 21.2 | 533 → 501, 48 → 46: no real change expected (same path) |
| 26, 32 | 2.1 → 2.2, 2.4 → 2.3 | no real change |
| 25 (5 runs, repeated) | 5.6 → 5.1 | 176 → 191; the first 3-run try read 6.2 → 7.5 with 72% CPU load during it |

The "off" column still has the cost added to every move (two counters, `_skin` accessor), so it cannot show that cost; 25 against the Session 195 figures is the only hint (not compared, other builds). A first version made 49 worse (50 → 90 ms, every question visited the clones several times and sorted them); it now compares the list directly when the cells near the asker hold more entries than the whole list. 49's gain comes from skipping the `filter` and the preparing, not from the grid. GC in 50 goes from 7 to 12 ms/s (longest pause 5 → 13 ms). Not improved: touching color, "touching point", lists under 64, lists asked fewer than 32 times per frame.

## Shared definitions for Motion, Looks, Sound (Session 309, section 292)
Compiled code byte-for-byte identical before / after (109 bench projects, every moved block), so compiled speed is unchanged by construction; measured anyway, before = fresh build of VM `fd237cc`, after = the change, same day. ScratchBench (warp timer off, 2 pairs; raw `bench\scratch-bench\results\s309-*.json`): the 39 non-scheduler tests geometric mean 0.999 / 1.004, every checksum the same; total 66,534 / 67,063 → 72,689 / 72,505 only through the `sched_*` tests (they count frame-loop rounds and move with the PC's state). `bench.mjs --runs 3` on 21 projects (raw `bench\results\2026-11-18_051528_s309-before.json`, `..._054048_s309-after.json`): no project slower; 4, 40, 114 "faster" by 10–13% work ms at the 60 FPS limit with identical code (noise of the JS engine's warm-up).

## Shared definitions for Sensing, Control (Session 310, section 293)
Compiled code identical before / after for 108 of 109 bench projects (project 8: "distance to" passes the sprite to its helper), so compiled speed is unchanged by construction; measured anyway, before = fresh build of VM `e0c2d65`, after = the change, same day. ScratchBench (warp timer off, 2 pairs; raw `bench\scratch-bench\results\s310-*.json`): the 39 non-scheduler tests geometric mean 1.002 / 0.994, every checksum the same; total 67,223 / 67,709 → 66,966 / 66,940. `bench.mjs --runs 3` on 21 projects (raw `bench\results\2026-11-18_065147_s310-before.json`, `..._073646_s310-after.json`): no real change except 54-answers-in-vars +4.0% "SLOWER (real)" with identical compiled code and no Sensing or Control block; measured again (`..._081313_s310-after-54.json`): +2.0%, no real change (noise).

## Ranking of the remaining ideas (Session 176)

The sizes of costs are measured; every gain below is a guess until built.

| Rank | Idea | Evidence | Measured or guess |
|---|---|---|---|
| done | Thread map kept up to date, not rebuilt every frame (section 168) | 17.8% of 25, ≈ 25% of engine work in 29 | measured above |
| done | "If on edge bounce" asks a quick box first (section 172) | project 25: work 11.1 → 7.1 ms, max FPS 96 → 153 | measured (the "before" max FPS run is marked UNRELIABLE) |
| done | Clone deleting and creating (section 171); pool of clone objects not built, see above | project 32 at ×4: 11 → 60 FPS | measured |
| done | Fewer GC pauses (section 173) | 27: the lost frame at 26.5 s gone; 25: garbage 2.3 → 0.8 MB per frame, GC 3.1 → 1.4 ms/s | measured |
| done | Faster start (section 174, Session 187) | editor cold start 4.2 → 3.05 s; game 1.83 → about 1.6 s | measured, see "Start-up" |
| done | Collision grid (section 190) | project 47: work 100.7 → 5.2 ms; earlier "1.0 ms" evidence could not show it (one candidate) | measured, see "Collision grid" |
| no | Typed variables / number lists (speed) | upper limit: ordinary "forever" loops 1.01 times, ScratchBench 1.02 to 1.06 times | measured, not worth it: see "Project-wide types" |
| 8 | Custom block inlining | 27,000 calls 0.7 ms | measured: small |
| done | A custom block calling itself calls its own function by name (section 248, Session 267) | ScratchBench algo_fib +22–29%, algo_ack +13–20% (3 pairs in the app); one call 4.2 → 3.5 ns (fib), 5.6 → 4.7 ns (ack). Not worth it, measured: leaving out the `thread.spoofing` check (±0) and remembering other custom blocks' functions (app_ast ±0) | measured |
| 9 | Worker for rendering | at most draw's 2.1 ms in 25 | gain limit measured: small now; large change |


## Start-up (Session 187)
Real cold starts (process started afresh on the hidden desktop, RTX 4060), not page reloads: a reload is 370 ms and hides most of this. Tools: `docs/PROCEDURES.md` "Start-up".
- Editor, before: 4.2 s = 1650 ms before the page starts + 2500 ms page. After: 3.05 s = 840 + 2200.
- Built: `unzipper` loaded on first use (-800 ms, process part); audio service started early (first AudioContext 370 → 40 ms; tiny game 1830 → 1530-1630 ms to loaded).
- Left, not built: 860 ms is the page blocked on the GPU process's start (`isSupported`'s WebGL context in the first React render). `--disable-gpu` saves 950 ms (not usable), `--in-process-gpu` 400 ms (not used: a GPU crash would take the page with it); Graphite, Vulkan, ANGLE D3D11, shader cache, driver workarounds, GPU sandbox, high-performance GPU: no clear change. Idea: make the WebGL context after the rest of the first render, so the two run side by side (at most about 700 ms, a reasoned limit); the VM needs the renderer while loading a project, so it is a larger, riskier change.
- V8 code cache, skipped: on a restart the saved cache was not used for pages served through our handler (seen in traces; the likely cause, Chromium's check of the response's time, was not confirmed). Giving https the `codeCache` privilege makes it survive (3.8 MB read back), but cold start stayed 3.3 s: only 200-240 ms of the start is compiling and that cache holds few functions. With eager compile and script streaming off, compiling falls to 52 ms but the load event comes later (2430 → 2570 ms). No gain.
- Games ship compiled and without the compiler (section 503, Session 522), Windows games without "Protect project", process start to first frame, old and new in turn, median (range): one-costume game 480 (421-1012) → 467 ms (439-838), 9 starts each: no clear change; project 37 with tiny pictures (264,005 blocks) 2460 (2342-3437) → 1124 ms (1040-2039), 5 starts each. HTML export: small 3,218,490 → 2,984,655 bytes, big 6,946,115 → 3,003,219; protected small 3,221,211 → 2,986,926, big 3,239,790 → 3,005,410 (these were compiled before, so only the compiler left). Windows zip: small 162,720,826 → 162,663,684, big 165,701,416 → 162,678,591.
- SVG costumes as pictures at export, skipped: a 60-SVG + 30-WAV game (8 MB) is only about 100 ms slower to load than a one-costume game, since costumes wait for first use. One 200×200 SVG with 40 paths costs 14-40 ms on first use, the same PNG 1 ms, but a PNG loses sharpness when the sprite is drawn larger than the picture, a visible change; keeping both is a large change. Offer again if a game shows hitches from first use.
- Compressed sounds (section 504, Session 523; skipped in Session 187): the 60-SVG + 30-WAV game (30 × 3 s mono, `start-make.cjs x.sb3 60 30 3`), option off → on: one HTML file 12.72 → 4.50 MB, Windows zip 170.5 → 163.9 MB (its assets 8.28 → 1.45 MB). Loaded: HTML in Edge 381, 375, 390 → 266, 277, 274 ms (3 each); Windows 400-1029 → 400-646 ms (7 and 8 starts, spread larger than any difference: no clear change). Decoding all 30: 22 → 20 ms. A 49 s stereo WAV: 8.68 → 0.80 MB, decoding about the same (190-300 ms for both).
- Protected games read with AES-GCM and shared parts (section 505, Session 524): 2201 costumes + 200 sounds (57 MB) in Edge, page opened to project loaded, old and new in turn, 7 starts each, median: zip 2179 → 767 ms, HTML 2394 → 1021 ms (ranges do not overlap); small game (30 SVG, 10 sounds, 9 starts) 365 → 329 ms, near the spread. On its own, decrypting 47 MB: ChaCha20 205 ms on the main thread, AES-GCM about 45 ms beside it; JSZip unpacking 417 ms, which was the bigger cost. Decrypting costumes and sounds only when first shown or played could save at most those 45 ms: not built.

## Variable types across custom block calls and extension blocks (Session 505, sections 244 and 247, both removed)

VM `0cc9f24`, same build, switch on (section off) against off (as shipped). Both sections gained nothing measurable, so section 487 removed them. Raw: `bench\results\2026-12-23_*_s505-*.json` and `s505r-*`, `bench\scratch-bench\results\s505-*.json`.

- **Where the code differs** (`switch-diff.mjs`, 213 projects): 244: projects 5, 27, 28, 29, 30, 126 (timer on: not 27, 126), 10 regression projects, 1 of 1,475 scripts of the big real project (`saga`), of ScratchBench only the functions of app_ast. 247: 22, 24, 52, 55, 58, 120, 121, 126 (timer on: not 126), nothing in ScratchBench, saga, regression projects or the big project 37. The change is mostly `+x.value` → `x.value` or a compare helper → `<`: a conversion the JavaScript engine already makes nearly free for a number.
- **244, projects** (work ms, 3 runs; warp timer off, not marked unreliable): 5 7.80 → 7.83, 27 0.41 → 0.41, 28 0.24 → 0.26, 29 1.10 → 1.14, 30 1.21 → 1.24, 126 0.05 → 0.05: no real change. Timer on: 5 8.27 → 8.15 (marked UNRELIABLE), 28 / 29 / 30 repeated on an idle PC 0.27 → 0.28, 1.00 → 0.94, 1.13 → 1.09: no real change.
- **244, ScratchBench**: app_ast 1.006 times (median of 4 runs each, warp timer off), 1.01 (2 runs, timer on). All 39 tests: 0.994 (geometric mean, timer off), 1.004 (timer on), every checksum the same. Single tests with identical code moved by 0.72 to 1.10 times between the two halves: with the timer off this benchmark only shows large differences, so check first which test's code really changes.
- **247, projects** (ms per frame or work ms): timer off 120 54.72 → 55.15, 22 10.62 → 10.55, 52 26.00 → 26.47, 55 101.56 → 102.16, 58 29.54 → 29.36, 126 0.05 → 0.05: no real change (marked UNRELIABLE: 35% load before the second half, the load during the runs was equal). 121 and 24 repeated twice on an idle PC: 121 8.21 → 8.17 and 8.13 → 8.07, 24 5.98 → 5.96 and 5.74 → 6.07: no real change. Timer on, all but 126 between -2.6% and +3.9%: no real change (UNRELIABLE for the same reason).
- With 3 runs the smallest change these projects can show is about 3 to 10%; a smaller gain or loss cannot be ruled out.
- **Compile time** (every script, warp timer off, with the section → without): ScratchBench 92.7 → 91.0 ms (244), 92.7 → 93.2 (247); saga 367 → 367 and 369 ms; project 37 (264,005 blocks, pictures made tiny) 2,438 → 2,441 and 2,475 ms. Timer on: ScratchBench 61.1 → 58.4 ms (244), otherwise within the spread.

## Warp timer: custom blocks that call custom blocks with loops (Session 517, section 499)

- **In the test app, 10 small cases** (`bench\warp-timer\calls-app.mjs`, same build, old form with `runtime.pmNoQuickCalls`, two runs the same within 7 %), times the speed of the old form with the timer on: three custom blocks deep 4.8, recursion that branches 4.8, a custom block without a loop between two with loops 4.3, a small loop called in a loop 3.7, a custom block that returns a value 3.6, prime test 3.0, expression parser 2.6, quicksort 2.4, long loops called 1.2, search in a list 1.05; average 2.80. With the timer off the same cases reach 4.1, so about two thirds of that speed (before: one quarter).
- **From the VM source, against the version before** (`cb.sh`): average 2.73, timer off 3.49.
- **ScratchBench, warp timer on** (`s517-old`, `-new`, `-old2`, `-new2`): app_ast 1.72 and 1.72 (the only test of this kind), math_mandel 0.88 and 0.88 (the loop's code is the same, only the function around it is a plain one; not seen from the VM source: 1.00), the total 1.05 and 1.01. Timer off: unchanged code.
- **Whole projects** of `bench\projects` with custom blocks (5, 27, 28, 30): the same time per frame with all three settings: they spend it on drawing and small scripts. There is no large real project with nested custom blocks in the test folder.
- **What costs what:** `yield*` into a custom block's generator costs far more than a plain call, even when nothing ever pauses; the plain function answers "not finished" only when the clock says so, and only then generators are made, one for each unfinished call.
- **Compiling:** the same time as before (ScratchBench 143 / 104 / 100 / 90 against 149 / 105 / 106 / 87 ms for four loads), although such custom blocks are written twice (code 343 → 479 kB): the second form takes over the first one's loops, and short loops are written once.
- **Tried and dropped:** see the archive, Session 517.

## Warp timer with its pauses outside of the rounds (Session 513, section 496)

- **In the test app, ScratchBench, warp timer on** (same build, old form with `runtime.pmNoPauseOutside`, two pairs in turn; raw: `bench\scratch-bench\results\s513-*.json`): 10,620 → 18,795 and 10,583 → 18,186 points, 1.77 and 1.72 times. By group (both pairs): loops 4.9 / 4.4, variables 2.7 / 2.4, math 1.6 / 1.6, text 1.4 / 1.5, lists 1.4 / 1.4, algorithms 1.7 / 1.8, apps 1.6 / 1.5, scheduler 1.0. Single tests: app_life 3.3, algo_matmul 2.7 to 2.9, algo_sieve 2.7, app_raycast 2.3, algo_primes 2.2, algo_sort 1.3 to 1.7, app_brainfuck 1.3; unchanged: app_ast, algo_fib, algo_ack, app_projection (0.93 / 1.06), str_contains, list_search, list_insdel. Every checksum the same.
- **Warp timer off:** 19,952 → 20,315 (one run each, noise); the code written for all 39 tests is byte for byte the same. With the timer on the score is now 0.91 of the score with it off (before 0.53).
- **What costs what** (loops written by hand, app's V8): a `yield` anywhere in a loop keeps the engine from holding variables in registers (222 → 500 million rounds/s once it is outside); a clock call in the loop costs too, even when it hardly ever runs, and 60 ns when it does; counting every round 0.3 to 0.6 ns.
- **Tried and dropped:** guards inside the loops to jump back in (1.3 times only: they spoil the types); counting the length of every text that is converted to a number (list_read 0.35, matmul 0.65 of the speed without; replaced by measuring how long the work took); reading the clock every 30,000 instead of 100,000 units (about 0.92).
- **Compiling** warp loops takes longer: ScratchBench, nearly only such loops, 85 scripts: 20 to 40 → 90 to 200 ms once per load, code 134 → 337 kB; loops nested 2 to 6 deep 3 to 7 ms instead of 1.
- **Not sped up here:** loops that call a custom block which has a loop of its own (app_ast, recursion: done in Session 517, below), loops with extension blocks, broadcasts, clones or "exit loop".

## Four compiler speedups from TurboWarp / MistWarp, one left out (Session 512, sections 492 to 495)

- **In the test app, ScratchBench, all four together** (raw: `bench\scratch-bench\results\s512-*.json`): warp timer off 16,605 → 18,208 and 20,635 points (1.10 and 1.24 times, one run before, two after), on 10,122 → 10,826 (1.07, one run each); every checksum the same. Single tests move by up to 20% between runs (list_append 0.80 in one run, 1.28 in the next).
- **Each alone, VM source without the app** (small tests against the old code, warp timer off, 3 to 5 rounds): repeat 1.4 (empty loop) to 4.2 times (short loops in a loop); fixed text lowered at compile time 1.3 to 2.9; "letter of" 1.0 to 2.8; list search 1.8 to 4 for numbers written as text and for text, "contains" with the exact text 20 to 25, lists of numbers 1.0 (contains 0.9: about 1 ns per search), long unchanged lists 1.0 (their lookup table answers). Timer on: repeat 1.0 to 1.1 (the stuck check costs more than the count), fixed text 1.2 to 2.0, letter 1.3 to 2.3, list search 1.8 to 26, contains with numbers 0.9.
- **Each alone on 39 ScratchBench tests, no app** (3 rounds side by side, geometric mean): warp timer off 1.10 / 1.03 / 1.01 / 1.03, together 1.14; timer on (2 rounds) 1.06 / 1.05 / 1.04 / 1.05, together 1.07; with the timer on a copy of the old code against itself gave 1.00 and 1.02, single tests ±14%.
- **Why the first version slowed list_search and app_raycast:** most likely the converted search value was prepared even when the first item matched or the list holds only numbers (first item 4 times slower, number lists 1.6 times slower). The shipped one checks the first item and keeps the old loop for numbers: 1.02 and 1.08.
- **Linking a compiled script once per sprite (not built):** without checks a replaced variable is written to the old object (shown by a test). With MistWarp's checks a large script's start goes from about 980 to 620-790 ns, a small one from about 390 to 390-425 ns, and custom blocks must look the thread up on every call: algo_fib 0.87, algo_ack 0.88 times.

## Project-wide types (Session 507, study only: verdict NO, nothing built)

The idea: a variable that every block in the project only ever sets to a number counts as a number everywhere, also after a pause; the same for lists. The rule agreed beforehand: worth building only if most variables in real projects qualify and hand-edited projects gain clearly more than 10 %. The gain fails, so the answer is no, also for packaged games only. Code: VM `573071c` (sections 244 and 247 already removed).

**How many qualify** (measured, `bench\project-types-scan.cjs`; strict = provable with little work, lenient = also items of number lists and custom block inputs that get a number in every call). Only two real games were on this PC and no project of the owner, so this half rests on thin evidence; it does not decide the verdict.

| Project | Variables strict / lenient | Lists strict / lenient | Why the others do not |
|---|---|---|---|
| saga (real, 12,816 blocks) | 22 of 22 / 22 | 1 of 1 / 1 | - |
| pen-dolphin-3d (real, small) | 13 of 13 / 13 | none | - |
| Simple3D template (example file) | 5 of 5 / 5 | none | - |
| ScratchBench | 91 / 101 of 108 | 14 / 21 of 22 | item of a list 11, starting value is text 7, text typed in 5, custom block input 5, text 4, set to another such variable 4 |
| 27 raycaster | 11 / 12 of 12 | 2 of 2 / 2 | item of a list 1 |
| 28 tile map | 9 / 11 of 11 | 1 of 1 / 1 | item of a list 2 |

No project here had a disqualifying extension block, cloud variable, shown list, "set [property] of" or name worked out at run time (the scan finds them in a planted test project). Saga has only 60 data blocks and 4 variable reads inside "forever": its work is looks, motion and sound, so faster variables cannot help it much (reasoned from the block counts, not timed).

**The gain, an upper limit** (measured; the compiler was made to write the code it could write if the lenient set always held numbers: NaN ruled out, a missing list item gives 0, nothing checked; normal and forced runs alternating, `bench\project-types-measure.mjs`, `project-types-force.js`). Script time, medians:

| Project | Warp timer off | Warp timer on (the editor's setting) |
|---|---|---|
| 3,000 clones doing only arithmetic in "forever" (made as the best case) | 0.462 → 0.507 ms (3 runs) | 0.470 → 0.463 ms, 1.01 times (8 runs; 3 earlier runs said 1.13) |
| 27 raycaster | 0.385 → 0.381 ms, 1.01 times (3 runs) | 1.073 → 0.966 ms, 1.11 times (3 runs) |
| 28 tile map | 0.150 → 0.130 ms, 1.15 times (3 runs) | 0.142 → 0.142 ms (5 runs; 3 earlier runs said 1.01) |
| pen-dolphin-3d | not run | 0.080 → 0.076 ms, 1.05 times (3 runs) |
| ScratchBench, 39 tests (geometric mean, without `sched_*`) | 1.057 times (2 pairs: 1.054, 1.059) | 1.020 times (3 runs each, medians) |

- The best case runs the same kind of code with both settings; single runs of it spread from 0.37 to 0.55 ms in both versions, so 0.91 and 1.13 are noise and the 8 runs count. The tile map's 1.15 (timer off) is within its spread too.
- ScratchBench, over 1.10 in both pairs with the timer off: algo_sort 1.58 / 1.40, math_collatz 1.51 / 1.55, algo_ack 1.22 / 1.22, app_projection 1.21 / 1.21, loops_while 1.17 / 1.23, algo_matmul 1.18 / 1.17, algo_fib 1.17 / 1.18. Timer on, medians: algo_matmul 1.26, loops_repeat 1.25, algo_ack 1.22, algo_fib 1.16, loops_empty 1.12; slower: loops_while 0.75, loops_ifelse 0.86. Whole runs of the same code differed by up to 14 % with the timer on. The other tests did not move clearly.
- algo_fib and algo_ack do nearly all their work on custom block inputs, so their gain probably comes from typed inputs, not variables (reasoned from their code, not measured apart).
- Results stayed the same: every ScratchBench calculation checksum, and all variables of the three made projects after 60 steps. In pen-dolphin-3d two variables differ, also between two normal runs (it uses the timer).
- Why so little (reasoned): the change is mostly `(pmNum = +x.value) === pmNum ? pmNum : 0` → `x.value`. Each variable already has a class of its own (section 226), so the JavaScript engine sees that it always holds numbers and makes the conversion nearly free, as sections 244 and 247 showed. JavaScript locals (section 245), the large gain, are not possible across a pause: other scripts must see the variable.

**What a real version would need** (from reading the code):
1. One place for every write from outside compiled code. Today there are many: `vm.setVariableValue`; the editor's own `setVariableValue` (`variable-utils.js`: sliders, list editor), the Variables tab and the variable manager addon; cloud updates (`io/cloud.js`); "set [property] of"; loading a project, sprite imports; and extensions. Recount: 41 of 1,582 extension blocks are marked as writing variables (46 of 2,196 in November); 18 of them write stores of their own (timers, More Events messages), so 23 really write project variables or lists: Variables & Lists 15, Clones+ 4, Simple3D 2, Tween 1, Scenes 1.
2. Throwing compiled scripts away in every sprite when an edit or a written text breaks an assumption. Today an edit empties only the edited sprite's cache (`Blocks.resetCache`), and a running script keeps its old code until it ends, so running scripts would have to be restarted or switch in mid-run.
3. Converting starting values kept as text ("5": 6 of saga's 23, 5 of pen-dolphin-3d's 13) at load, and another answer than "" for a missing list item, or a check at each one.
4. A whole-project analysis before the first script is compiled, redone after edits, and a fuzz test that breaks the assumptions on purpose.

**Packaged games only**: no edits, so point 2 falls away, and `compiled-table.js` already compiles the whole project at export. Points 1 (cloud, sliders, a shown list edited by the player, extensions), 3 and 4 stay. The gain is the same code's gain (about 1.06 times on ScratchBench with the timer off, nothing on ordinary "forever" loops): also no. A packaged game itself was not timed.

Look again only if a real project shows script time dominated by number conversions. The scan runs on any project in seconds: `node bench\project-types-scan.cjs --list <file>`.

## Finer number facts in the compiler (Session 265, section 246)

ScratchBench in the test app, warp timer off, switch `runtime.pmNoNumberFacts` on / off, alternating, after a warm-up (raw: `bench\scratch-bench\results\s265-*.json`): total 62,765 / 63,057 → 64,436 / 64,707 points (1.03 times both pairs), every checksum the same. First pair per test: app_life 1.31, math_compare 1.30, loops_ifelse 1.23, list_replace 1.21, list_read 1.19, algo_sieve 1.19, math_arith 1.09; math_trig 0.90 (its code is unchanged: noise of a single test); the rest within 5%. Code changed in 58 of 328 scripts of the VM regression projects (60 with the warp timer off) and 10 of 85 of ScratchBench.

## Code-area drawing (Session 329, section 312; `bench\blocks-trace.mjs`)

Window 1100 × 800 CSS px (scale 1.4), 75 Hz screen (13.3 ms frames), one run each, build before = GUI `ed51730`, after = section 312. Raw: `benchesults\blocks-trace_before.json`, `blocks-trace_final.json`. Frame interval p50 / p95 in ms; busy = main thread ms in the phase.

| project | phase | before p50 / p95, busy | after p50 / p95, busy |
|---|---|---|---|
| 5 × 1,000 blocks | scroll (120 wheel steps) | 13.4 / 53.4, 6,759 (paint 6,079) | 13.4 / 26.9, 3,900 (paint 1,084) |
| 5 × 1,000 blocks | drag a whole script (60 moves) | 854 / 894, 52,568 (paint 48,871) | 13.4 / 26.8, 1,821 |
| 5 × 1,000 blocks | pan (60 moves) | 53.4 / 80.1, 3,878 | 26.6 / 40.2, 2,191 |
| 5 × 1,000 blocks | zoom (40 Ctrl+wheel) | 13.5 / 307, 5,542 | 13.4 / 227, 4,507 |
| 200 × 25 blocks | all phases | unchanged (scripts were already hidden whole by scratch-blocks) | |
| default (empty) | all phases | unchanged | |

Load: 5 × 1,000 blocks 7.7 s, 200 × 25 blocks 2.1–2.9 s, both before and after (noise between runs about ±1 s); DOM nodes and heap unchanged (about 106,000 nodes, 65 MB). Found while measuring, not changed: (1) zoom cost is Chrome laying out every displayed SVG text again at the new scale (a forced layout inside `Toolbox.getWidth`'s `offsetWidth`, section 11, only moves it: caching that width changed nothing); (2) loading 5 scripts of 1,000 blocks takes 3–4 × as long as 200 scripts of 25 (not investigated: probably every added block redraws the blocks above it); (3) Chrome walks a group's whole DOM subtree, hidden parts included, when the group's display changes or when the drag surface moves (35 ms per move for 1,000 dragged blocks), which is why section 312 hides leaves and takes the dragged part out.

## Code-area drawing, second round (Session 349, section 331; `bench\blocks-trace.mjs`, `bench\s349\prof.mjs`)

Same window and projects as above; before = GUI `1534fe1` (2 runs, `blocks-trace_base2.json`), after = section 331 (3 runs, `blocks-trace_new2.json`, `new3.json`). Ranges over the runs. Type = 60 digits into a number field, one key every 25 ms (real key events), field 7 blocks down a 25-block script (many) or 301 blocks down a 1,000-block script (huge). Drawings = `BlockSvg.renderDraw_` calls. Scroll JS = JavaScript time in a CPU profile of 120 wheel steps (`s349\prof.mjs scroll`, huge).

| project | phase | before | after |
|---|---|---|---|
| 5 × 1,000 | type | wall 12.0 s, busy 11.8 s, frames p50 67–80 / p95 134–147 ms, 54,237 drawings | wall 4.7–5.8 s, busy 4.3–5.3 s, p50 27–54 / p95 80–107 ms, 16,665–18,180 drawings |
| 200 × 25 | type | busy 3.1–3.4 s, p50 26.7 ms, 1,611 drawings | busy 1.8–2.9 s, p50 13.4–14.1 ms, 504–540 drawings |
| 5 × 1,000 | scroll | JS 2,350–2,540 ms, busy 4.2–5.0 s, p95 27–40 ms | JS 317 ms, busy 2.6–3.5 s, p95 13.7–26.8 ms |
| 200 × 25 | scroll | busy 3.8 s | busy 3.4–3.9 s (paint-bound, no clear change) |
| 5 × 1,000 | zoom | busy 4.7–4.8 s, p95 255–267 ms | busy 3.6–4.0 s, p95 201–240 ms (still Chrome laying out every text) |
| both | load | 0 text measurements | unchanged (load times within run-to-run noise) |

Where the scroll JS went (before): section 312's walk of every visible script on every check ~1,000 ms, the app's link watcher (`app/preload.js`) scanning all 100,000 elements on every attribute change ~430 ms, the paint-tool-panel addon searching the page on every Redux change ~220 ms, script sizes (`getHeightWidth`, a walk down each script, for the scroll area on every step) ~200 ms. Typing: scratch-blocks draws the block on keypress, input and keyup (3 × per key in Chrome), each drawing every block above it in the script. Text widths: scratch-blocks already keeps every width for the whole session (0 measurements on load and zoom), so caching gained nothing; but 150 of 309 kept widths were wrong after a normal start (measured before the block font loaded), 91 of 233 drawn texts wider than their slot; section 331 re-measures (all at once, 5–8 ms for ~300 widths) when fonts load or styles change. Left: each keystroke still draws every block above the field (~300 drawings 300 blocks down); idea: stop going up when a block's size did not change (probably also why long scripts load 3–4 × slower).

## Code-area drawing, third round (Session 353, section 334; `benchlocks-trace.mjs --phases type`)

Same window, projects and typing as the second round; before = Session 349 after (`blocks-trace_new3.json`), after = section 334 (`blocks-trace_s353.json`, `s353b.json`, 1 run each). A block now asks its parent to redraw only when its size, parent or next block changed, and blocks further up the same stack are skipped. Huge (field 301 blocks down): drawings 17,574 → 176, busy 5.3 → 2.3–2.4 s, frames p50 26.6 → 13.5 ms, p95 107 → 40 ms. Many (field 7 down): drawings 540 → 176, busy 2.9 → 1.8–2.6 s. Load draws every block once before and after (10,022 drawings for huge), so this was not why long scripts load slower.

## Round pills as rects, light fields (Session 351, nothing kept; `bench\blocks-trace.mjs` `--noshadow` / `--after`, `bench\s351\`)

Same window and projects as above, main at 1686093, 2–3 runs each. Busy = main-thread ms.
- Pill as `<rect rx = h/2>` instead of a path with two arcs (`bench\patch-round-pill.mjs`; rect only when the path is exactly a pill, block outlines and round input outlines): same look (`s351\pill-compare.js`: 9 pill sizes × 5 scales, only edge anti-aliasing differs, worst 61/255 on single pixels). But slower on the main thread with many visible blocks (200 × 25): scroll busy 1.74–1.88 → 2.56–2.73 s, zoom busy 1.45–1.58 → 2.33–2.93 s, zoom p95 80–93 → 147–187 ms; 5 × 1,000 (few visible) unchanged. Same build with every pill forced back to a path (`s351\force-path.js`): scroll 1.60–1.70 s, zoom 1.34–1.41 s, so the rect itself costs it (Chrome's layout and paint recording of a rounded rect; its raster fast path not measured). Dropped.
- Light fields (default number/text shadows drawn as one shape inside the parent instead of a hidden block): upper bound, inputs without any shadow (`--noshadow`): 5 × 1,000 load 9.2–10.4 → 4.9–5.2 s, DOM nodes 105k → 63k, but most of that is the shadows' model and data, which light fields keep. Shadows' own SVG work during that load (`s351\timing-setup.js`): initSvg 111 + layout 75 + path drawing 232 = ~420 ms of 8.5 s; light fields still need text and layout, so about 5 % at most. 2,400–2,500 round shadows rebuilt in the page as rect + text (`s351\light-after.js`): scroll and zoom within run-to-run noise (±10 %). Not done.

## Hat checks without the compatibility layer (Session 366, sections 348, 349)

Before = `--set pmNoDirectHats`, after = none, same build, 3 runs. Raw: `bench\results\2026-12-01_142932_s366hatsOld2.json`, `2026-12-01_144927_s366hatsNew2.json` (not UNRELIABLE); every hat checked each frame: `2026-12-01_130704_s366everyOld.json`, `2026-12-01_131104_s366everyNew.json` (`--set pmEveryFrameHats` both).

| Project | work ms before | after | |
| --- | --- | --- | --- |
| 11 (5,000 clones × 5 core "when <>" checked every frame) | 47.06 ±0.66 | 41.10 ±0.73 | -12.7% (21.3 → 24.3 FPS) |
| 122 (2,000 clones × 9 hats with odd inputs, new) | 25.54 ±1.64 | 23.21 ±0.19 | -9.1%, "no real change" (spread) |
| 15, every hat checked (2,000 clones × 5 extension hats) | 14.66 ±0.46 | 12.91 ±0.31 | -12.0% |
| 16, every hat checked (2,000 clones × 6 level hats) | 20.15 ±0.14 | 17.99 ±0.29 | -10.7% (49.6 → 55.6 FPS) |
| 122, every hat checked | 34.61 ±0.49 | 31.94 ±0.73 | -7.7% |
| 10, 12, 15, 16 (skipping on) | | | no real change |

- ScratchBench (warp timer off, switch set in the page): old 70,636 / 70,390, new 70,561 / 69,818: no real change (few hats).
- With sections 63 / 127 / 128 skipping unchanged hats, the gain shows only for hats checked every frame (mouse, keys, timer, "every [] frames", hats without `pmEdgeHat`).

## Scheduler clock limit (Session 510, section 491, on section 251; `bench\clock-cap-probe.mjs`, `bench\clock-cap\sched.sh`)

How many ticks `stepThreads` may run between two reads of its clock. **Turbo mode only**: since section 363 a frame outside turbo is one tick, so the limit does nothing there (longest frame 2.4 / 2.3 ms with limit 1 / 64; ScratchBench `sched_*` 1.000 / 1.002). VM `006413e`, same build, limit switched in the page, limits alternating, warm-up discarded, 30 FPS (work time 25 ms). "Longest frame": a loop turns heavy at 85% of a frame, 12 times per limit, median / worst. Rounds per ms: a light "forever" loop, median of 5. ScratchBench: its 8 `sched_*` tests in turbo mode, warp timer off, geometric mean of the medians of 4 runs, against limit 1.

| Limit | Longest frame, 2.1 ms per round | Longest frame, 5.1 ms per round | 1 light script | 10 light scripts | ScratchBench `sched_*` (looptick alone) |
|---|---|---|---|---|---|
| 1 (every tick) | 25.9 / 26.3 ms | 25.7 / 28.7 ms | 1.00 (10,584) | 1.00 (3,975) | 1.00 (1.00) |
| 4 | 26.3 / 27.7 | 29.1 / 40.3 | 1.38 | 1.14 | 1.036 (1.16) |
| **8 (chosen)** | 26.8 / 35.1 | 39.5 / 54.6 | 1.50 | 1.16 | 1.052 (1.24) |
| 16 | 35.6 / 47.9 | 56.4 / 89.2 | 1.57 | 1.21 | 1.053 (1.24) |
| 32 | 48.5 / 69.5 | not measured | 1.62 | 1.19 | not measured |
| 64 (before) | 75.3 / 129.4 | 140.3 / 252.5 | 1.64 | 1.20 | 1.061 (1.26) |

- 8 keeps about four fifths of the gain; the worst case is about 8 heavy rounds beyond the work time instead of 64. The frames after the long one are normal with every limit (25.1 to 25.3 ms).
- Only looptick is clearly above the noise in ScratchBench (whole runs of one limit differ by up to 4%).
- Turning heavy at a third of the frame (2.1 ms per round), worst: limit 1 26.3, 8 26.6, 16 32.0, 32 62.2, 64 115.0 ms.
- At 60 FPS (work time 12.5 ms, 2.1 ms per round, turning heavy at 85%), median / worst: limit 1 14.0 / 14.8, 8 19.5 / 24.5, 64 55.1 / 103.2 ms.

## Compiled scripts without what only people need (Session 535, section 515)

- **Compiling every script** (outside the app, Electron 44, warp timer on, old and new engine in turn, 3 runs of 4 loads each; first load / fourth load): saga (1,325 scripts) 222 to 240 → 103 to 105 ms / 182 to 186 → 71 to 78 ms, about 2.2 to 2.5 times as fast; ScratchBench (85 long scripts) 153 to 158 → 145 to 156 ms / 84 to 91 → 78 to 80 ms, near the spread.
- **Text handed to the JavaScript engine:** saga 8.5 → 1.8 MB, ScratchBench 0.87 → 0.57 MB.
- **Running scripts:** 37 ScratchBench tests, old against new, 2 runs each: 1.00 times (geometric mean), every checksum the same.
- **Where it came from** (saga): the copy of the script for the console 1.2 MB, comments and indentation 1.4 MB, helpers the script does not use the rest (the biggest part: `get` was found in "target", so every script carried it).
- **Tried and dropped (same session):** `var` instead of `let` / `const` in compiled scripts 1.00 (timer on) and 1.01 times (off); a hand-written number search in lists: same answers, no faster; `--max-inlined-bytecode-size-cumulative=4000`: 1.01 to 1.02 times overall, list_search 1.3, app_ast 0.79 to 0.89; 2000: unreliable numbers.
