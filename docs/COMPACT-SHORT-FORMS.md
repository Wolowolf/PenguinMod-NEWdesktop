# Short forms for compacted blocks (section 466)

Every block of the editor was looked at on 2026-12-17; texts brought up to date on 2026-12-20 (sections 473 and 477: shorter texts in the blocks themselves; blocks the app no longer has are left out). A block can be under several rules. Texts are the source form (before the Block wording setting); [NAME] is an input or menu, ⟦⟧ a C mouth. Done in section 466: "then" before a mouth, units glued to their value (s, ms, °), "repeat N" → "N×", Block wording symbols in every mode.

Compact mode reads the words from the blocks, so a text shortened in a block is short here too. The rules for block texts (`docs/BLOCK-WORDING.md` "Short, but never less precise") ask for everyday words: the abbreviations below (char, min, h, #) are therefore only in compacted blocks (`compact` rules in `dictionary.js`, section 484).

Since section 480 compacted blocks use every symbol and picture of symbols mode, in words mode too. All rules are decided (user, 2026-12-23): each heading below says Yes or No. Do not propose a No again.

## Symbol mode: more words as symbols (section 478)

Decided by the user on 2026-12-20. Yes = built (dictionary.js), No = stays a word: do not propose it again.

- **Yes** (27 blocks): stop → ■. Not "stop checking".
- **Yes** (22 blocks): play / start → ▶. Not "when I start as clone", "start with perspective".
- **Yes** (5 blocks): pause → two bars
- **Yes** (4 blocks): resume → hollow triangle (as the button above the stage)
- **Yes** (31 blocks): show / hide in extensions and menus → eye / crossed eye. Not "hide triangles that turn", "show sprite (hide text)".
- **Yes** (9 blocks): left / right / top / bottom / up / down in more menus → arrows
- **Yes** (23 blocks): camera → camera picture. Not the webcam.
- **Yes** (32 blocks): note (music) → ♪
- **Yes** (11 blocks): mouse, mouse-pointer → pointer arrow
- **Yes** (4 blocks): fullscreen → four corners
- **Yes** (58 blocks): width / height → ↔ ↕. Not the thickness of a line or border.
- **No** (5 blocks): key of the keyboard → keycap (built in section 478, removed in section 479)
- **Yes** (3 blocks): "key" left out where its menu names a key; "any" → "any key" (section 479)
- **Yes** (4 blocks): ␣ → "spacebar" in key menus (section 479)
- **No** (2 blocks): unlocked → open padlock (only Steam achievements, not linked to the lock blocks)
- **Yes** (13 blocks): key of an encryption or translation → key
- **Yes** (12 blocks): close → ✕
- **Yes** (17 blocks): pen → pencil
- **Yes** (2 blocks): clipboard → clipboard picture
- **Yes** (6 blocks): folder / directory → folder picture
- **Yes** (8 blocks): gamepad / pad → gamepad picture
- **Yes** (27 blocks): video → film picture
- **Yes** (35 blocks): list → ≡ (three bars)
- **Yes** (2 blocks): exactly equal → "exactly =" (no longer ≡)
- **Yes** (2 blocks): lock / locked, caps lock, scroll lock → padlock. Caps lock and scroll lock are in the key menus.
- **No** (6 blocks): run → ▶
- **No** (8 blocks): loop / looping → loop arrow
- **No** (3 blocks): swap → ⇄
- **No** (4 blocks): timer → stopwatch
- **No** (15 blocks): broadcast / when I receive → envelope with an arrow out / in
- **No** (20 blocks): on / off in menus → ✓ ✗
- **No** (47 blocks): color → drop
- **No** (16 blocks): file → page picture
- **No** (49 blocks): reset / clear / restart → ↺ (looks like "turn left")
- **No** (10 blocks): square → ■ (would be "stop")
- **Yes, compacted blocks only** (5 blocks): angle → ∠ (section 484)
- **No** (10 blocks): next / previous → arrows
- **No** (94 blocks): costume, backdrop, sprite, clone, effect, touching → pictures (nobody would guess them). Not now, kept for later: see "For later"

Also No (listed below): set … to → =, change … by → +=, or / not, item of, length, join, create → +, contains. Below, "stop / start / play" and "show / hide" are built; "run" stays a word.

## For later: pictures for sprite, costume, backdrop, clone, effect, touching

Decided on 2026-12-23: not made now, but not forgotten (94 blocks). Look at it again when these symbols of the app are reworked, e.g. when the default penguin sprite becomes something else: a new default sprite could give the picture for "sprite".

## Logical (clear on their own)

### "then" before a C mouth: left out (done for every block) (3)
- **pm_controlsExpansion**: ifElseIf: if [CONDITION1] then / else if [CONDITION2] then · ifElseIfElse: if [CONDITION1] then / else if [CONDITION2] then / else
- **Extra-Controls**: doThenWhile: if [CON] then / while running / then

### "do" before a C mouth: left out (1) — **Yes, built (section 484)**
- **core**: control_run_as_sprite: as [RUN_AS_OPTION] do ⟦⟧

### seconds / secs / sec after an input → s (s already: unit glued, done) (28)
- **core**: control_wait: wait [DURATION] seconds · control_waitsecondsoruntil: wait [DURATION] seconds or until [CONDITION] · sound_play_at_seconds: start sound [SOUND_MENU] at [VALUE] seconds · sound_play_at_seconds_until_done: play sound [SOUND_MENU] starting at [VALUE] seconds and wait · sound_set_stop_fadeout_to: set fade out to [VALUE] seconds on [SOUND_MENU]
- **jg_tween**: tweenVariable: tween variable [VAR] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenXY: tween to x [X] y [Y] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenProperty: tween [PROPERTY] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenC: [MODE] ease [DIRECTION] [CHANGE] [START] to [END] in [SEC] seconds
- **pm_tilemap**: animateTile: animate tile [TILE] of [MAP] through [FRAMES] frames every [SECONDS] seconds
- **pm_inputMap**: pressKey: press key [KEY] for [SECONDS] seconds and [AND_WAIT] · clickMouse: click [BUTTON] mouse button at x [X] y [Y] for [SECONDS] seconds and [AND_WAIT]
- **Iris Text**: setAllTypingSpeeds: set typing speed for all characters to [SECONDS] seconds · setCustomTypingSpeed: set typing speed for custom characters [CHARS] to [SECONDS] seconds · animateCharNew: animate character [INDEX] [PROPERTY] to [VALUE] over [SECS] seconds easing [EASING] [DIRECTION] and [WAIT] · waitMarkup: wait [SECONDS] seconds
- **Sound Waves**: playNoteV2: play [WAVE] note [NOTE] for [DURATION] seconds as ID [ID]
- **Video**: startVideo: start video [NAME] at [DURATION] seconds · startVideoAndWait: start video [NAME] at [DURATION] seconds and wait
- **Sound Expanded**: startLoopingBeginEnd: start looping [SOUND] loop region [START] to [END] seconds · playSoundToAndWait: play sound [SOUND] from [START] to [END] seconds and wait · playSoundTo: start sound [SOUND] from [START] to [END] seconds
- **Recording**: recordForX: record for [TIME] seconds
- **Gamepad-Expanded**: rumble: rumble strong [s] and weak [w] for [t] seconds on pad [i]
- **Geolocation**: setTimeoutTo: set timeout to [SECONDS] seconds
- **Time-Calculation**: converttotime: convert [VALUE] seconds to [ROUND] time
- **Extra-Controls**: repeatSecUntil: repeat for [NUM] seconds or until [CON]
- **MIDI-Tools**: jumpToTime: jump to time [TIME] seconds

### milliseconds / millis after an input → ms (0)

### degrees / deg after an input → ° (done) (9)
- **core**: motion_turnleft: turn <rotate-left> [DEGREES] degrees · motion_turnright: turn <rotate-right> [DEGREES] degrees
- **pm_camera**: turnRight: turn camera [DIRECTION] [DEGREES] degrees · turnLeft: turn camera [DIRECTION] [DEGREES] degrees
- **Iris Text**: setCharRotation: set character [INDEX] rotation to [DEG] degrees · changeCharRotation: change character [INDEX] rotation by [DEG] degrees
- **3D Math**: rotateAroundPointV2: V2: rotate [a] around [b] by [yaw] degrees · rotateAroundCenterV2: V2: rotate [a] around center by [yaw] degrees
- **Simple 3D**: matRotate: rotate around [AXIS] by [ANGLE] degrees

### pixels after an input → px (1) — **Yes, built (section 484)**
- **Canvas Effects**: setBorder: set canvas border to [WIDTH] pixels [STYLE] with color [COLOR1] and background [COLOR2]

### percent after an input → % (0) — **Yes, built (section 484); no block uses it today**

### repeat [N] (times) loop → N× (1)
- **core**: control_repeat: repeat [TIMES] ⟦⟧ <repeat>

### forever loop → ∞ (1)
- **core**: control_forever: forever ⟦⟧ <repeat>

### arithmetic words → + − × ÷ ^ √ ² π ∞ (2) — **Yes, built (section 484): "squared magnitude" → "magnitude²"**
- **3D Math**: magnitudeSqV3: V3: squared magnitude of [a] · magnitudeSqV2: V2: squared magnitude of [a]

### comparison words → = ≠ < > ≤ ≥ (1)
- **pm_operatorsExpansion**: exactlyEqual: [ONE] exactly equals [TWO]

### "?" at the end of a Boolean: done in the blocks themselves (0 left)
Booleans end without "?" since section 473.

### "get" at the start of a reporter: done in the blocks themselves (0 left)
No reporter starts with "get" since section 473.

## Need a decision

### set [X] to [V] → X = V (could read as the = comparison; decided in section 477 for the blocks: "set … to" stays) (217) — **No**
- **core**: data_arraylist: set [LIST] to array [VALUE] · looks_setStretch: set stretch to x [X] y [Y] · looks_setTintColor: set tint color to [color] · looks_seteffectto: set [EFFECT] effect to [VALUE] · looks_setsizeto: set size to [SIZE] % · motion_setx: set x to [X] · motion_sety: set y to [Y] · procedures_set: set [PARAM] to [VALUE] · sensing_set_of: set [PROPERTY] of [OBJECT] to [VALUE] · sound_set_stop_fadeout_to: set fade out to [VALUE] seconds on [SOUND_MENU] · sound_seteffectto: set [EFFECT] effect to [VALUE] · sound_setvolumeto: set volume to [VOLUME] %
- **scratch3_pen**: setPenColorToColor: set pen color to [COLOR] · setPenColorParamTo: set pen [COLOR_PARAM] to [VALUE] · setPenSizeTo: set pen size to [SIZE] · setPrintFont: set print font to [FONT] · setPrintFontSize: set print font size to [SIZE] · setPrintFontColor: set print font color to [COLOR] · setPrintFontStrokeColor: set print stroke color to [COLOR] · setPrintFontStrokeWidth: set print stroke width to [WIDTH] · setPrintFontWeight: set print font weight to [WEIGHT]
- **pm_operatorsExpansion**: setReplacer: set replacer [REPLACER] to [TEXT]
- **jg_tailgating**: savePositionsBehindSprite: set max saved positions behind [NAME] to [MAX]
- **pm_camera**: setXpos: set camera x to [X] · setYpos: set camera y to [Y] · zoom (set): [OP] camera zoom to [ZOOM] %
- **pm_tilemap**: setTileset: set tileset of [MAP] to [COSTUME] tiles [WIDTH] by [HEIGHT] · setTile: set tile at column [COLUMN] row [ROW] of [MAP] to [TILE] · setTurn: set turn of tile at column [COLUMN] row [ROW] of [MAP] to [TURN] · setPosition: set position of [MAP] to x [X] y [Y] · setSize: set size of [MAP] to [SIZE] % · setEffect: set [EFFECT] effect of [MAP] to [VALUE] · setDrawing: set drawing of [MAP] to [STYLE] · setScrollSpeed: set camera scroll speed of [MAP] to [SPEED] %
- **pm_animation**: setFrame: set animation frame to [FRAME] · setSpeed: set animation speed to [SPEED] % · setFps: set fps of animation [NAME] to [FPS] · setMode: set animation [NAME] to [MODE] · setFrameLength: set length of frame [FRAME] of animation [NAME] to [LENGTH] frames
- **pm_sprite_tree**: setParent: set parent to [PARENT] · setLocal: set local [PART] to [VALUE]
- **pm_pathfinding**: setBlocked: set cell x [X] y [Y] to [STATE] · setCost: set cost of cell x [X] y [Y] to [COST]
- **Iris Text**: setBaseSize: set text size to [SIZE] · setFont: set font to [FONT] · setEmojiMode: set emoji mode to [MODE] · setAllTypingSpeeds: set typing speed for all characters to [SECONDS] seconds · setCustomTypingSpeed: set typing speed for custom characters [CHARS] to [SECONDS] seconds · setTextShadowColor: set shadow color to [COLOR] · setTextShadowOpacity: set shadow ghost to [PCT] % · setTextShadowBlur: set shadow blur to [BLUR] · setTextBackgroundColor: set text background color to [COLOR] · setTextBackgroundOpacity: set text background ghost to [PCT] % · setTextBackgroundRadius: set text background radius to [RADIUS] · setTextBackgroundPadding: set text background padding to [PADDING] · setBackgroundBorder: set background border color to [COLOR] size to [SIZE] · setBackgroundBorderColor: set background border color to [COLOR] · setBackgroundBorderSize: set background border size to [SIZE] · setBackgroundBorderRoundness: set background border roundness to [ROUNDNESS] % · setTextBorderColor: set text border color to [COLOR] · setTextBorderOpacity: set text border ghost to [PCT] % · setTextBorderSize: set text border size to [SIZE] · setMaxHeight: set max height to [HEIGHT] · setMaxDimensions: set max width to [WIDTH] and max height to [HEIGHT] · setLineHeight: set line height to [HEIGHT] · setCharPos: set character [INDEX] position to x [X] y [Y] · setCharAxisPos: set character [INDEX] [AXIS] to [VALUE] · setCharRotation: set character [INDEX] rotation to [DEG] degrees · setCharScale: set character [INDEX] scale to [PCT] % · setCharOpacity: set character [INDEX] ghost to [PCT] % · setCharColor: set character [INDEX] color to [COLOR] · setCharacterStyle: set style of character [INDEX] to JSON [STYLE] · setCharacterMaskCoverage: set character [START] to [END] mask coverage to [COVERAGE] % · setCharacterMaskDirection: set character [START] to [END] mask direction to [DIRECTION] · setCharacterMaskSeamless: set character [START] to [END] mask seamless [SEAMLESS] · setCharacterMaskOpacity: set character [START] to [END] mask ghost to [OPACITY] % · setCharacterMaskBlur: set character [START] to [END] mask blur to [BLUR] · setCharacterMaskPosition: set character [START] to [END] mask position to x [X] y [Y] · setCharacterMaskZoom: set character [START] to [END] mask zoom to [ZOOM] % · setCharacterMaskRotation: set character [START] to [END] mask rotation to [ROTATION]
- **Boxed Physics**: setBodyAttr: set [BODYATTR] of object [NAME] to [VALUE] · changevel: set velocity of object [NAME] to x [X] y [Y] direction [DIR] · rotateto: set rotation of object [NAME] to [ROT]
- **Lighting**: setCameraFollowName: set camera to follow [NAME] · setLightCameraName: set light [ID] to follow camera [NAME] · setShadowOpacity: set overlay ghost to [OPACITY]% · setBgOpacity: set background ghost to [OPACITY]% · setLightColor: set light [ID] color to [COLOR] · settingSetBgOpacity: set background ghost to [OPACITY] · settingSetAmbient: set ambient color to [COLOR] · settingSetBloomRadius: set bloom radius to [VALUE] · settingSetBloomThreshold: set bloom threshold to [VALUE] · settingSetPixelSize: set pixel size to [SIZE] · settingSetColorTemp: set color temperature to [VALUE]
- **3D Math**: setOpMode: set [mode] to [enable]
- **Beat Sync**: setBPM: set BPM to [BPM] · setBeatsPerMeasure: set beats per measure to [NUM]
- **Text To Speech**: setVoice: set voice to [VOICE] language to [LANGUAGE] · setSpeed: set speed to [SPEED] · setPitch: set pitch to [PITCH] · setCloneVoice: set voice to clone of sound [SOUND]
- **Notifications**: setCustomStyle: set toast style [STYLE] to [VALUE] · setTypeStyle: set [TYPE] toast background to [BG] and text color to [COLOR]
- **Translation Keys**: set_translation_json: set current translation data to JSON [json] · set_lang_translation_json: set translation data of language [lang] to JSON [json] · set_current_language: set language to [lang]
- **Device Motion**: setTiltThreshold: set tilt threshold to [THRESHOLD]
- **Google Sign-in**: setPrivacy: set privacy policy address to [URL]
- **Sound Waves**: setAllVolume: set volume of all notes to [VOLUME]% · setAllPitch: set pitch of all notes to [PITCH]
- **Camera Sensing**: setSizeToFaceSize: set size to face size
- **Mouse Cursor**: setCur: set cursor to [cur] · setCursorImage: set cursor to current costume center [position] max size [size]
- **Runtime Options**: setEnabled: set turbo mode to [enabled] · setFramerate: set framerate limit to [fps]
- **Local Storage**: set: set [KEY] to [VALUE] in storage · setProjectId: set namespace to [ID]
- **Video**: toggleLooping: set video [NAME] to [LOOP] · setVolume: set volume of video [NAME] to [VALUE] · setPlaybackRate: set playback rate of video [NAME] to [RATE]
- **Pen Plus V7**: setStampAttribute: set pen square [target] to [number] · setTrianglePointAttribute: set triangle point [point] [attribute] to [value] · setWholeTrianglePointAttribute: set triangle [wholeAttribute] to [value] · setpixelcolor: set pixel [x] [y] color to [color] in [costume] · setTextureInShader: set texture [uniformName] in [shader] to [texture] · setNumberInShader: set number [uniformName] in [shader] to [number] · setVec2InShader: set vector 2 [uniformName] in [shader] to [numberX] [numberY] · setVec3InShader: set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setVec4InShader: set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · setMatrixInShader: set matrix [uniformName] in [shader] to [list] · setMatrixInShaderArray: set matrix [uniformName] in [shader] to [array] · setCubeInShader: set cubemap [uniformName] in [shader] to [cubemap] · setArrayNumberInShader: set item [item] in number array [uniformName] in [shader] to [number] · setArrayVec2InShader: set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY] · setArrayVec3InShader: set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setArrayVec4InShader: set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · setNumberAttributeInShader: set number attribute [attributeName] of point [pointID] in [shader] to [number] · setVec2AttributeInShader: set vector 2 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] · setVec3AttributeInShader: set vector 3 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] · setVec4AttributeInShader: set vector 4 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] [numberW] · editTriDef: set [attribute] of point [id] to [value] in [def] · setTriangleFilterMode: set texture filter mode to [filter]
- **Simple 3D**: setMeshDrawRange: set [NAME] vertex draw range from [START] to [END] · setMeshDrawRanges: set [NAME] vertex draw ranges from [STARTS] to [ENDS] · setRenderTargetBox: set [BOXTYPE] to x1 [X1] y1 [Y1] x2 [X2] y2 [Y2] · setCanvasSize: set canvas [SIZE] to x [X] y [Y] · setLayerVisibility: set Simple3D layer visibility to [STATE]
- **Clones Plus**: setVariableOfClone: set variable [INPUTA] to [INPUTB] for clones with [INPUTC] set to [INPUTD] · setVariableOfMainSprite: set variable [INPUTA] to [INPUTB] for main sprite
- **Mobile Keyboard**: setCurrentValue: set text box value to [TEXT]
- **Window Controls**: setX: set window x to [X] · setY: set window y to [Y] · setW: set window width to [W] · setH: set window height to [H] · changeTitleTo: set window title to [TITLE]
- **Color Picker**: setPos: set picker position to x [X] y [Y] · setColor: set picker color to [COLOR]
- **Sound Expanded**: setProjectVolume: set project volume to [VALUE]%
- **Network**: set_header_block: set request header [NAME] to [VALUE] · set_headers_json_block: set request headers to JSON [JSON] · set_form_block: set [NAME] to [VALUE] in multipart form
- **Canvas Effects**: seteffect: set canvas [EFFECT] to [NUMBER] · setBorder: set canvas border to [WIDTH] pixels [STYLE] with color [COLOR1] and background [COLOR2] · renderscale: set canvas render size to width [X] height [Y]
- **Zip**: setFileMeta: set [META] of [FILE] to [VALUE] · setComment: set archive comment to [COMMENT]
- **Steamworks**: setAchievement: set achievement [ACHIEVEMENT] unlocked to [STATUS]
- **Sharktilities**: setTargetCostume: set costume of [SPRITE] to [NUM] · unboundSound: set [EFFECT] of [SPRITE] to [VALUE] unclamped
- **Hyper-Sense**: setScrollDist: set scroll distance [POS] to [AMT] · setAskType: set ask box input to [TYPE] default value [TEXT] · setAskList: set ask box input to dropdown with items in array [LIST]
- **Popup-Phoenix**: setPopupPos: set position of [ID] to x [X] y [Y] · setDefaultValue: set default value of input [ID] to [VALUE] · setDropOptions: set options of dropdown [ID] to [ARRAY] · setForceClose: set auto-close action in popup [ID] to [KEY] key · setPopupAlign: set alignment of popup [ID] to [TYPE] · setInputAlign: set alignment of input [ID] to [TYPE] · setInputFont: set font of [ELEMENT] [ID] to [FONT] · setInputFontSZ: set font size of [ELEMENT] [ID] to [SIZE] · setElementOutline: set text outline of [ELEMENT] [ID] to color [COLOR] weight [WEIGHT] · setElementAtt: set [PARAM] of [ELEMENT] [ID] to [VALUE] · setElementBorder: set border of [ELEMENT] [ID] to [TYPE] [COLOR] weight [WEIGHT] · setElementShadow: set shadow of [ELEMENT] [ID] to x [X] y [Y] color [COLOR] blur [AMT] strength [BLUR] · setElementEffect: set [EFFECT] of [ELEMENT] [ID] to [VALUE]
- **Particle-Engine**: setEngineSize: set size of [TARGET] engine to x [x] y [y] · setCanvasQuality: set quality of [TARGET] engine to [QUALITY] · setLayer: set layer of [TARGET] engine to [VAL] · setEngineBlend: set blend mode of engine [TARGET] to [TYPE] · setEmitPos: set position of emitter [NAME] in [TARGET] to x [x] y [y] · setEmitTexture: set texture of emitter [NAME] in [TARGET] to [IMG] · setEmitMotion: set [TYPE] of emitter [NAME] in [TARGET] to [VAL] ± [INT] · setEmitColor: set [TYPE] color of emitter [NAME] in [TARGET] to [VAL] ± [INT]
- **Files-Expanded**: borderColors: set selector [OPTION] color to [COLOR] · visualsSelect: set selector [OPTION] to [AMT] · imageSet: set selector image to [IMG] · borderTypeSet: set selector border type to [TYPE] · fontSet: set selector font to [FONT] · textSet: set file selector text to [TEXT]
- **Temporary-Variables**: setVar: set [TYPE] var [NAME] to [VALUE]
- **Variables-and-Lists**: setString: set variable [VARIABLE] to [STRING] · setColor: set picker color to [COLOR] · setFont: set font of [VARIABLE] monitor to [FONT] · setFontSize: set font size of [VARIABLE] monitor to [SIZE] · setEffect: set [EFFECT] of [VARIABLE] monitor to [AMOUNT]
- **Gamepad-Expanded**: deadzone: set axis deadzone to [i] · deadzoneButton: set button deadzone to [i]
- **Geolocation**: setTimeoutTo: set timeout to [SECONDS] seconds · setAccuracy: set accuracy to [ACCURACY]
- **Color-Master**: changeHexAtt: set [ATT] of [COLOR] to [NUM]
- **QR-Codes**: setColors: set QR [TYPE] to [COLOR]
- **GIF-Manager**: setQuality: set color quality of GIF [NAME] to [NUM] · setDither: set dithering of GIF [NAME] to [TYPE]
- **Turbo-Skins**: setCostumeSkin: set skin of [TARGET] to [NAME] in [SCRAP] · setHitbox: set hitbox of skin [NAME] to [SCRAP]
- **MIDI-Tools**: setPlaybackRate: set playback speed to [RATE]x · setActiveTrack: set active track to [INDEX]

