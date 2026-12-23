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
| number | menu item `number` (costume/backdrop); `number of` always stays words (section 477) | number | # |
| keys | `space`, `up arrow`, `down arrow`, `left arrow`, `right arrow` | spacebar, the others as written | spacebar ↑ ↓ ← → |
| places on the stage/screen | `top left`, `top`, `left`, `center-right`… (only in the place menus listed in `PLACE_MENUS`) | as written | ↖ ↑ ↗ ← → ↙ ↓ ↘ |
| rotation style | `left-right`, `up-down`, `all around`, `don't rotate` | as written | ↔ ↕ ↻ ⊘ |
| bit rotation | `rotate bits right` / `rotate bits left` | as written | rotate bits → / ← |
| forever | `forever` (control), menu `∞` | forever / infinity | ∞ |
| square root | menu `sqrt` | sqrt | √ |
| exactly equal | `===` or `exactly equals` | exactly = | exactly = (≡ would be a list, section 478) |
| perpendicular | `⊥` | perpendicular to | ⊥ |
| unsigned shift | `>>>` | unsigned shift | >>> |
| and | `&` between words (labels, menus, palette headings, category names) | and | & |
| or else / if empty | `\|\|` / `??` menu items | or else / if empty | \|\| / ?? |
| volume heard (section 429) | `volume heard` (label; menu item with value `LOUDNESS`) | volume heard | microphone picture |
| sound / volume | `sound`, `sounds`, `volume` (labels) | as written | speaker picture |
| show / hide | `show` / `hide` at the start of looks show/hide (also of another sprite) and show/hide variable/list; `shown` anywhere | as written | eye / crossed eye picture |
| delete | `delete` (labels) | delete | bin picture |
| random | `random` (labels, never `pick random`); menu items starting with `random` whose value is `_random_` | as written | dice picture |
| wait | `wait` (labels, also `and wait`) | wait | hourglass picture |
| stop, play / start, pause, resume, close (section 478) | the verb a block starts with (never `stop checking`, `start with …`); the menus of Sound Expanded and Microphone Recording | as written | ■, ▶, two bars, hollow triangle, ✕ pictures |
| show / hide (section 478) | any block starting with `show` / `hide`; menu items `show` / `hide` | as written | eye / crossed eye |
| camera, note(s), mouse, fullscreen, pen, clipboard, folder / directory, gamepad / pad, video(s), list(s), lock / locked (section 478) | the word in a label; menu items `mouse-pointer`, `mouse …`, `fullscreen`, `folder`, `gamepad …`, `byte list`, `caps lock`, `scroll lock` | as written | one picture each (list = three bars, lock = padlock); `camera` not for the webcam |
| width / height (section 478) | the word in a label or at the end of a menu item, not `border width` / `stroke width` | as written | ↔ / ↕ pictures |
| key (sections 478, 479) | `key` of an encryption or translation (blocks in `DATA_KEY`) | key | key picture |

Compacted blocks show the symbols form of everything in this table (labels, menu items, pictures), in words mode too (section 480, `symbolLabel` / `symbolOption` in `dictionary.js`, English only): a new concept needs no extra work there. They also use shorter forms no other block shows (section 484, the `compact` rules in `dictionary.js` and `shorten` in `pm-collapse.js`): and → &, character → char, number → # (not "number of"), angle → ∠, squared magnitude → magnitude², px / % / min / h right after an input, no "when" on hats, no "do" before a mouth, no "color" beside its swatch. Write the full words in the block.

Never replaced (section 478): the words of custom blocks, and the user's own names in menus (sprites, costumes, variables…): only menus with a fixed list change, except reserved values such as `_mouse_` and `_random_`. Which words were proposed and refused: `docs/COMPACT-SHORT-FORMS.md` "Symbol mode".

Pictures (section 429): `ICONS` in `dictionary.js`, 16 x 16 grid, plain filled straight-edged paths (holes by even-odd), no lines, curves, gradients or emoji. On a block a picture is a nested `<svg>` with the class of the text it replaces, so it takes that text's ink in every theme; in an opened menu it is drawn in the item's text colour (`currentColor`). The block keeps the word as its text (search, collapsed blocks, words mode). A concept gets a picture with `icon: {name, label, option, value}` (see the comment at the top of `dictionary.js`). A new picture must stay single-tone, square-cornered and clear on its own: propose it before adding it.

