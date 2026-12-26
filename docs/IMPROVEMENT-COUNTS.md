# IMPROVEMENT-COUNTS.md — improvements since the start, for the trailer and a website

| On screen | Name in `== counts` | Total |
|---|---|---|
| Full feature rethinking | rethinks | 26 |
| New features | features | 46 |
| Bugfixes | bugfixes | 152 |
| Optimizations | optimizations | 70 |
| QOL improvements | qol | 52 |
| Cleanups | cleanups | 52 |
| Security measures | security | 13 |
| all improvements | total | 411 |

Big numbers behind single entries (for the trailer): about 200 extensions, more than 170 duplicate blocks and 35 languages removed; more than 1,500 extension blocks called directly.

## How to count

Each total is the number of lines in its list below. A tweak adds its lines with the `== counts` part of its finish file, one `<category>: <Name> | <short description>` per line, or `none`; `tweak.mjs finish` puts them into the lists and adds up. Never edit the table by hand.

- **One thing, one line.** A feature is one line, not one per part of it. Work on something that is already listed adds no line, unless it adds something big of its own (importing Tiled maps on top of tile maps): then it gets its own line.
- **Each line in one category only**, the most fitting one.
- **rethinks**: a whole feature built anew around a new idea. **features**: something users could not do before.
- **bugfixes**: one line per problem, also when several blocks had the same kind of problem for different reasons. Several fixes of the same problem are one line. Not counted: a bug that an earlier change of ours caused.
- **optimizations**: one line per idea. The same idea applied group by group is one line; two different ideas for the same goal (hitbox shapes and the collision grid) are two.
- **qol**: easier, clearer or better looking. **cleanups**: one line per kind of thing removed, simplified or shared. **security**: one line per protection.
- Not counted (`none`): something undone again, tests, studies, notes and docs.
- Names and descriptions are for users: everyday words, no code names, at most 60 and 160 characters.

In brackets: a plain number is the section (`docs/SECTIONS.md`), `S<n>` the entry `### Session <n>` in `docs/CHANGES-archive.md`, a name the tweak that added the line.

## Full feature rethinking

- **Asset libraries** (16, S18, S19, S20, S21, S22): Costumes, backdrops and sounds come from big free libraries inside the editor, with search, previews and automatic credits.
- **Extension library** (54, 55, 56, 57, 58, 59, 60, 61, 64, 74, 76, 78, 79, 264, 276): One long list sorted by topic, with a side bar, a column slider and favourites, instead of a wall of filters.
- **Offline text to speech** (95): Voices are made on the player's own computer, without an online service: several voices, languages, speed, pitch and voice cloning.
- **Offline dictation** (111): Speech is turned into text on the player's own computer instead of an online service.
- **Compact editor layout** (1-7, 8, 201, 216, 289, 344, S215, S216, S220, S33, 33-34): Stage, sprites, tabs and window buttons rearranged so that almost no space is wasted.
- **Theme colours** (205, 217, 218, 219, 220, 221, 222, 225): Choose 7 colours and the whole editor follows, always with readable contrast.
- **Block shapes that show the value type** (315, 317, 318, 319, 321, 322): Hexagon for true/false, round for numbers, square for text: a block only fits where its value makes sense.
- **Slim blocks with edge notches** (432, 434, 436, 437, 438, 439, 441): Lower blocks with their notches at the left edge, so more code fits on the screen.
- **Hitboxes instead of pixel touching** (373, 465): Sprites touch by real shapes (boxes, circles, pills, polygons) that you can see and edit; physics uses the same shapes.
- **Compacted blocks** (345, 440, 446, 449, 451, 453, 455, 466, 471, 480, 484): Whole scripts shrink to a readable summary with colours, pictures and a name, and can be copied as text.
- **Game logic and drawing separated** (177): Scripts keep their fixed speed while the picture is drawn as often as the screen allows, with smooth movement in between.
- **Every script compiled** (401, 402): The slow second way of running scripts is gone: every script is turned into fast code.
- **Block palette built on demand** (332): Only the block categories near the view are built, and unchanged ones are kept.
- **Settings menu** (382, 390, 391): One menu with game settings and app settings instead of options spread over many addons.
- **Variable displays on the stage** (423): Changed values go straight to their display instead of refreshing all of them.
- **Camera** (427): One real camera moves, zooms and turns the whole view; sprites can stay fixed to the screen.
- **Block wording** (428): Blocks can be shown in words or in symbols, with one consistent wording everywhere.
- **Input Map** (462): Actions like "jump" are bound to keys, mouse, gamepad and touch at the same time.
- **Animation** (463): Named animations with frames, speed and loop modes replace switching costumes by hand.
- **Sprite Tree** (464): Sprites follow the position, direction and size of a parent sprite.
- **Run order** (468, 485, 497, 498): Scripts and sprites run in a fixed, visible order that you can change by dragging.
- **Built-in extensions** (108, 109, 110, 483): All extensions are part of the app, in one place, instead of being loaded from galleries.
- **Own project format** (326): Projects are .2DC files that open with a double click.
- **Editor-only app with its own updates** (S5): A pure editor without a home page, which updates itself.
- **Bouncing by hitbox** (bounce-by-hitbox): Sprites bounce off other sprites, tile maps, slopes and the camera's edge at the right angle, anywhere in a big world.
- **Placing blocks** (drop-by-cursor): A dragged block lands exactly where the cursor points, marked by a bright line, and nothing moves while you aim.