### change [X] by [V] → X += V (could read as a sum) (27) — **No**
- **core**: looks_changeStretch: change stretch by x [X] y [Y] · looks_changeeffectby: change [EFFECT] effect by [CHANGE] · looks_changesizeby: change size by [CHANGE] · motion_changebyxy: change by x [DX] y [DY] · motion_changexby: change x by [DX] · motion_changeyby: change y by [DY] · sound_changeeffectby: change [EFFECT] effect by [VALUE] · sound_changevolumeby: change volume by [VOLUME]
- **scratch3_pen**: changePenColorParamBy: change pen [COLOR_PARAM] by [VALUE] · changePenSizeBy: change pen size by [SIZE]
- **pm_camera**: changeXpos: change camera x by [X] · changeYpos: change camera y by [Y] · zoom (change): [OP] camera zoom by [ZOOM] %
- **pm_tilemap**: changePosition: change position of [MAP] by x [X] y [Y] · changeEffect: change [EFFECT] effect of [MAP] by [VALUE]
- **Iris Text**: changeCharPos: change character [INDEX] position by x [X] y [Y] · changeCharRotation: change character [INDEX] rotation by [DEG] degrees · changeCharacterMaskPosition: change character [START] to [END] mask position by x [X] y [Y]
- **Lighting**: changeLightProp: change [PROP] of light [ID] by [VAL]
- **Window Controls**: changeX: change window x by [X] · changeY: change window y by [Y] · changeW: change window width by [W] · changeH: change window height by [H]
- **Sound Expanded**: changeProjectVolume: change project volume by [VALUE]
- **Canvas Effects**: changeEffect: change canvas [EFFECT] by [NUMBER]
- **Hyper-Sense**: changeScrollDist: change scroll distance [POS] by [AMT]
- **Temporary-Variables**: changeVar: change [TYPE] var [NAME] by [VALUE]

