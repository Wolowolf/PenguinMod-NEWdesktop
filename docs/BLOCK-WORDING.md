# Block wording conventions (section 428)

Every block, built-in or extension, new or imported, follows these rules so that two blocks doing the same thing read the same way. The "Block wording" app setting (addon `block-wording` in the GUI fork) shows each concept either as a **word** or as a **symbol**; its dictionary is `src/addons/addons/block-wording/dictionary.js` (one entry per concept).

## How a new or imported extension must be written
1. Write the block text in **source form** (the column "Write in the block" below). The setting turns it into the other form at display time.
2. The setting only changes blocks while the editor is in English (other languages keep their translations, no English word mixed in).
3. If the extension brings a concept that has a word and a symbol and is not in the table, add it here **and** add one entry to `dictionary.js` (`id`, `word`, `symbol`, rules for `words` and/or `symbols`). Rules match English text only.
4. Never add a rule that changes a menu item's **value**, only its shown text: saved projects and the engine see values.
5. A menu item with a word that differs from its value: `{ text: "ghost", value: "opacity" }`.

## Concepts that switch between word and symbol
| Concept | Write in the block | Words mode | Symbols mode (default) |
|---|---|---|---|
| turn | the rotate-right/left picture (`rotate-right.svg`, `rotate-left.svg`) | right / left | ↻ ↺ |
| degrees | `degrees` | degrees | ° |
| seconds | `seconds` (never `secs`) | seconds | s (right after an input, and `(seconds)`) |
| milliseconds | `ms` or `milliseconds` | milliseconds | ms (right after an input) |
| number | `number of`, menu item `number` (costume/backdrop) | number | # of, # |
| keys | `space`, `up arrow`, `down arrow`, `left arrow`, `right arrow` | as written | ␣ ↑ ↓ ← → |
| places on the stage/screen | `top left`, `top`, `left`, `center-right`… (only in the place menus listed in `PLACE_MENUS`) | as written | ↖ ↑ ↗ ← → ↙ ↓ ↘ |
| rotation style | `left-right`, `up-down`, `all around`, `don't rotate` | as written | ↔ ↕ ↻ ⊘ |
| bit rotation | `rotate bits right` / `rotate bits left` | as written | rotate bits → / ← |
| forever | `forever` (control), menu `∞` | forever / infinity | ∞ |
| square root | menu `sqrt` | sqrt | √ |
| exactly equal | `===` or `exactly equals` | exactly = | ≡ |
| perpendicular | `⊥` | perpendicular to | ⊥ |
| unsigned shift | `>>>` | unsigned shift | >>> |
| and | `&` between words (labels, menus, palette headings, category names) | and | & |
| or else / if empty | `\|\|` / `??` menu items | or else / if empty | \|\| / ?? |
| volume heard (section 429) | `volume heard` (label; menu item with value `LOUDNESS`) | volume heard | microphone picture |
| sound / volume | `sound`, `sounds`, `volume` (labels) | as written | speaker picture |
| show / hide | `show` / `hide` at the start of looks show/hide (also of another sprite) and show/hide variable/list; `shown` anywhere | as written | eye / crossed eye picture |
| delete | `delete` (labels) | delete | bin picture |
| random | `pick random` / `random` (labels); menu items starting with `random` whose value is `_random_` | as written | dice picture |
| wait | `wait` (labels, also `and wait`) | wait | hourglass picture |

Pictures (section 429): `ICONS` in `dictionary.js`, 16 x 16 grid, plain filled straight-edged paths (holes by even-odd), no lines, curves, gradients or emoji. On a block a picture is a nested `<svg>` with the class of the text it replaces, so it takes that text's ink in every theme; in an opened menu it is drawn in the item's text colour (`currentColor`). The block keeps the word as its text (search, collapsed blocks, words mode). A concept gets a picture with `icon: {name, label, option, value}` (see the comment at the top of `dictionary.js`). A new picture must stay single-tone, square-cornered and clear on its own: propose it before adding it.

To add a third "custom" mode later: `choiceFor(concept)` in `userscript.js` is the single place that decides word or symbol per concept; a custom mode only has to return a per-concept choice (or a user text/picture) there.

## Nothing the shape already says (section 473)
- **Booleans (hexagon):** no "?" at the end. No leading "is" / "does" / "can" when the rest still reads as a condition (`typing`, `[NUM] even`, `[list] empty`, `[variable] exists`, `[COLOR] matches [COLOR2]`, `[TYPE] named [NAME] exists`). Keep it where the rest would read as a value or a name (`is clone`, `[X] is number`, `is float [A]`, `is safe number [A]`, `is [NUM] a prime number`, `can use dictation`).
- **Reporters:** no leading "get" / "get the" (`position [INDEX] behind [NAME]`). "current", "all", "last", "generate", "value of" and "convert" stay: they carry meaning.
- Commands and hats keep their verb / "when". Menu items are not covered.

## Fixed conventions (same in both modes)
- **Arithmetic:** multiply is `×`, divide is `÷` (menu values stay `*` and `/`); power is `^` (Big Decimal has only `^`, no `**`); modulo is the word `mod`. `+ - < > = ≠ ≤ ≥ π ≈ ≉ ± % << >>` stay symbols.
- **Icons kept as pictures:** green flag, stop sign, loop arrow, async icons.
- **Coordinates:** `x: [X] y: [Y]` (lower case, colon, one space); `x1: [X1]` for numbered ones.
- **Lower case** first letter in block texts and menu items (palette headings may be capitalised).
- **Time:** `seconds`, never `secs`. Waiting variants end in `and wait` (not `until done`).
- **Stopping:** `stop …` (not `cancel …`); `stop looping`.
- **Creating / deleting:** `create … named` without `new` or `make`; `delete …` (not `remove`, except for "remove … from" a list or a parent).
- **Visibility:** `shown` (not `visible`).
- **Sound level:** `volume` is the level a sprite plays at; what the microphone hears is `volume heard` (not `loudness`).
- **Opacity:** always `ghost`, with ghost behaviour: 0 = fully shown, 100 = invisible, reporters return ghost. Never `opacity` or `transparency` in a block text or menu. (Not ghost: colour channels such as alpha in a colour, blend modes, the looks effect `opaque`.)
- **Kept separate on purpose:** rotation and direction are different things; `distance` stays a word.
- **Words not replaced (yet):** `get …` prefixes, random/range, myself vs this sprite, mouse-pointer vs mouse, width/height, `(x,y)` point templates. Pictures for further words only after they are proposed and judged clear (see "Pictures" above).