## New features

- **Icon studio** (S18): Make and colour icons for a game inside the editor.
- **Automatic credits screen** (S17, 47, 48, S23): The creators of all used pictures and sounds are credited on a ready-made screen.
- **Resizable stage** (1-7): Drag a handle to make the stage bigger or smaller.
- **Category order by dragging** (13): Put the block categories in your own order, saved with the project.
- **Waveform in the sound editor** (20): A detailed picture of the sound while editing.
- **Performance profiler** (36): Shows how long each frame takes and what the time is spent on.
- **Difficulty levels for extensions** (74, 75): A 1 to 4 badge shows how hard an extension is to use.
- **Internet badge** (84): Shows which extensions need the internet.
- **Better comments** (65): Comments with formatting, colours and fonts.
- **Google sign-in for games** (92, 263): Players can sign in with the game maker's own login setup, after a privacy notice.
- **Custom styles** (104, 268): Change the look of variable displays and more.
- **Ask before closing** (104): Exported games can ask before the window is closed.
- **Second voice engine** (97): 10 more voices in 31 languages.
- **Make a speech sound** (97, 99, 100): Save spoken text as a sound of the sprite, also with a cloned voice.
- **Speech in exported games** (96, 98, 112): Exported games carry the voices and the dictation they use.
- **Dictation in 40 languages** (113, 115): With a choice between fast and very accurate.
- **Live dictation** (114): Text appears while someone is still talking, and a script can start on a spoken phrase.
- **Saving hidden states** (158): Timers, animations and other hidden values of extensions can be saved and restored.
- **Modular blocks** (274, 277, 278, 279, 281, 282, 283, 285, 324): Blocks that grow with −/+ buttons: maths, comparisons, logic, if, check, join, vectors, mixing colours and more.
- **More logic blocks** (274, 275): nand, nor, xor, xnor and exactly equal.
- **Single or modular blocks** (286): Choose which kind the palette shows.
- **Stage on a second screen** (271, 272, 273): Play the game full screen on another display while editing.
- **Hitbox editor** (376, 380): Draw hitboxes for every costume: boxes, circles, pills, polygons and rounded corners, with undo.
- **Automatic hitboxes** (379, 381, 383, 384, 386, 387, 388, 389): Fits simple, fast shapes to any costume, from rough to very exact.
- **Hitbox blocks** (373): Measure distances, get pushed out of another sprite and find the touched side.
- **Backdrop scaling** (350, 356, 357b): Every backdrop chooses how it fills the stage: stretched, covering or in whole pixel steps.
- **Sprite tile controls** (289, 352, 357, 361, 366, 367, 374): Eye, speaker, layer and costume buttons directly on every sprite.
- **Script activity on sprites** (360): A sprite's tile shows whether its scripts run, wait or failed.
- **Clone counter** (362): Shows how many clones a sprite has and warns when there are too many.
- **Sprite folders with controls** (352, 375): Folders have their own colours, eye and speaker, and sprites can be dropped onto them.
- **Errors on the block** (365): The code area jumps to the failing block and shows the message there.
- **Sound effects and analysis** (372): Pause, reverse, overlap, filter and analyse every sound of a sprite.
- **Tile maps** (419, 424, 425, 431, 433): Huge maps drawn by the graphics card, with solid and animated tiles and layers that scroll at different speeds.
- **Tiled maps** (426): Load maps made with the map editor Tiled.
- **Rays** (420): Find what a line of sight, a laser or a bullet hits.
- **Pathfinding** (421): Sprites find their way around walls.
- **Sprite sheet and GIF import** (463): Turns a sheet or a GIF into an animation.
- **More keys** (469): Left and right shift, alt, tab and F1 to F12.
- **Gliding palette width** (392): The block palette grows to the widest block in view.
- **Gradient maker** (445): Make own colour gradients in the costume editor.
- **Whole-number maths with big numbers** (260): and, or, xor and shifts for numbers of any size.
- **Running on a phone?** (270): A block that knows whether the game runs on a phone or tablet.
- **Cancel loading** (488): A loading project can be cancelled, and the newest one always wins.
- **Frame time blocks** (371): The time since the last frame and the frames per second as ready values.
- **Note about slow scripts** (502): Names the sprite whose script takes very long, with a button that shows the script.
- **Credits page in the app** (remove-online-parts): Settings menu > Credits lists everyone whose work is in the app