### when ⚑ clicked / other hats: "when" left out (the hat shape says it) (57) — **Yes, built (section 484)**
- **core**: control_start_as_clone: when I start as clone · event_whenanything: when [ANYTHING] · event_whenbackdropswitchesto: when backdrop switches to [BACKDROP] · event_whenbroadcastreceived: when I receive [BROADCAST_OPTION] · event_whenflagclicked: when <blue-flag> clicked · event_whengreaterthan: when [WHENGREATERTHANMENU] > [VALUE] · event_whenmousescrolled: when mouse scrolled [KEY_OPTION] · event_whenstopclicked: when <control_stop> clicked · event_whenthisspriteclicked: when this sprite clicked
- **pm_eventsExpansion**: whenSpriteClicked: when [SPRITE] clicked · receivedData: when I receive [BROADCAST] with data · whenTrueFalse: when [CONDITION] becomes [STATE] · whenValueChanged: when [INPUT] changed · whenScreenChanges: when [SCREEN] entered · whenSpriteDragDrop: when [SPRITE] [TYPE] · whenCostumeChanged: when costume switches to [COSTUME] · whenSpriteListChange: when [TARGET_TYPE] [TYPE] · whenAnyMsgReceived: when I receive any message · whenMsgReceived: when I receive [MSG]
- **pm_inputMap**: whenAction: when action [ACTION] [EVENT]
- **Iris Text**: onCharAnimationFinished: when character animation finishes
- **Beat Sync**: whenBeatReachesStep: when beat reaches step [STEP] · whenBeatBetween: when beat position between [A] and [B] · whenFullBeat: when full beat · whenMeasureHappen: when new measure starts · whenNthBeatInMeasure: when beat [N] in measure starts · whenBeatStarted: when syncing starts · whenBeatStopped: when syncing stops
- **Extra Timers**: whengt: when [TIMER] > [TIME] [UNITS]
- **Device Motion**: whenNewMotionCaptureReceived: when new motion data
- **MIDI Controller**: whenNotePressed: when MIDI note pressed · whenNoteReleased: when MIDI note released · whenSpecificNotePressed: when note [NOTE] pressed · whenSequencePlayed: when sequence [SEQUENCE] played
- **Camera Sensing**: whenTilted: when face tilts [DIRECTION] · whenSpriteTouchesPart: when this sprite touches [PART]
- **Runtime Options**: whenChange: when [WHAT] changed
- **Clipboard**: whenCopied: when something copied · whenPasted: when something pasted
- **Simple 3D**: whenCanvasResized: when canvas resolution changes
- **Clones Plus**: whenCloneStartsWithVar: when I start as clone with [INPUTA] set to [INPUTB]
- **Color Picker**: whenChanged: when color changed
- **CloudLink V4**: onConnect: when connected · onClose: when disconnected · onListener: when new message with listener [ID] · onNewPacket: when new [TYPE] message · onNewVar: when new [TYPE] data for [VAR] · whenuserdisconnects: when any user disconnects · whenuserconnects: when any user connects
- **Font Manager**: whenFont: when font [ADDED]
- **Sharktilities**: whenChanged: when color changed
- **Recording**: whenMic: when mic turns [ON_OFF]
- **Geolocation**: whenLocationChanged: when location changed
- **MIDI-Tools**: onAnyNote: when any note played · onPlaybackEnd: when MIDI playback ends · onPause: when MIDI paused · onResume: when MIDI resumed

