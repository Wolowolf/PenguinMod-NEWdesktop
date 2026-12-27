# Ideas

Ideas discussed but not built yet. Each one: what was agreed, what still needs a decision. Nothing here is verified in code unless it says so.

## Ignored inputs and disabled blocks (discussed 2026-11-19)

Goal: right-click a number input to make it "ignored" (drawn black), its value completely ignored. Two uses:
- Merge near-duplicate blocks: keep `change by x: ( ) y: ( )` and drop `change x by ( )` / `change y by ( )`, since ignoring y makes the first act exactly like the second. Same for `go to x: y:` vs `set x to` / `set y to`, glides, etc.
- Quickly test whether a block is needed: a block whose inputs are all ignored is disabled (darkened or transparent) and skipped in the code; a context-menu item "Delete all ignored blocks" removes them everywhere and reconnects the remaining blocks correctly.

### Agreed
- Known before the project runs: the compiler produces the same code as the smaller block (no addition, no reading of the ignored input), so no speed cost. The slower interpreter (used when a block can't be compiled) must follow the same rules.
- Meaning of an ignored input: run the block without the part that input controls, i.e. like the smaller block. `go to x: y:` with y ignored = `set x to`; `glide ( ) secs to x: y:` with y ignored = a glide on x only.
- Only number-only inputs (round inputs) can be ignored. Text inputs can't.
- "All number-only inputs ignored = block disabled". Only number-only inputs count, so a block with a text input and one number input (e.g. `say [ ] for ( ) seconds`) is fully disabled when its number input is ignored.
- Blocks with one number input (`repeat`, `wait`, `set size to`, `item ( ) of [list]`, `letter ( ) of [ ]`): ignoring it disables the whole block.
- Operators: `( ) + ( )` with one side ignored returns the other value unchanged (no operation); in a three-value addition, ignoring one adds the other two.
- Blocks with no inputs or only dropdowns (`next costume`, `go to [random position]`) are disabled only through a right-click "Disable block" item.
- Disabled C-block (`repeat`, `forever`, …): its contents run once, as if the C-block weren't there and the blocks inside were attached in its place.
- A reporter sitting in a number-only input can be ignored/disabled like that input.

### Proposed, still needs a decision
- Fallback for blocks with no hand-written "smaller version" (e.g. `pick random ( ) to ( )`, extension blocks): proposed rule "ignoring any number input of such a block disables the whole block". The user's earlier idea (run the block on an invisible dummy sprite and ignore both inputs if it errors) won't work: most blocks return a value instead of an error (pick random with one bound missing returns a number), and running blocks in the background has side effects (sounds, variables, network).
- Which blocks get a hand-written smaller version: x/y pairs in Motion, operators, maybe Looks (size, effects) and Pen.
- `say [ ] for ( ) seconds` with seconds ignored: whole block disabled (agreed rule) or `say [ ]` (earlier example)? Proposed: the agreed rule everywhere, except blocks that get a hand-written smaller version.
- Disabled `if < > then … else …`: run the first branch, the second, or both one after the other?
- Hat blocks with a number (`when timer > ( )`): ignoring it disables the hat, so the script never starts (probably expected; confirm).
- "Delete all ignored blocks" removes only fully disabled blocks; partly ignored blocks stay as they are. Deleting a disabled C-block: keep its contents in its place (matches "contents run once") or delete them?
- Colour of an ignored input and of a disabled block: pick a theme purpose when building.
- Afterwards, whether to remove `change x by`, `change y by`, `set x to`, `set y to` etc. from the palette (each removal its own decision).

### Order (proposed)
1. "Disable block" right-click item + "Delete all disabled blocks" (works on every block, extensions included).
2. Ignorable number inputs (agreed rules above + the fallback).
3. Then optionally remove the now-redundant smaller blocks.

### Not verified
- Whether `scratch-blocks` still has Blockly's greyed "disabled" drawing (would make the look cheap).
- Whether Blockly's "remove block and reconnect the stack" (`unplug(true)`) is usable for "Delete all disabled blocks".
- Saving: the project file needs a new property per input/block; the VM's loader keeps only properties it knows, so loading and saving must be extended.