## Bugfixes

- **Category order lost** (13): Only the first reordering was ever saved.
- **Category order from another project** (13): A project without an order took over the last one's.
- **Project broken by a variable display** (17): Opened with a double click, sprites froze and scripts stopped.
- **"New" crashed** (18): After opening a project with a double click.
- **Touching rectangle with swapped corners** (49): Motion Expansion.
- **Touching colour with tint or saturation** (116): The block stopped with an error.
- **Lists with empty values** (116): Could make list blocks fail.
- **Wrong prime number check** (116): Operators Expansion.
- **Perlin Noise inputs** (116): Were not read correctly.
- **Camera inputs** (116): Were not read correctly.
- **Rounding big numbers** (116): Big Decimals.
- **Distance between two places** (116): Geolocation gave wrong distances.
- **Adding and subtracting times** (116): Was hours off.
- **Counting text patterns** (116): Failed after an invalid pattern.
- **Sprite effects after "stop all"** (116): Did not end cleanly.
- **"or else" and "if is true"** (116): Answered differently depending on how their script ran.
- **Bit shifts and bit logic** (116): Answered differently depending on how their script ran.
- **Speed and pitch conversion** (116): Answered differently depending on how its script ran.
- **Angle from x and y** (116): Answered differently depending on how its script ran.
- **Broadcasts that give back an answer** (116): Answered differently depending on how their script ran.
- **"Remove default fonts" broke exported games** (117): The export option damaged the game's script.
- **Leaving a loop from an extension block** (122): Loop exits, "get from sprite" and self-calls failed in some scripts.
- **"index # of item" menu** (126): First, last and random did nothing.
- **Video on a sprite** (129): Only appeared later and in the wrong size.
- **Subtracting 3D vectors** (131): Stopped the script.
- **Subtracting quaternions** (131): Stopped the script.
- **"restart from the top"** (131): Did nothing in some scripts.
- **Extra Controls "data"** (131): Could read values of other scripts.
- **"run forward"** (131): Never ran its blocks in some scripts.
- **"for each" with nothing to do** (131): Ran once anyway.
- **Broadcasts without receivers** (131): Went on one frame late.
- **Pen after a stage size change** (145): Tried to make a gigantic drawing layer and failed.
- **Running a project step from a block** (146): Crashed the script.
- **Adding fonts from blocks** (150): Threw an error.
- **MIDI playback events** (150): Pause, resume and end never started a script.
- **Numbers and texts mixed up** (151): A variable changed by an extension was still treated as a number ("abc1").
- **"set property of"** (151): Did nothing in some scripts.
- **"broadcast and wait" stuck** (157): Never started its receivers in some scripts.
- **Memory not freed** (167): Costumes of closed projects stayed in memory.
- **"show popup and report"** (179): Did not wait for the answer.
- **"is scrolled"** (179): Scripts shared one memory and disturbed each other.
- **Rounded positions** (186): x and y were not rounded as shown.
- **"item of" with unusual positions** (187): Decimals, random and any gave wrong items.
- **List as text** (187): Single letters got spaces between them.
- **Sine and cosine called again and again** (187): Their input was worked out up to three times.
- **"continue loop" froze the app** (211): When it ran in every round.
- **"wait 1 tick" never ended** (211): In some scripts.
- **"all at once" too long** (211): Also affected the blocks after it.
- **"sign of"** (211): Always answered 0 in some scripts.
- **"for each" in a list** (211): Went backwards and counted from 0.
- **Patterns in numbers** (211): The pattern check failed on numbers.
- **Memory grew with every palette refresh** (212): The palette recorded thousands of undo steps.
- **Memory grew with speech bubbles** (214): Every shown text was kept forever.
- **One error stopped everything** (215): A failing script now stops only itself.
- **Two projects mixed** (227): When a second one was opened during loading.
- **Error when deleting a block during loading** (228): The editor stumbled over a sprite that was not there yet.
- **"sprite with attribute" missed the last sprite** (229): Its search ended one too early.
- **The text "NaN"** (230): Turned into a number.
- **Error handling block** (231): Its "if it fails" part never ran.
- **Pinned blocks with a checkbox** (232): The checkbox did not match the original block.
- **Checkbox ticked by itself** (233): After changing the block's menu.
- **"size" not rounded** (237): Showed long decimals.
- **Custom block inputs named with a number** (237): Did not work.
- **Negative zero** (238): Lost its sign.
- **Blocks after "exit loop"** (239): The script could stop there.
- **Sine and cosine of huge angles** (243): Gave wrong values.
- **Last digit of arc functions** (243): Was sometimes off.
- **Random numbers up to infinity** (246): Were treated as valid numbers.
- **"try running"** (261): Did nothing in some scripts.
- **"fail with message"** (261): Did nothing in some scripts.
- **"failure message"** (261): Was missing in some scripts.
- **"when changed"** (262): Did not start after 0, empty or false.
- **"old value"** (262): Showed nothing for 0 and false.
- **Variables made by blocks** (263): Reading a new one threw an error.
- **Two variables with the same name** (263): Made blocks vanish after reopening the project.
- **Setting a variable by name** (263): Text was still treated as a number.
- **Camera frame size** (263): The block gave no answer.
- **Files Expanded colours** (265): Two colour settings of its windows did not work.
- **GIF dithering** (267): The chosen method was not used.
- **Undo of a changed symbol** (277): Removed an input.
- **Leaving a loop inside "check"** (279): Left the wrong part.
- **"check" skipped** (279): Did nothing in some scripts.
- **"or else" with numbers as text** (280): Turned typed text into numbers.
- **"or else" with 0** (280): Treated 0 as filled in or not, depending on the script.
- **Subtracting 2D vectors** (284): Gave three numbers instead of two.
- **Gray stage** (311): The lighting extension darkened everything as soon as it was added.
- **"any" gamepad and button** (323): Never matched.
- **Code area stuck to the mouse** (368): After a middle click.
- **Raw noise too late** (372): Was 50 ms behind.
- **"tween value" and "old value"** (378): Could show another script's value.
- **New sprites at x 0** (391): The start position setting skipped them.
- **Single-file export** (399): Some exported games did not find their project.
- **Accidental "Duplicate"** (409): Letting go of the right mouse button ran the menu item under it.
- **Last row of "if" too tall** (410): Also in "check".
- **Blurry stage** (412): Now drawn in exactly the pixels of the screen.
- **Undo emptied "else"** (415): After removing a branch.
- **Wrong message for "continue loop"** (416): Showed the text of another block.
- **Warp timer setting forgotten** (418): Off stays off when a project is opened again.
- **Off-screen drawing switch** (457): Was set the wrong way round.
- **Script order after a layer change** (460): Kept the old layers.
- **GIF as a sprite** (463): Made one sprite for every picture.
- **Exported sprites lost data** (463): Extension data was missing.
- **Stuck keys** (469): Keys held while leaving the window stayed pressed.
- **Cube textures** (479): A late picture could end up in the wrong texture.
- **"sprite with attribute" comparisons** (481): Text and numbers did not match.
- **Upper case check** (481): Its answer did not match its text.
- **Replacing text with "$"** (481): Inserted something else.
- **"shift list"** (481): Kept the wrong items for 0 and below.
- **Distance from 0** (481): Any coordinate of 0 made the whole distance 0.
- **Searching and replacing in lists** (481): Did not follow the rules of "=".
- **Seeded random numbers** (481): The seed was not handed on.
- **Pitch of sound waves** (481): The block did not do what its text says.
- **Mixing colour codes** (481): Gave wrong colours.
- **Same colour check** (481): Did not recognise equal colours.
- **File size** (481): Was wrong for special characters and embedded files.
- **Days in a month** (481): Ignored the current year when none was given.
- **Touching a spotlight** (482): Used the wrong cone.
- **MIDI device numbers** (482): Started at 0 instead of 1.
- **MIDI drum pads** (482): Were recognised by the wrong rule.
- **MIDI notes by channel** (482): Were mixed up.
- **Last notes played** (482): 0 and below gave wrong answers.
- **Finding text** (482): Upper and lower case and empty text gave wrong positions.
- **"is a number" with empty text** (482): Answered yes.
- **"amount of" in a list** (482): Did not follow the rules of "=".
- **Loading stuck for good** (488): When an extension failed while loading.
- **"return" outside a custom block** (489): Never ended the script.
- **Wrong "return"** (489): A nested custom block could answer for another.
- **Custom block without an answer** (489): Gave "undefined".
- **"stop this script" in a branch** (489): Let other blocks go on.
- **Empty answers ignored** (489): In branches of custom blocks.
- **Custom blocks calling themselves inside an input** (489): The script did nothing.
- **Redo of a custom block edit** (490): Broke the block.
- **Second undo of a move** (490): Pulled the block out.
- **Quick redo of a new custom block** (490): Its calls did nothing.
- **Default values lost by undo** (490): In custom block inputs.
- **Leftovers in saved projects** (490): Removed inputs stayed in the file.
- **Lost list items** (500): When a custom block emptied the list in between.
- **Counting items with a custom block** (500): The script did not start.
- **Old values in "change by"** (501): When a custom block changed the variable or position in between.
- **Updates into the wrong folder** (S5): The old updater did not find the installed app.
- **Failed updates** (S5): Ended without a message or stayed stuck on the screen.
- **Closed question window froze the editor** (S234): Closing it without an answer blocked everything.
- **Settings leaking into the next project** (settings-in-project-json): Opening a project without settings of its own kept smooth movement and turbo mode of the project opened before it.
- **Unsaved changes after only looking at settings** (settings-in-project-json): Closing the settings window marked the project as changed even when nothing was changed.
- **Front layer above tile maps** (bounce-by-hitbox): "Go to front layer" put a sprite above tile maps that belong in front of all sprites.
- **Projects opened from Explorer keep their speed and size** (remove-online-parts): A project without own settings opened by double click ran at 60 FPS in 1920x1080; it now keeps its own
- **Games with a missing picture start** (old-formats-and-targets): A game whose project lacked a picture or sound file stopped with an error page; the picture now shows as a question mark, as in the editor
- **Image toasts show a picture from the start** (leftovers-search): The block's default picture came from a website the app blocks; it now uses the built-in example picture
- **Canvas border changed the stage picture** (canvas-border-fix): "Set canvas border" resized the picture a moment later and undid "set canvas render size".
- **Negative canvas border width** (canvas-border-fix): It left the old border on screen; now it means no border.
- **Tooltip error on icons** (drop-small-zoom): Moving the mouse over the trash can icon in the code area no longer causes a hidden error.
- **Pen+ list of shaders** (menu-action-entries): the block that lists all shaders gives an empty list when there are none, instead of a shader called "none yet"