### "is" at the start of a Boolean: done in the blocks themselves (2 left)
Done in section 473 where the rest still reads as a condition, the value comes first since section 477. Left:
- **core**: control_is_clone: is clone
- **MIDI**: isDrumInstrument: is drum instrument

### and / or / not → ∧ ∨ ¬ (or & | !) (1) — **"and" → "&" in every block that has it, built (section 484); or / not stay words**
- **core**: operator_not: not [OPERAND]

### item [I] of [L] → L[I] (3) — **No**
- **core**: data_itemoflist: item [INDEX] of [LIST] · data_replaceitemoflist: replace item [INDEX] of [LIST] with [ITEM]
- **pm_operatorsExpansion**: split: item [ITEM] of [STRING] split by [SPLIT]

### length of [X] → |X| or #X (4) — **No**
- **core**: data_lengthoflist: length of [LIST] · operator_length: length of [STRING] · sound_getLength: length of [SOUND_MENU]
- **pm_animation**: setFrameLength: set length of frame [FRAME] of animation [NAME] to [LENGTH] frames

### minutes / hours / days after an input → min / h / d (0) — **min and h yes, built (section 484), no block uses them today; days stays a word**

### unit words after a value left out (steps, layers, times…) (4) — **No**
- **core**: looks_goforwardbackwardlayers: go [FORWARD_BACKWARD] [NUM] layers · motion_movesteps: move [STEPS] steps
- **pm_motionExpansion**: steptowards: move [STEPS] steps towards x [X] y [Y]
- **pm_camera**: moveSteps: move camera [STEPS] steps

### x position / y position → x / y (3) — **No**
- **core**: motion_xposition: x position · motion_yposition: y position
- **Iris Text**: getCharY: y position of character [INDEX]

### "current" / "the" / "a": done in the blocks themselves (18 left)
Done in section 477 wherever nothing is lost. Left on purpose (they add precision):
- **core**: sensing_current: current [CURRENTMENU]
- **pm_motionExpansion**: tweentowards: move [PERCENT]% of the way to x [X] y [Y]
- **pm_sensingExpansion**: currentMillisecond: current millisecond
- **pm_animation**: currentAnimation: current animation
- **Translation Keys**: get_translation_json: current translation data as JSON · set_translation_json: set current translation data to JSON [json] · clear_translations: clear current translation data · add_translation: add translation key [key] with value [value] to current language · remove_translation: remove translation key [key] from current language
- **MIDI Controller**: currentChannel: current channel
- **Mouse Cursor**: setCursorImage: set cursor to current costume center [position] max size [size]
- **Simple 3D**: clearColor: set clear color R [RED] G [GREEN] B [BLUE] A [ALPHA]
- **Zip**: close: close current archive · currentArchive: current archive name
- **Scenes**: currentScene: current scene
- **Pen-Papers**: currentPaper: current paper
- **MIDI-Tools**: getCurrentTime: MIDI current time (seconds) · getCurrentMeasure: MIDI current measure

### "effect" after an effect menu left out (9) — **No**
- **core**: looks_changeeffectby: change [EFFECT] effect by [CHANGE] · looks_getEffectValue: [EFFECT] effect · looks_seteffectto: set [EFFECT] effect to [VALUE] · sound_changeeffectby: change [EFFECT] effect by [VALUE] · sound_getEffectValue: [EFFECT] effect · sound_seteffectto: set [EFFECT] effect to [VALUE]
- **pm_tilemap**: setEffect: set [EFFECT] effect of [MAP] to [VALUE] · changeEffect: change [EFFECT] effect of [MAP] by [VALUE]
- **Looks Plus**: effectValue: [EFFECT] effect of [TARGET]

### "list" / "variable" before its own menu left out (16) — **No**
- **core**: data_hidelist: hide list [LIST] · data_listarray: list [LIST] as an array · data_showlist: show list [LIST]
- **jg_tween**: tweenVariable: tween variable [VAR] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenVariableCancel: stop tween for variable [VAR]
- **pm_tilemap**: putList: put tiles from list [LIST] into [MAP] at column [COLUMN] row [ROW]
- **Pen Plus V7**: renderTexturedTrisFromList: draw textured triangles from list [list] using [tex] · renderShaderTrisFromList: draw shader triangles from list [list] using [shader]
- **Simple 3D**: textureFromList: texture from list [NAME] at [POS] of size [WIDTH] [HEIGHT]
- **Clones Plus**: setVariableOfClone: set variable [INPUTA] to [INPUTB] for clones with [INPUTC] set to [INPUTD] · getVariableOfClone: variable [INPUTA] of clone with [INPUTB] set to [INPUTC] · setVariableOfMainSprite: set variable [INPUTA] to [INPUTB] for main sprite · getVariableOfMainSprite: variable [INPUT] of main sprite
- **CloudLink V4**: sendGDataAsVar: send variable [VAR] with data [DATA] · sendPDataAsVar: send variable [VAR] to [ID] with data [DATA]
- **Variables-and-Lists**: setVis: [VIS] variable [VAR]

