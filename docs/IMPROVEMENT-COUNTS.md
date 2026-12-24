# IMPROVEMENT-COUNTS.md — improvements since the start, for the trailer

| On screen | Name in `== counts` | Total |
|---|---|---|
| full feature rethinking | rethinks | 30 |
| new features | features | 205 |
| bugfixes | bugfixes | 212 |
| optimizations | optimizations | 164 |
| QOL improvements | qol | 265 |
| cleanups | cleanups | 486 |
| security measures | security | 36 |
| all improvements | total | 1398 |

## How to count

- Every tweak adds its own numbers with the `== counts` part of its finish file; `tweak.mjs finish` adds the row to the log below and adds up the totals. Never edit the totals by hand.
- Count every single thing, loosely: one tweak with three bugfixes and a new button is `bugfixes: 3` and `features: 1`. Each thing goes into one category only, the most fitting.
- Not counted: something undone again, a bug this tweak made itself and fixed before it was merged, studies, notes and docs (`none`).

What goes where:
- **rethinks**: a whole feature built anew around a new idea (the hitbox system, the camera, Input Map). Its separate new tools count as features too.
- **features**: something users could not do before: a block group, tool, addon, option, extension, supported file type; also what packaged games newly include.
- **bugfixes**: something that gave a wrong result, an error, a freeze or a glitch; also tests that keep such bugs out.
- **optimizations**: faster, smoother, less memory, smaller; also engine groundwork made for speed.
- **qol**: easier, clearer or better looking: interface, icons, colours, layout, block texts and shapes.
- **cleanups**: removed or simplified; each removed extension, addon, language or block group counts as one, and so does each merge of duplicates into one.
- **security**: protected exports, only bundled extensions load, offline instead of online services, no logins or servers of others, pinned and own copies of the code we build from, Electron updates.

The first row was counted by hand from the one-line summaries (`docs/SECTIONS.md` and the session titles), so bugs only named in the detailed entries are not in it. Left out as undone: sections 175, 176, 244, 247.

## Log

| Tweak | Title | rethinks | features | bugfixes | optimizations | qol | cleanups | security |
|---|---|---|---|---|---|---|---|---|
| start | Everything up to section 489 (Session 508) | 30 | 204 | 191 | 157 | 264 | 484 | 36 |
| tweak/custom-block-redo | Undo and redo of a custom block edit fixed | 0 | 0 | 6 | 0 | 0 | 1 | 0 |
| tweak/scheduler-clock-cap | Turbo mode: no more far too long frames | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| tweak/compiler-five-speedups | Four compiler speedups | 0 | 0 | 0 | 4 | 0 | 1 | 0 |
| tweak/smarter-warp-timer | Warp timer: loops pause outside of their rounds | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| tweak/run-order-tab | Run order as a tab | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| tweak/edge-hat-run-order | Edge-activated hats follow the run order | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| tweak/warp-timer-custom-blocks | Warp timer: custom blocks that call custom blocks stay fast | 0 | 0 | 3 | 1 | 0 | 0 | 0 |
| tweak/list-item-lost | List blocks: items are no longer lost when a custom block empties the list | 0 | 0 | 3 | 0 | 0 | 0 | 0 |
| tweak/change-var-order | "Change by" and "turn" blocks use the value a custom block in their input has set | 0 | 0 | 7 | 0 | 0 | 0 | 0 |
| tweak/warp-timer-warning | A note when the warp timer pauses a script that takes very long | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