## Optimizations

- **Every block compiled into the script** (106, 107, 138, 139, 140, 149, 152, 161, 184, 185, 186, 187, 188, 198, 202, 291, 349, 351): Blocks become part of the script's own fast code instead of being looked up on every run.
- **Pure blocks** (118, 189): Blocks that only calculate something are called directly, and only once when their inputs never change.
- **Plain calls** (130, 132, 133, 134, 135, 136, 137, 141, 144, 147, 148, 160, 193, 347): More than 1,500 extension blocks are called without any waiting checks.
- **Guarded calls** (130, 191, 339, 348): Blocks that might wait are also called directly, with one quick check afterwards.
- **Runs of calls** (183, 192, 341, 346): Several extension blocks in a row share one preparation.
- **Fixed calculations worked out early** (44, 45): What never changes is calculated once, before the script runs.
- **Remembered searches** (195, 196, 197, 199, 304): Blocks that look something up by a fixed name do it only once.
- **Smart variable types** (151, 194, 203, 240, 241, 242): The compiler knows when a variable holds a number and skips needless conversions.
- **Variables kept close in loops** (245): Loops work on fast local copies of their variables.
- **Number checks left out** (246): No check for invalid numbers where they cannot occur.
- **A code class for every variable** (226): Lets the JavaScript engine specialise scripts for each variable.
- **Custom blocks that call themselves** (248): Such calls go straight to the block's own code.
- **Scripts without pauses** (253): Scripts that never wait run as plain, faster functions.
- **Faster remainders** (234): "mod" with a fixed number is calculated in place.
- **Faster comparisons** (236): =, < and > take a short path for numbers.
- **Faster text comparisons** (493): Fixed texts are prepared before the script runs.
- **Faster "repeat"** (492): Whole-number loops count with less work.
- **Faster "letter of"** (494): Reads letters with the quickest method there is.
- **Look-up tables for long lists** (62, 125): "item # of" and "contains" find items without walking through the list.
- **List searches convert once** (495): The searched value is prepared once instead of for every item.
- **Messages found by index** (235): Broadcasts find their message without searching.
- **Broadcasts to many clones** (181): Receivers are found once for all clones of a sprite.
- **Smarter "when" checks** (63, 127, 128): Conditions are only checked when their answer can have changed.
- **One step per frame** (363): Hidden loops no longer use up the whole frame.
- **Scheduler looks at the clock less** (251, 491): The clock is only read when enough work was done.
- **Unheard events skipped** (250, 252): Nothing is announced when nobody listens.
- **Compiler looked up once** (249): Instead of at every script start.
- **Lighter script list** (168, 255): Only rebuilt when a script starts or ends.
- **Warp timer outside of the rounds** (496): Loops with the safety timer run up to 1.7 times as fast.
- **Warp timer across custom blocks** (499): Custom blocks calling custom blocks run up to 2.8 times as fast with the safety timer.
- **Clone lists** (171): Creating and deleting clones no longer copies long lists.
- **Leaner clone copies** (254): Clones are copied piece by piece without detours.
- **Less garbage per clone** (169): Reuses memory for moves, bounds and drawing.
- **Less garbage per frame** (173): No throwaway lists while drawing a frame.
- **Remembered touching answers** (39, 40, 42): Touching is worked out once when many clones ask the same.
- **Collision grid** (190): Only sprites nearby are tested for touching.
- **Hitbox shapes** (383, 385, 422): Touching compares a few simple shapes instead of pixels.
- **Quick distance filter** (422): Far hitboxes are skipped with a simple box test.
- **Quick edge check** (172): "bounce" looks at the exact shape only near the edge.
- **Joined solid tiles** (433): Neighbouring solid tiles are tested as one big shape.
- **Drawing in batches** (163): Many equal sprites are drawn in one go.
- **Pictures prepared on first use** (164, 166, 178, 180): Projects open without preparing every costume.
- **Doubled pictures only when needed** (182): Small pictures are enlarged on first use, which saves a lot of memory.
- **Sounds prepared on first use** (162): Projects open without decoding every sound.
- **Memory budget** (165): Long unused sounds and pictures make room on their own.
- **Tile maps in pieces** (419): Only the visible pieces are drawn, each in one go.
- **Backdrops made to size** (354): Big backdrops are scaled once, not on every frame.
- **Graphics compression** (355): Pictures take less graphics memory in exported games.
- **Picture compression on all processor cores** (358): Exporting uses the whole computer, biggest pictures first.
- **Smarter compression levels** (359): Tries only the levels that are worth it.
- **Speech on several cores** (99): Voices are calculated in parallel.
- **Full speed in the background** (37-38, 170, S181): Games keep running at full speed behind other windows and with the screen off.
- **Strong graphics chip** (37-38): Laptops use their faster graphics chip.
- **Audio ready at the start** (174): The sound system starts while the game loads.
- **Smoother adding of files** (83): Shorter pauses for big pictures and long sounds.
- **Faster app start** (S187): The editor is on the screen sooner.
- **One app for all windows** (S235): Several windows share one app and its memory.
- **Extensions loaded only when used** (110): Exported games hold only the extensions they need.
- **One graphics context** (303): Text effects and 3D share the stage's graphics system.
- **One sound engine** (308): Recording uses the editor's sound engine instead of a second one.
- **Hidden code is not drawn** (312, 331): Parts of scripts outside the view cost nothing.
- **Typing drawn once per frame** (331): Fast typing no longer redraws a block for every letter.
- **Only changed blocks are redrawn** (334): An edit no longer redraws every block above it.
- **Cheaper zooming** (343): Zooming the code no longer walks through the whole palette.
- **Editor areas separated** (330): Changes in one area no longer recalculate the others.
- **Lighter drawing** (309, 328, 329, 333): Flat colours and straight lines instead of shadows, glows and curves.
- **Exported games ready to run** (games-ship-compiled): Exports carry finished code instead of blocks: big games open about twice as fast and files are smaller.
- **Smaller sounds in exported games** (opus-sounds): Sounds are packed much smaller when a game is exported: a game with 30 sounds shrinks from 12.7 to 4.5 MB.
- **Faster start of protected games** (aes-gcm-exports): Costumes and sounds are decrypted by the browser itself: a game with 2,400 of them loads in about 0.8 instead of 2.2 seconds.
- **Leaner compiled scripts** (lean-compiled-scripts): Scripts no longer carry a copy of themselves, comments and unused helper code: a big project compiles about twice as fast.