### character → char (40) — **Yes, built (section 484)**
- **core**: operator_tabCharacter: tab character
- **Iris Text**: setCustomTypingSpeed: set typing speed for custom characters [CHARS] to [SECONDS] seconds · onCharacterType: when character typed · repeatForEachChar: for each character [CHAR] · repeatForCharInLine: for each character [CHAR] in line [LINE] · setResetCharTransformsOnText: reset character transforms on show/type text [ENABLED] · setCharPos: set character [INDEX] position to x [X] y [Y] · changeCharPos: change character [INDEX] position by x [X] y [Y] · setCharAxisPos: set character [INDEX] [AXIS] to [VALUE] · setCharRotation: set character [INDEX] rotation to [DEG] degrees · changeCharRotation: change character [INDEX] rotation by [DEG] degrees · setCharScale: set character [INDEX] scale to [PCT] % · setCharOpacity: set character [INDEX] ghost to [PCT] % · setCharColor: set character [INDEX] color to [COLOR] · clearCharColor: clear character [INDEX] color override · animateCharNew: animate character [INDEX] [PROPERTY] to [VALUE] over [SECS] seconds easing [EASING] [DIRECTION] and [WAIT] · stopCharAnimations: stop animations for character [INDEX] · onCharAnimationFinished: when character animation finishes · resetCharTransform: reset character [INDEX] transform · resetAllCharTransforms: reset all character transforms · getCharacterStyle: style of character [INDEX] as JSON · setCharacterStyle: set style of character [INDEX] to JSON [STYLE] · resetCharacterStyle: reset style of character [INDEX] · setCharacterMask: set character [START] to [END] mask to costume [COSTUME] · setCharacterMaskCoverage: set character [START] to [END] mask coverage to [COVERAGE] % · setCharacterMaskDirection: set character [START] to [END] mask direction to [DIRECTION] · setCharacterMaskSeamless: set character [START] to [END] mask seamless [SEAMLESS] · setCharacterMaskOpacity: set character [START] to [END] mask ghost to [OPACITY] % · setCharacterMaskBlur: set character [START] to [END] mask blur to [BLUR] · setCharacterMaskPosition: set character [START] to [END] mask position to x [X] y [Y] · changeCharacterMaskPosition: change character [START] to [END] mask position by x [X] y [Y] · setCharacterMaskZoom: set character [START] to [END] mask zoom to [ZOOM] % · setCharacterMaskRotation: set character [START] to [END] mask rotation to [ROTATION] · clearCharacterMask: clear character [START] to [END] mask · clearAllCharacterMasks: clear all character masks · characterHasMask: character [INDEX] has mask · getCharY: y position of character [INDEX] · getCharAt: character [INDEX] of text · getCharDimension: character [INDEX] [DIMENSION] · getCharCount: number of characters

### "named" before a name: done in the blocks themselves (5 left)
Done in section 477 where "named" follows the noun directly. Left on purpose (between two inputs):
- **Zip**: openAs: open archive from zip [TYPE] [DATA] named [NAME]
- **Recording**: saveRecording: save recording to [SPRITE] named [NAME]
- **Turbo-Skins**: createSkin: create [TYPE] skin [IMG] named [NAME]
- **Files-Expanded**: setStoredFile: open [MULTI] [FILE] files and store as [TYPE] named [NAME] · storedFolder: open folder and store files as [TYPE] named [NAME]

### width / height → w / h (32)
- **scratch3_pen**: drawRect: draw [COLOR] rectangle at x [X] y [Y] width [WIDTH] height [HEIGHT] · drawUriImageWHR: draw image [URI] at x [X] y [Y] width [WIDTH] height [HEIGHT] pointed at [ROTATE] · drawUriImageWHCX1Y1X2Y2R: draw image [URI] at x [X] y [Y] width [WIDTH] height [HEIGHT] cropping from x [CROPX] y [CROPY] width [CROPW] height [CROPH] pointed at [ROTATE] · setPrintFontStrokeWidth: set print stroke width to [WIDTH]
- **pm_pathfinding**: makeGrid: make grid width [WIDTH] height [HEIGHT]
- **Iris Text**: setMaxHeight: set max height to [HEIGHT] · setMaxDimensions: set max width to [WIDTH] and max height to [HEIGHT] · clearMaxDimensions: remove max width and height · setLineHeight: set line height to [HEIGHT] · getExactTextHeight: text height
- **Boxed Physics**: defineRect: define box width [WIDTH] height [HEIGHT]
- **Lighting**: createAreaLight: create area light [ID] at x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR] softness [SOFTNESS]
- **Runtime Options**: setDimensions: set stage size width [width] height [height]
- **Pen Plus V7**: addBlankIMG: add blank [color] image [name] width [width] height [height] to Pen+ library · createRenderTextureOfSize: create render texture [name] of size [width] [height]
- **Simple 3D**: stageSizeWidth: stage width · stageSizeHeight: stage height · canvasWidth: canvas width · canvasHeight: canvas height
- **Window Controls**: resizeTo: resize window to width [W] height [H] · changeW: change window width by [W] · setW: set window width to [W] · changeH: change window height by [H] · setH: set window height to [H] · windowW: window width · windowH: window height · screenW: screen width · screenH: screen height
- **Network**: open_window_block: open [USER_URL] in new window width [WIDTH] height [HEIGHT] left [LEFT] top [TOP]
- **Canvas Effects**: renderscale: set canvas render size to width [X] height [Y]
- **Sharktilities**: genShape: make [TYPE] shape with points [POINTS] filled [COLOR] width [WIDTH] height [HEIGHT] x [X] y [Y] curve [LINE]
- **Hyper-Sense**: setAskDisplay: set ask monitor x [x] y [y] width [width]

### number → # (decided in section 477: "number of" stays words everywhere; only the costume/backdrop menu shows #) (13) — **Yes, built (section 484); "number of" (a count) stays words**
- **core**: sensing_thing_is_number: [TEXT1] is number
- **pm_operatorsExpansion**: isPrime: [NUM] is prime number · truncateNumber: truncate number [NUM] · is_safe_number_block: [A] is safe number
- **Beat Sync**: getCurrentMeasure: measure number
- **Random Utilities**: rndchance: random number 1-10 with [RND]% chance for 1
- **MIDI Controller**: currentNote: note number
- **Pen Plus V7**: setStampAttribute: set pen square [target] to [number] · setNumberInShader: set number [uniformName] in [shader] to [number] · getNumberInShader: number [uniformName] in [shader] · setArrayNumberInShader: set item [item] in number array [uniformName] in [shader] to [number] · getArrayNumberInShader: item [item] of number array [uniformName] in [shader] · setNumberAttributeInShader: set number attribute [attributeName] of point [pointID] in [shader] to [number]

### "and wait" / "until done" → ⌛ (already a picture in symbols mode) (15)
- **core**: event_broadcastandwait: broadcast [BROADCAST_INPUT] and wait · sensing_askandwait: ask [QUESTION] and wait · sound_play_at_seconds_until_done: play sound [SOUND_MENU] starting at [VALUE] seconds and wait · sound_playuntildone: play sound [SOUND_MENU] and wait
- **pm_eventsExpansion**: broadcastFunction: broadcast [BROADCAST] and wait · broadcastFunctionArgs: broadcast [BROADCAST] with data [ARGS] and wait · broadcastToTargetAndWait: broadcast [BROADCAST] to [SPRITE] and wait · broadcastDataToTargetAndWait: broadcast [BROADCAST] to [SPRITE] with data [DATA] and wait
- **pm_animation**: playAndWait: play animation [NAME] and wait
- **Text To Speech**: speakAndWait: speak [TEXT] and wait
- **Video**: startVideoAndWait: start video [NAME] at [DURATION] seconds and wait
- **Mobile Keyboard**: showKeyboardAndWaitBlock: show [TYPE] keyboard and wait
- **Sound Expanded**: playSoundToAndWait: play sound [SOUND] from [START] to [END] seconds and wait
- **Popup-Phoenix**: showPopupReport: show popup [ID] and wait
- **Particle-Engine**: deleteEmitterWait: delete emitter [NAME] from [TARGET] and wait

## Far-fetched