To add a third "custom" mode later: `choiceFor(concept)` in `userscript.js` is the single place that decides word or symbol per concept; a custom mode only has to return a per-concept choice (or a user text/picture) there.

## Nothing the shape already says (section 473)
- **Booleans (hexagon):** no "?" at the end. No leading "is" / "does" / "can" when the rest still reads as a condition (`typing`, `[NUM] even`, `[list] empty`, `[variable] exists`, `[COLOR] matches [COLOR2]`, `[TYPE] named [NAME] exists`). Keep it where the rest would read as a value or a name (`is clone`, `[X] is number`, `is float [A]`, `is [NUM] a prime number`, `can use dictation`).
- **Reporters:** no leading "get" / "get the" (`position [INDEX] behind [NAME]`). "last", "generate" and "convert" stay: they carry meaning.
- Commands and hats keep their verb / "when". Menu items are not covered.

## Short, but never less precise (section 477)
Drop a word only if nothing is lost; keep it when it tells two blocks apart or makes a text correct. Decide block by block, not by search and replace.
- **No "the" / "a" / "an"** (`fixed to screen`, `when I start as clone`). Kept in idioms (`% of the way to`).
- **No "current"** when the rest says it (`skin of [TARGET]`, `note number`). Kept before a lone noun or where other ones exist (`current scene`, `current paper`, `current [year]`, `current translation data` next to `all translation data`, `current archive`).
- **No "named" / "with ID"** directly after the noun it names (`create GIF [NAME]`, `close popup [ID]`). Kept between two inputs (`create [TYPE] skin [IMG] named [NAME]`).
- **No "all" on reporters** that list things (`papers`, `animations`). Kept on commands (`delete all`) and next to a single one (`all notes playing` / `first note playing`).
- **No colon before an input** (`go to x [X] y [Y]`, `width [W] height [H]`). Kept for the vector prefixes `V2:` / `V3:` / `Q:`.
- **Hats:** no "is" before what happens (`when MIDI paused`). **Possessives:** no `'s` (`pen square [X]`, `area of triangle …`).
- **Booleans:** the value first (`[NUM] is integer`, `[A] is float`, `[A] is safe integer`).
- **Everyday words:** no abbreviation or sign only programmers or mathematicians know (`vector`, not `V`; `number of`, not `#`; `triangle`, not `tri`; `function`, not `func`).
- **delete / remove / close:** `delete` = it no longer exists; `remove … from` = taken out of something; `close` = no longer open (popups, archives).
- **Spelling:** `data URL`, `JSON`. Menus say `myself`, not `this sprite`.
- **Translations:** gallery extensions find a translation by the exact English text (`"_<text>"` in `Scratch.translate.setup`): rename that key together with the text.

## Fixed conventions (same in both modes)
- **Keyboard keys:** no word "key" beside a menu or input that names the key (`[spacebar] pressed`, `press [KEY] for …`; section 479); the menu item for all keys is `any key`. Kept where no menu names the key (`pressed key duration`).
- **Arithmetic:** multiply is `×`, divide is `÷` (menu values stay `*` and `/`); power is `^` (Big Decimal has only `^`, no `**`); modulo is the word `mod`. `+ - < > = ≠ ≤ ≥ π ≈ ≉ ± % << >>` stay symbols.
- **Icons kept as pictures:** green flag, stop sign, loop arrow, async icons.
- **Coordinates:** `x [X] y [Y]` (lower case, no colon); `x1 [X1]` for numbered ones.
- **Lower case** first letter in block texts and menu items (palette headings may be capitalised).
- **Time:** `seconds`, never `secs`. Waiting variants end in `and wait` (not `until done`).
- **Stopping:** `stop …` (not `cancel …`); `stop looping`.
- **Creating / deleting:** `create …` without `new` or `make`; `delete …` (not `remove`, except for "remove … from" something).
- **Visibility:** `shown` (not `visible`).
- **Sound level:** `volume` is the level a sprite plays at; what the microphone hears is `volume heard` (not `loudness`).
- **Opacity:** always `ghost`, with ghost behaviour: 0 = fully shown, 100 = invisible, reporters return ghost. Never `opacity` or `transparency` in a block text or menu. (Not ghost: colour channels such as alpha in a colour, blend modes, the looks effect `opaque`.)
- **Kept separate on purpose:** rotation and direction are different things; `distance` stays a word.
- **Words not replaced (yet):** `get …` prefixes, random/range, `(x,y)` point templates. Pictures for further words only after they are proposed and judged clear (see "Pictures" above).