## QOL improvements

- **17 addons built in** (94): Useful addons are always there, without a switch.
- **Settings that are always right** (21): Options everybody wants are simply on, and the settings window is short.
- **Stage settings** (21): Frames per second and stage size at hand.
- **Icon tabs** (33-34): Code, costumes and sounds as small icons.
- **Easier library search** (S19, S21, 60): Search all libraries at once, with related words and an endless list.
- **Sound tiles** (S22): Sounds are shown with their waveform.
- **Coloured category menu** (11, S25): Bigger colour boxes and names that fit.
- **Square, clean corners** (10, 204): No rings and no round frames.
- **Clear extension texts** (77, 78, 103, 258): A short summary first, details below.
- **Tidy addon page** (82, 200, 256): Sorted by area of the editor, without clutter.
- **Readable fonts** (117): Fonts made for good legibility, everywhere.
- **Shorter export window** (68, 26-31, 35): Only options that matter.
- **Text to speech in one block** (101, 102): Voice and language are chosen together.
- **Clear run buttons** (208, 209, 210): Simple shapes that show what is running.
- **Update question at the start** (S215): Instead of in the middle of the work.
- **Window buttons in every window** (353): One matching bar in the whole app.
- **Status colours** (223): Go, pause, stop and warning are always easy to see.
- **Icons that follow the theme** (222, 225): Single-colour icons in the text colour.
- **Typing inside the block** (325): No separate box on top of the block.
- **Clear drop marker** (328): A plain outline shows where a block will land.
- **Menus with only valid choices** (265): Known values are offered directly.
- **Font menus** (335): Normal menus that also take values.
- **Fixed menus are marked** (338, 342): An outline shows where no block fits.
- **Menus fit their content** (392, 394): No wide empty boxes.
- **−/+ buttons** (287, 410, 411, 413, 415, 448, 450): Square, side by side and without wasted space.
- **Stripes and outlines** (327, 333): Nested blocks are easy to tell apart, without outlines.
- **Alternating nested colours** (435): Inner blocks are a shade darker.
- **Seamless blocks** (337, 340, 474, 475): Smooth notches and no gaps at any zoom.
- **Less padding in blocks** (452): Fields and menus are as small as possible.
- **Pictures in blocks** (429, 442, 478): Microphone, speaker, eye and more instead of words.
- **Shorter block texts** (473, 477, 479): Without losing meaning.
- **Texts that say what blocks do** (481, 482): 16 block texts corrected.
- **Redrawn symbols** (443, 444, 445): All symbols in one straight, flat style.
- **Sharp lines at every screen scale** (342, 444): Every line is a whole number of pixels.
- **Icon menu bar** (396): Half as high, with names on hover.
- **Language choice with flags** (396): In the settings.
- **Useful sprite information** (288, 350): Backdrop name, size and arrows directly in the stage bar.
- **Small editor polish** (288, 290, 369, 377): Square zoom buttons, no empty strips and no needless labels.
- **Block search with real blocks** (447): Shows the blocks as they look in the code.
- **Free zooming out** (476): Down to the smallest size.
- **Snap to grid** (472): Scripts in the same row have exactly the same height.
- **Bigger handles** (393): Points in the costume editor are easier to grab.
- **Only working blocks for the stage** (479): Blocks without effect there are hidden.
- **Clicks that hit** (430): Clicking and dragging use the hitbox.
- **Clicks at the start of a frame** (486): Scripts start in a reliable order.
- **Save where it was opened** (467): No question for a place any more.
- **Question in its own box** (456, 269): "ask" looks the same everywhere.
- **Big files without a warning** (19): No message about upload limits.
- **Extension blocks without a repeated icon** (417): Shorter blocks.
- **The app is called 2D Cure** (name-2d-cure): New name in the app, its windows, shortcuts, installer, packager and exported games; installed copies update to it by themselves
- **Menus open by hovering** (flyout-menus-hover): Menus in blocks open under the mouse, use the whole screen height and only show a search bar when they are too long.
- **Block menus list only real choices** (menu-action-entries): No "rename", "delete" or "record..." among the names; "New message" and hints of empty menus are bold and underlined