### between [A] and [B] → A…B (16) — **No**
- **pm_operatorsExpansion**: betweenNumbers: [NUM] between [MIN] and [MAX]
- **pm_tilemap**: setTilesetGaps: set tileset of [MAP] gap between tiles [SPACING] border [MARGIN]
- **Boxed Physics**: createJointOfType: create joint [JOINTID] of type [JOINTTYPE] between [BODY1] at [X1] [Y1] and [BODY2] at [X2] [Y2] · distanceOfPoint: distance between x [a1] y [a2] and x [b1] y [b2]
- **3D Math**: distanceV3: V3: distance between [a] and [b] · angleV3: V3: angle between [a] and [b] · distanceV2: V2: distance between [a] and [b] · angleV2: V2: angle between [a] and [b]
- **Beat Sync**: whenBeatBetween: when beat position between [A] and [B]
- **Pen Plus V7**: drawSolidTri: draw triangle between [x1] [y1], [x2] [y2] and [x3] [y3] · drawTexTri: draw textured triangle between [x1] [y1], [x2] [y2] and [x3] [y3] with texture [tex] · drawShaderTri: draw triangle using [shader] between [x1] [y1], [x2] [y2] and [x3] [y3]
- **Time-Calculation**: calculatetimedurationfromdate: [TIME_MENU] between [DATE] and now · calculatetimedurationfromstamp: [TIME_MENU] between [START_TIME] and [END_TIME] · calculatetimedurationfromtime: [TIME_MENU] between [START_TIME] and now · calculatetimedifference: [TIME_MENU] between [START_TIME] and [END_TIME]

### color → a swatch of its colour (58) — **Yes, built (section 484): the word is left out where a swatch stands beside it; it stays where no swatch is shown (a reporter in the input, "tint color", "color changed")**
- **core**: looks_setTintColor: set tint color to [color] · looks_tintColor: tint color
- **scratch3_pen**: setPenColorToColor: set pen color to [COLOR] · drawRect: draw [COLOR] rectangle at x [X] y [Y] width [WIDTH] height [HEIGHT] · drawArrayComplexShape: draw polygon from points [SHAPE] with fill [COLOR] · setPrintFontColor: set print font color to [COLOR] · setPrintFontStrokeColor: set print stroke color to [COLOR]
- **Iris Text**: setTextShadowColor: set shadow color to [COLOR] · setTextBackgroundColor: set text background color to [COLOR] · setBackgroundBorder: set background border color to [COLOR] size to [SIZE] · setBackgroundBorderColor: set background border color to [COLOR] · setTextBorderColor: set text border color to [COLOR] · setCharColor: set character [INDEX] color to [COLOR] · clearCharColor: clear character [INDEX] color override · shadowMarkup: shadow [TEXT] with color [COLOR] ghost [OPACITY] % blur [BLUR] offset x [OFFSET_X] y [OFFSET_Y] · borderMarkup: border [TEXT] with color [COLOR] ghost [OPACITY] % size [SIZE]
- **Lighting**: createSpotLight: create spot light [ID] at x [X] y [Y] direction [DIRECTION] angle [ANGLE]° radius [RADIUS] color [COLOR] softness [SOFTNESS] · createAreaLight: create area light [ID] at x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR] softness [SOFTNESS] · setLightColor: set light [ID] color to [COLOR] · settingSetAmbient: set ambient color to [COLOR] · settingSetColorTemp: set color temperature to [VALUE]
- **Random Utilities**: rndcolor: random [COLOR] color
- **Notifications**: setTypeStyle: set [TYPE] toast background to [BG] and text color to [COLOR]
- **Pen Plus V7**: tintSquare: tint pen square to [color] · tintTriPoint: tint triangle point [point] to [color] · tintTri: tint triangle to [color] · addBlankIMG: add blank [color] image [name] width [width] height [height] to Pen+ library · setpixelcolor: set pixel [x] [y] color to [color] in [costume] · getpixelcolor: pixel [x] [y] color in [costume]
- **Simple 3D**: clearColor: set clear color R [RED] G [GREEN] B [BLUE] A [ALPHA] · setMeshMultiSampleInterpolation: set [NAME] compute color [MODE] · textureFromText: texture from text [TEXT] font [FONT] color [COLOR] · textureFromTextWithBorder: texture from text [TEXT] font [FONT] color [COLOR] border [BORDERSIZE] [BORDERCOLOR] · setFogColor: set fog color R [RED] G [GREEN] B [BLUE]
- **Color Picker**: showPicker: show color picker · setColor: set picker color to [COLOR] · getColor: color [TYPE] value · whenChanged: when color changed
- **ShovelUtils**: brightnessByColor: brightness of [color]
- **Canvas Effects**: setBorder: set canvas border to [WIDTH] pixels [STYLE] with color [COLOR1] and background [COLOR2]
- **Sharktilities**: genShape: make [TYPE] shape with points [POINTS] filled [COLOR] width [WIDTH] height [HEIGHT] x [X] y [Y] curve [LINE]
- **Popup-Phoenix**: setElementOutline: set text outline of [ELEMENT] [ID] to color [COLOR] weight [WEIGHT] · setElementBorder: set border of [ELEMENT] [ID] to [TYPE] [COLOR] weight [WEIGHT] · setElementShadow: set shadow of [ELEMENT] [ID] to x [X] y [Y] color [COLOR] blur [AMT] strength [BLUR]
- **Particle-Engine**: setEmitColor: set [TYPE] color of emitter [NAME] in [TARGET] to [VAL] ± [INT]
- **Files-Expanded**: borderColors: set selector [OPTION] color to [COLOR]
- **Variables-and-Lists**: setColor: set picker color to [COLOR]
- **Color-Master**: convPen: convert hex [COLOR] to pen-friendly · changeHexAtt: set [ATT] of [COLOR] to [NUM] · mergeHex: mix [COLOR] with [COLOR2] by [NUM]% · invertHex: invert [COLOR] · sameColor: [COLOR] matches [COLOR2] with softness [NUM]% · randomHex: random [COLOR] color · RGB2hex: rgb [COLOR] to hex · HSV2hex: hsv [COLOR] to hex · DEC2hex: decimal [COLOR] to hex
- **QR-Codes**: setColors: set QR [TYPE] to [COLOR]
- **GIF-Manager**: setQuality: set color quality of GIF [NAME] to [NUM]

### join → & or ‿ (clashes with & for "and") (1) — **No**
- **core**: operator_expandablejoininputs: join [REMOVE] [ADD]

### letter [N] of [S] → S[N] (1) — **No**
- **core**: operator_letter_of: letter [LETTER] of [STRING]

### go to x y / point / move → arrows (25) — **No**
- **core**: looks_gotofrontback: go to [FRONT_BACK] layer · looks_layersSetLayer: go to layer [NUM] · motion_goto: go to [TO] · motion_gotoxy: go to x [X] y [Y] · motion_ifonspritebounce: bounce off [SPRITE] · motion_ifonedgebounce: bounce off camera edge · motion_ifonxybounce: bounce off x [X] y [Y] · motion_move_sprite_to_scene_side: move to camera [ALIGNMENT] · motion_movesteps: move [STEPS] steps · motion_pointindirection: point in direction [DIRECTION] · motion_pointtowards: point towards [TOWARDS] · motion_pointtowardsxy: point towards x [X] y [Y] · sensing_hitboxmoveout: move out of [SPRITE]
- **pm_motionExpansion**: steptowards: move [STEPS] steps towards x [X] y [Y] · tweentowards: move [PERCENT]% of the way to x [X] y [Y] · gotoHome: go to home
- **pm_camera**: moveSteps: move camera [STEPS] steps · pointTowards: point camera in direction [DIRECTION] · pointTowardsPoint: point camera towards x [X] y [Y]
- **pm_tilemap**: moveOut: move out of tilemap [MAP] · bounceOff: bounce off tilemap [MAP]
- **pm_inputMap**: moveMouse: move mouse to x [X] y [Y]
- **Boxed Physics**: moveto: move object [NAME] to x [X] y [Y]
- **Camera Sensing**: goToPart: go to [PART] · pointInFaceTiltDirection: point in direction of face tilt
- **Simple 3D**: matMove: move x [X] y [Y] z [Z]
- **Window Controls**: moveTo: move window to x [X] y [Y] · moveToPresets: move window to [PRESETS]
- **Zip**: goToDir: go to directory [DIR]