## Cleanups

- **Online account parts** (12, 14, 15, 22, 23): Login, upload, cloud, project page and other website parts.
- **Restore points** (9): Off, with no needless saving.
- **Web-only extensions** (25, 85, 90, 91): Extensions that only work on a web page or need an online service without permission.
- **Unneeded extensions** (43, 49, 51, 52, 53, 58, 65, 66, 67, 458): About 200 duplicate, unfitting or hidden extensions.
- **Extensions merged** (49, 263, 371, 372, 461): More than 20 extensions became part of others.
- **Duplicate blocks** (257, 259): More than 170 blocks that did the same as another.
- **Hidden and legacy blocks** (86, 87, 88): About 150 blocks nobody could reach.
- **Code-language blocks** (270): Blocks that make no sense in a game.
- **Doubled motion, look and sensing blocks** (459, 460): One block for each job.
- **Doubled key blocks** (462): Replaced by the Input Map.
- **Doubled animation tools** (463): Replaced by Animation.
- **Speech bubbles and glides** (456): Replaced by text and tween blocks.
- **Pixel reading blocks** (370, 432b): Slow blocks that hitboxes made useless.
- **Doubled "when changed" and "or else" blocks** (470): One block for each job.
- **Plain "Clean up Blocks"** (454): Only the better one is left.
- **Old Scratch formats** (143): Support for versions 1.4 and 2.0.
- **Hardware kits** (80): The connection window and its parts.
- **Addons removed** (93, 94, 403, 414): More than 20 addons that were not needed.
- **Addons merged** (224): Eleven became five.
- **Export for one system at a time** (26-31, 35, 68): Unused targets and links in the packager.
- **Interface languages** (316, 317): 35 languages, most of whose speakers can use another one that stays.
- **Right-to-left layout** (395, 398): Its languages and its special code.
- **Old block shapes** (313, 314, 320): Unused shapes, notches and input types.
- **Input field types** (336): From 22 down to 13.
- **Leftover style code** (206, 207): Rules nothing used any more.
- **Leftover menus and engine code** (142, 266, 267): Old loaders, menus and switches.
- **Tutorial leftovers** (397): Step pictures and texts nobody saw.
- **Old speech recognition** (310): And the package only it used.
- **Folder loading and Edit menu** (396): Menu entries nobody needed.
- **Compiler parts without gain** (244, 247, 487): Removed after measuring no difference.
- **Old fonts** (117): 14 fonts replaced by a few readable ones.
- **Extension galleries** (72, 73, 483): And all code for loading extensions from addresses.
- **Debug messages** (81): Needless lines in the log.
- **One clock, one random generator** (154, 155, 156): Shared by all extensions.
- **One definition per block** (291, 292, 293, 294, 304): Instead of two versions of the same block.
- **One maker for modular blocks** (274, 275, 277): Shared by all of them.
- **Engine hooks** (119, 120, 121, 123, 124, 125): Extensions use official hooks instead of changing the engine.
- **One unpacker** (295): Shared by two extensions.
- **One table of movement curves** (296): Shared by tween and text effects.
- **One colour toolkit** (297): Shared by 20 extensions and the packager.
- **One picture toolkit** (298): Shared by 13 extensions.
- **One sprite menu** (299): Shared by 24 extensions.
- **One set of paint tools** (300, 301, 307): The paint tools share their common parts.
- **One set of input devices** (302, 459): Editor and games share gamepad, touch and camera.
- **One picture decoder for GIFs** (305): A second one of 380 KB is gone.
- **One set of small helpers** (306): Fonts, lists, encoding and names.
- **One set of symbols** (443): Doubled pictures merged.
- **One player for exported games** (458): Instead of two versions.
- **Project settings without hidden notes** (settings-in-project-json): Settings and category order are stored as proper entries of the project file instead of hidden notes on the stage.
- **Online and website parts** (remove-online-parts): Accounts, sharing, cloud variables, website pages, telemetry and empty tutorials are gone from the app
- **Old project formats and export types** (old-formats-and-targets): Conversions for TurboWarp projects and old extensions, and the NW.js and WebView export types nobody could choose, are gone
- **Lists of the original sprites and sounds** (leftovers-search): Four large lists nothing had used for a long time, and the code that loaded from PenguinMod's online library, are gone