### broadcast / when I receive → ⇒ / ⇐ (15) — **No**
- **core**: event_broadcast: broadcast [BROADCAST_INPUT] · event_broadcastandwait: broadcast [BROADCAST_INPUT] and wait · event_whenbroadcastreceived: when I receive [BROADCAST_OPTION]
- **pm_eventsExpansion**: sendWithData: broadcast [BROADCAST] with data [DATA] · receivedData: when I receive [BROADCAST] with data · broadcastToSprite: broadcast [BROADCAST] to [SPRITE] · broadcastFunction: broadcast [BROADCAST] and wait · broadcastThreadCount: broadcast [BROADCAST] and get number of blocks started · broadcastFunctionArgs: broadcast [BROADCAST] with data [ARGS] and wait · broadcastToTargetAndWait: broadcast [BROADCAST] to [SPRITE] and wait · broadcastDataToTarget: broadcast [BROADCAST] to [SPRITE] with data [DATA] · broadcastDataToTargetAndWait: broadcast [BROADCAST] to [SPRITE] with data [DATA] and wait · whenAnyMsgReceived: when I receive any message · whenMsgReceived: when I receive [MSG]
- **Sharktilities**: broadcastRun: broadcast [MSG] and repeat while waiting

### x [X] y [Y] → (X, Y) (45) — **No**
- **core**: looks_changeStretch: change stretch by x [X] y [Y] · looks_setStretch: set stretch to x [X] y [Y] · motion_changebyxy: change by x [DX] y [DY] · motion_gotoxy: go to x [X] y [Y] · motion_pointtowardsxy: point towards x [X] y [Y] · sensing_touchingrect: touching rectangle x1 [X1] y1 [Y1] x2 [X2] y2 [Y2] · sensing_touchingxy: touching x [X] y [Y]
- **scratch3_pen**: drawRect: draw [COLOR] rectangle at x [X] y [Y] width [WIDTH] height [HEIGHT] · drawUriImage: draw image [URI] at x [X] y [Y] · drawUriImageWHR: draw image [URI] at x [X] y [Y] width [WIDTH] height [HEIGHT] pointed at [ROTATE] · drawUriImageWHCX1Y1X2Y2R: draw image [URI] at x [X] y [Y] width [WIDTH] height [HEIGHT] cropping from x [CROPX] y [CROPY] width [CROPW] height [CROPH] pointed at [ROTATE] · printText: print [TEXT] on x [X] y [Y]
- **pm_motionExpansion**: steptowards: move [STEPS] steps towards x [X] y [Y] · tweentowards: move [PERCENT]% of the way to x [X] y [Y]
- **pm_operatorsExpansion**: atan2: atan2 of x [X] y [Y]
- **jg_tween**: tweenXY: tween to x [X] y [Y] over [SEC] seconds using [MODE] ease [DIRECTION]
- **pm_camera**: gotoXY: set camera x [X] y [Y] · pointTowardsPoint: point camera towards x [X] y [Y]
- **pm_inputMap**: clickMouse: click [BUTTON] mouse button at x [X] y [Y] for [SECONDS] seconds and [AND_WAIT] · moveMouse: move mouse to x [X] y [Y]
- **Iris Text**: setCharPos: set character [INDEX] position to x [X] y [Y] · changeCharPos: change character [INDEX] position by x [X] y [Y]
- **Boxed Physics**: placeBody: create object [NAME] at x [X] y [Y] direction [DIR] · applyForceToBody: apply [FORCETYPE] to object [NAME] at x [X] y [Y] with power [POWER] in direction [DIR] · changevel: set velocity of object [NAME] to x [X] y [Y] direction [DIR] · moveto: move object [NAME] to x [X] y [Y] · getBodyIDAt: object of type [type] at x [X] y [Y]
- **Lighting**: createSpotLight: create spot light [ID] at x [X] y [Y] direction [DIRECTION] angle [ANGLE]° radius [RADIUS] color [COLOR] softness [SOFTNESS] · createAreaLight: create area light [ID] at x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR] softness [SOFTNESS] · setLightXY: set light [ID] x [X] y [Y]
- **3D Math**: newV3: vector 3 x [x] y [y] z [z] · newV2: vector 2 x [x] y [y]
- **Clipping & Blending**: setClipbox: set clipping box x1 [X1] y1 [Y1] x2 [X2] y2 [Y2]
- **Simple 3D**: matMove: move x [X] y [Y] z [Z] · matScale: scale x [X] y [Y] z [Z] · matTransformFromTo: transform x [X] y [Y] z [Z] from [FROM] to [TO] · matTransformFromToDir: transform direction x [X] y [Y] z [Z] from [FROM] to [TO] · setRenderTargetBox: set [BOXTYPE] to x1 [X1] y1 [Y1] x2 [X2] y2 [Y2] · setFogPosition: set fog [SPACE] origin at x [X] y [Y] z [Z] · setCanvasSize: set canvas [SIZE] to x [X] y [Y]
- **Window Controls**: moveTo: move window to x [X] y [Y]
- **Color Picker**: setPos: set picker position to x [X] y [Y]
- **Hyper-Sense**: setAskDisplay: set ask monitor x [x] y [y] width [width]
- **Popup-Phoenix**: setPopupPos: set position of [ID] to x [X] y [Y] · setElementShadow: set shadow of [ELEMENT] [ID] to x [X] y [Y] color [COLOR] blur [AMT] strength [BLUR]

### stop / start / play / run words → ■ ▶ (53)
- **core**: control_all_at_once: run without screen refresh ⟦⟧ · control_backToGreenFlag: run <blue-flag> · control_exitCase: stop checking <arrow-down> · control_stop: stop [STOP_OPTION] · control_stop_sprite: stop [STOP_OPTION] · sound_play: start sound [SOUND_MENU] · sound_play_at_seconds: start sound [SOUND_MENU] at [VALUE] seconds · sound_play_at_seconds_until_done: play sound [SOUND_MENU] starting at [VALUE] seconds and wait · sound_playallsounds: play all sounds · sound_playuntildone: play sound [SOUND_MENU] and wait · sound_stop: stop sound [SOUND_MENU] · sound_stopallsounds: stop all sounds
- **jg_tween**: tweenVariableCancel: stop tween for variable [VAR] · tweenPropertyCancel: stop tween for [PROPERTY]
- **jg_tailgating**: startTrackingSprite: start tracking [SPRITE] as [NAME] · stopTrackingSprite: stop tracking [NAME]
- **pm_tilemap**: stopAnimation: stop animating tile [TILE] of [MAP]
- **pm_animation**: play: play animation [NAME] · playAndWait: play animation [NAME] and wait · stop: stop animation
- **Iris Text**: stopCharAnimations: stop animations for character [INDEX]
- **Beat Sync**: startBeat: start syncing to beat · stopBeat: stop syncing to beat
- **Extra Timers**: unpause: start [TIMER] · stop: stop [TIMER]
- **Text To Speech**: stopSpeaking: stop speaking
- **MIDI Controller**: startListening: start MIDI listener · stopListening: stop MIDI listener
- **Sound Waves**: playNoteV2: play [WAVE] note [NOTE] for [DURATION] seconds as ID [ID] · playNoteContinuouslyV2: play [WAVE] note [NOTE] continuously as ID [ID] · stopID: stop note ID [ID] · stopNote: stop all notes
- **Video**: startVideo: start video [NAME] at [DURATION] seconds · startVideoAndWait: start video [NAME] at [DURATION] seconds and wait
- **Simple 3D**: matStartWithPerspective: start with perspective FOV [FOV] near [NEAR] far [FAR] · matStartWithOrthographic: start with orthographic near [NEAR] far [FAR] · matStartWithIdentity: start with no transformation · matStartWithSavedIn: start with saved in [SRCLIST] at [POS]
- **Clones Plus**: stopScriptsInSprite: stop scripts in [INPUT] · stopScriptsInClone: stop scripts in clones with [INPUTA] set to [INPUTB] · stopScriptsInMainSprite: stop scripts in main sprite
- **Sound Expanded**: startLooping: start looping [SOUND] · startLoopingBeginEnd: start looping [SOUND] loop region [START] to [END] seconds · playSoundToAndWait: play sound [SOUND] from [START] to [END] seconds and wait · playSoundTo: start sound [SOUND] from [START] to [END] seconds · stopAllSpriteSounds: stop all sounds in [TARGET]
- **Hyper-Sense**: stopAsking: stop asking question
- **Temporary-Variables**: scopeVar: run thread vars in scope
- **Geolocation**: startWatching: start watching position · stopWatching: stop watching position
- **Extra-Controls**: callFunc: run function [NAME] with data [ARG] · reportFunc: run function [NAME] with data [ARG]
- **My-Blocks-Plus**: stopCallerScript: stop caller script

### create … / clone … → + (26) — **No**
- **core**: control_create_clone_of: create clone of [CLONE_OPTION]
- **Boxed Physics**: placeBody: create object [NAME] at x [X] y [Y] direction [DIR] · createJointOfType: create joint [JOINTID] of type [JOINTTYPE] between [BODY1] at [X1] [Y1] and [BODY2] at [X2] [Y2] · CreateMouseJoint: create pin [JOINTID] with force [FORCE] for [BODY1] at [X1] [Y1]
- **Lighting**: createPointLight: create point light [ID] at x [X] y [Y] radius [RADIUS] color [COLOR] · createSpotLight: create spot light [ID] at x [X] y [Y] direction [DIRECTION] angle [ANGLE]° radius [RADIUS] color [COLOR] softness [SOFTNESS] · createAreaLight: create area light [ID] at x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR] softness [SOFTNESS]
- **WebRTC**: newPeer: create peer [name]
- **Pen Plus V7**: createRenderTextureOfSize: create render texture [name] of size [width] [height]
- **Simple 3D**: createMesh: create mesh [NAME]
- **Clones Plus**: createCloneOfMyselfWithVar: create clone of myself with [INPUTA] set to [INPUTB] · createCloneWithVar: create clone of original with [INPUTA] set to [INPUTB] · cloneExists: clone with [INPUTA] set to [INPUTB] exists · cloneCount: clone count · spriteCloneCount: clone count of [INPUT]
- **Zip**: createEmptyAs: create empty archive [NAME] · createDir: create directory [DIR]
- **Popup-Phoenix**: createPopup: create popup [ID] · createPopLabel: create label [ID] with text [TEXT] · createPopInput: create [TYPE] input [ID] · createBtnRow: create button row [ID] · createPopBtn: create button [ID] with text [TEXT]
- **Particle-Engine**: createEngine: create engine for [TARGET]
- **Variables-and-Lists**: makeVariable: create variable [VARIABLE] [TYPE]
- **Turbo-Skins**: createSkin: create [TYPE] skin [IMG] named [NAME]
- **Pen-Papers**: createPaper: create paper [NAME]

### contains → ∋, in → ∈ (72) — **No**
- **core**: control_for_each: for each [VARIABLE] in [VALUE] ⟦⟧ <repeat> · data_amountinlist: number of [VALUE] in [LIST] · data_itemexistslist: item [INDEX] exists in [LIST] · data_itemnumoflist: item # of [ITEM] in [LIST] · data_listcontainsitem: [LIST] contains [ITEM] · data_listforeachitem: for each value [VARIABLE] in [LIST] ⟦⟧ <repeat> · data_listforeachnum: for each index [VARIABLE] in [LIST] ⟦⟧ <repeat> · operator_contains: [STRING1] contains [STRING2] · operator_getLettersFromIndexToIndexInTextFixed: letters from [INDEX1] to [INDEX2] in [TEXT] · operator_indexOfTextInText: index of [TEXT1] in [TEXT2] · operator_lastIndexOfTextInText: last index of [TEXT1] in [TEXT2]
- **pm_operatorsExpansion**: textAfter: text after [TEXT] in [BASE] · textBefore: text before [TEXT] in [BASE] · exactly_cont_block: [A] exactly contains [B]
- **pm_eventsExpansion**: forceRunEvent: force run [NAME] in [TARGET] [TYPE]
- **jg_tween**: tweenC: [MODE] ease [DIRECTION] [CHANGE] [START] to [END] in [SEC] seconds
- **pm_tilemap**: usedArea: [EDGE] of tiles used in [MAP]
- **pm_pathfinding**: findPath: find path from x [X1] y [Y1] to x [X2] y [Y2] in [DIRECTIONS] directions
- **Extra Timers**: elapsed: time elapsed for [TIMER] in [UNITS]
- **Number Utilities**: formatCurrency: format [NUMBER] as currency in [CURRENCY]
- **Pen Plus V7**: setpixelcolor: set pixel [x] [y] color to [color] in [costume] · getpixelcolor: pixel [x] [y] color in [costume] · setTextureInShader: set texture [uniformName] in [shader] to [texture] · setNumberInShader: set number [uniformName] in [shader] to [number] · setVec2InShader: set vector 2 [uniformName] in [shader] to [numberX] [numberY] · setVec3InShader: set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setVec4InShader: set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · setMatrixInShader: set matrix [uniformName] in [shader] to [list] · setMatrixInShaderArray: set matrix [uniformName] in [shader] to [array] · setCubeInShader: set cubemap [uniformName] in [shader] to [cubemap] · getNumberInShader: number [uniformName] in [shader] · getVec2InShader: [component] of vector 2 [uniformName] in [shader] · getVec3InShader: [component] of vector 3 [uniformName] in [shader] · getVec4InShader: [component] of vector 4 [uniformName] in [shader] · getMatrixInShader: matrix [uniformName] in [shader] as array · getTextureInShader: texture of [uniformName] in [shader] · getCubemapInShader: cubemap of [uniformName] in [shader] · setArrayNumberInShader: set item [item] in number array [uniformName] in [shader] to [number] · setArrayVec2InShader: set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY] · setArrayVec3InShader: set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setArrayVec4InShader: set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · getArrayNumberInShader: item [item] of number array [uniformName] in [shader] · getArrayVec2InShader: [component] of item [item] of vector 2 array [uniformName] in [shader] · getArrayVec3InShader: [component] of item [item] of vector 3 array [uniformName] in [shader] · getArrayVec4InShader: [component] of item [item] of vector 4 array [uniformName] in [shader] · setNumberAttributeInShader: set number attribute [attributeName] of point [pointID] in [shader] to [number] · setVec2AttributeInShader: set vector 2 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] · setVec3AttributeInShader: set vector 3 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] · setVec4AttributeInShader: set vector 4 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] [numberW] · editTriDef: set [attribute] of point [id] to [value] in [def]
- **Simple 3D**: matStartWithSavedIn: start with saved in [SRCLIST] at [POS]
- **Clones Plus**: stopScriptsInSprite: stop scripts in [INPUT] · deleteClonesInSprite: delete clones in [INPUT]
- **Looks Plus**: targetCostumeNumber: number of costumes in [TARGET]
- **Encoding**: encode: encode [string] in [code]
- **Sound Expanded**: stopAllSpriteSounds: stop all sounds in [TARGET]
- **Zip**: copyFileToArchive: copy [FROM] in [FROMARCHIVE] to [TO] in [TOARCHIVE]
- **Hyper-Sense**: getAllString: [TEXT] in [STRING]
- **Popup-Phoenix**: lastButtonPress: last button pressed in [ID]
- **Particle-Engine**: setEngineOpt: set [OPT] in [TARGET] engine [TYPE] · emitterExist: emitter [NAME] in [TARGET] exists · setEmitPos: set position of emitter [NAME] in [TARGET] to x [x] y [y] · emitterPos: [TYPE] of emitter [NAME] in [TARGET] · setEmitTexture: set texture of emitter [NAME] in [TARGET] to [IMG] · setEmitMotion: set [TYPE] of emitter [NAME] in [TARGET] to [VAL] ± [INT] · setEmitColor: set [TYPE] color of emitter [NAME] in [TARGET] to [VAL] ± [INT] · getBehaviour: [BEHAVE] [TYPE] of emitter [NAME] in [TARGET] · exportEmit: export emitter [NAME] in [TARGET]
- **Geolocation**: calculateDistance: distance from lat [LAT1] long [LONG1] to lat [LAT2] long [LONG2] in [UNIT]
- **Time-Calculation**: daysinmonth: number of days in [MONTH] [YEAR] · countdownReport: countdown to [TIME] in [MENU]
- **Turbo-Skins**: setCostumeSkin: set skin of [TARGET] to [NAME] in [SCRAP]

### show / hide words before a menu → eye pictures (only where Block wording has none yet) (14)
- **pm_tilemap**: show: show tilemap [MAP] · hide: hide tilemap [MAP]
- **Iris Text**: clearText: show sprite (hide text)
- **Notifications**: showToastNew: show [TYPE] toast with title [TITLE] message [MESSAGE] at [POSITION] · showImageToast: show [TYPE] toast with image [IMAGE] title [TITLE] message [MESSAGE] at [POSITION]
- **Mouse Cursor**: hideCur: hide cursor
- **Video**: showVideo: show video [NAME] on [TARGET]
- **Pen Plus V7**: setCullMode: hide triangles that turn [direction]
- **Mobile Keyboard**: showKeyboardBlock: show [TYPE] keyboard · showKeyboardAndWaitBlock: show [TYPE] keyboard and wait
- **Color Picker**: showPicker: show color picker
- **Popup-Phoenix**: showPopup: show popup [ID] and [TYPE] · showPopupReport: show popup [ID] and wait · setPopupTarget: show next popup [ID] on [TYPE]