## Security measures

- **Protected exports** (399, 400, 404, 405, 406, 407, 408): Exported games are encrypted, with names removed and no blocks inside.
- **No developer tools in protected games** (399): Nor open debug connections.
- **Own copies of everything** (S16, S29): The app is built only from own, fixed copies of all its parts.
- **Fixed build tools** (S1, S13): Every tool that builds the app has a fixed, checked version.
- **No contact with outside servers** (S29, S234, 22, 23): Blocked, also after redirects.
- **Checked updates** (S5): Every downloaded file is checked, and a failed update puts everything back.
- **No analytics** (15): Nothing about the user is measured or sent.
- **Only built-in extensions** (71, 105): No project can load foreign code.
- **One door to the web page** (159): Extensions reach dialogs and storage only through one controlled place.
- **Privacy notice before a login** (92): Players know what happens before they sign in.
- **No outside connection servers** (91): Games use only servers their maker chose.
- **Current browser engine** (S34, S376, 364): With all security fixes, in the app and in exported games.
- **Checked download names** (S234): Speech packs can only come from the known list.

## Not counted

Changes without a line of their own, or with a part that was left out:

- Caused by an earlier change of ours: S81, 32, 40, 41, 89, 109, S33, 102, 139, 148, 180, 197, 203, 213, 273, 288, 290, 331, 337, 339, 340, 342, 352, 384, 386, 420, 424, 425, 429, 437, 438, 439, 440, 442, 448, 449, 465, 471, 472, 474, 475, 498, 499
- Undone or removed again: 73, 175, 176, 244, 247
- Notes, tests and tools only: 153, S7, S38, S131, S253, S255, S256, S498
- Too small on its own: 24, 46, 50, 316b, 479b
