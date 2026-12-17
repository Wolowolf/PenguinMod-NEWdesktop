# Short forms for compacted blocks (section 466)

Every block of the editor was looked at: 200 built-in blocks shown in the palette and 1638 blocks of the extensions in the library (VM built-ins and the PenguinMod, TurboWarp and SharkPool galleries, read from their source files on 2026-12-17). A block can be under several rules. Texts are the source form (before the Block wording setting); [NAME] is an input or menu, ⟦⟧ a C mouth. Done in section 466: "then" before a mouth, units glued to their value (s, ms, °), "repeat N" → "N×", Block wording symbols in every mode.

Blocks under no rule (849): nothing found that a shorter form would say as clearly.

## Logical (clear on their own)

### "then" before a C mouth: left out (done for every block) (3)
- **vm:pm_controlsExpansion**: ifElseIf: if [CONDITION1] then · ifElseIfElse: if [CONDITION1] then
- **sp:Extra-Controls**: doThenWhile: if [CON] then

### "do" before a C mouth: left out (1)
- **core**: control_run_as_sprite: as [RUN_AS_OPTION] do ⟦⟧

### seconds / secs / sec after an input → s (s already: unit glued, done) (33)
- **core**: control_wait: wait [DURATION] seconds · control_waitsecondsoruntil: wait [DURATION] seconds or until [CONDITION] · sound_play_at_seconds: start sound [SOUND_MENU] at [VALUE] seconds · sound_play_at_seconds_until_done: play sound [SOUND_MENU] starting at [VALUE] seconds and wait · sound_set_stop_fadeout_to: set fade out to [VALUE] seconds on [SOUND_MENU]
- **vm:jg_tween**: tweenVariable: tween variable [VAR] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenXY: tween to x: [X] y: [Y] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenProperty: tween [PROPERTY] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenC: [MODE] ease [DIRECTION] [CHANGE] [START] to [END] in [SEC] seconds
- **vm:pm_tilemap**: animateTile: animate tile [TILE] of [MAP] through [FRAMES] frames every [SECONDS] seconds
- **vm:pm_inputMap**: pressKey: press key [KEY] for [SECONDS] seconds and [AND_WAIT] · clickMouse: click [BUTTON] mouse button at x: [X] y: [Y] for [SECONDS] seconds and [AND_WAIT]
- **pm:Iris Text**: setAllTypingSpeeds: set typing speed for all categories to [SECONDS] seconds · setCustomTypingSpeed: set typing speed for custom characters [CHARS] to [SECONDS] seconds · animateCharNew: animate character [INDEX] [PROPERTY] to [VALUE] over [SECS] secs easing [EASING] [DIRECTION] and [WAIT] · waitMarkup: wait [SECONDS] seconds
- **pm:(built-in library entry, file in PM gallery)**: playNoteV2: play [WAVE] note [NOTE] for [DURATION] seconds with ID [ID]
- **tw:Video**: startVideo: start video [NAME] at [DURATION] seconds · startVideoAndWait: start video [NAME] at [DURATION] seconds and wait until done
- **tw:Sound Expanded**: startLoopingBegin: start looping [SOUND] loop start [START] seconds · startLoopingBeginEnd: start looping [SOUND] loop region [START] to [END] seconds · playSoundAtAndWait: play sound [SOUND] from [START] seconds until done · playSoundAt: start sound [SOUND] from [START] seconds · playSoundToAndWait: play sound [SOUND] from [START] to [END] seconds until done · playSoundTo: start sound [SOUND] from [START] to [END] seconds
- **sp:Recording**: recordForX: record for [TIME] seconds
- **sp:Gamepad-Expanded**: rumble: rumble strong [s] and weak [w] for [t] sec. on pad [i]
- **sp:Geolocation**: setTimeoutTo: set timeout to [SECONDS] seconds
- **sp:Time-Calculation**: converttotime: convert [VALUE] seconds to [ROUND] time
- **sp:Extra-Controls**: waitSecsOrCon: wait [NUM] seconds or until [CON] · repeatSecs: repeat for [NUM] secs · repeatSecUntil: repeat for [NUM] secs or until [CON]
- **sp:MIDI-Tools**: jumpToTime: jump to time [TIME] seconds

### milliseconds / millis after an input → ms (0)

### degrees / deg after an input → ° (done) (9)
- **core**: motion_turnleft: turn <rotate-left> [DEGREES] degrees · motion_turnright: turn <rotate-right> [DEGREES] degrees
- **vm:pm_camera**: turnRight: turn camera [DIRECTION] [DEGREES] degrees · turnLeft: turn camera [DIRECTION] [DEGREES] degrees
- **pm:Iris Text**: setCharRotation: set character [INDEX] rotation to [DEG] degrees · changeCharRotation: change character [INDEX] rotation by [DEG] degrees
- **pm:3D Math**: rotateAroundPointV2: V2: rotate [a] around [b] by [yaw] degrees · rotateAroundCenterV2: V2: rotate [a] around the center by [yaw] degrees
- **tw:Simple 3D**: matRotate: rotate around [AXIS] by [ANGLE] degrees

### pixels after an input → px (1)
- **tw:Canvas Effects**: setBorder: set canvas border to [WIDTH] pixels [STYLE] with color [COLOR1] and background [COLOR2]

### percent after an input → % (0)

### repeat [N] (times) loop → N× (1)
- **core**: control_repeat: repeat [TIMES] ⟦⟧ <repeat>

### forever loop → ∞ (1)
- **core**: control_forever: forever ⟦⟧ <repeat>

### arithmetic words → + − × ÷ ^ √ ² π ∞ (3)
- **pm:3D Math**: magnitudeSqV3: V3: squared magnitude of [a] · magnitudeSqV2: V2: squared magnitude of [a]
- **tw:Graphics 2D**: pi: pi

### comparison words → = ≠ < > ≤ ≥ (1)
- **vm:pm_operatorsExpansion**: exactlyEqual: [ONE] exactly equals [TWO]?

### "?" at the end of a Boolean: left out (the ⟨ ⟩ brackets ask the question) (130)
- **core**: control_is_clone: is clone? · data_itemexistslist: item [INDEX] exists in [LIST] ? · data_listcontainsitem: [LIST] contains [ITEM] ? · data_listisempty: is [LIST] empty? · looks_getOtherSpriteVisible: is [VISIBLE_OPTION] shown? · looks_getSpriteVisible: shown? · operator_contains: [STRING1] contains [STRING2] ? · operator_textStartsOrEndsWith: [TEXT1] [OPTION] with [TEXT2] ? · sensing_fingerdown: finger [FINGER_OPTION] down? · sensing_fingertapped: finger [FINGER_OPTION] tapped? · sensing_getdragmode: draggable? · sensing_keypressed: key [KEY_OPTION] pressed? · sensing_loud: loud? · sensing_mobile: running on a phone? · sensing_mouseclicked: mouse clicked? · sensing_mousedown: mouse down? · sensing_mousescrolling: is mouse scrolling [SCROLL_OPTION] ? · sensing_objecttouchingclonesprite: [FULLTOUCHINGOBJECTMENU] touching clone of [SPRITETOUCHINGOBJECTMENU] ? · sensing_objecttouchingobject: [FULLTOUCHINGOBJECTMENU] touching [SPRITETOUCHINGOBJECTMENU] ? · sensing_thing_is_number: [TEXT1] is number? · sensing_thing_is_text: [TEXT1] is text? · sensing_touchingobject: touching [TOUCHINGOBJECTMENU] ? · sensing_touchingrect: touching rectangle x1: [X1] y1: [Y1] x2: [X2] y2: [Y2] ? · sensing_touchingxy: touching x: [X] y: [Y] ? · sound_isSoundPlaying: is [SOUND_MENU] playing?
- **vm:pm_operatorsExpansion**: isNumberMultipleOf: is [NUM] multiple of [MULTIPLE]? · isInteger: is [NUM] an integer? · isPrime: is [NUM] a prime number? · isEven: is [NUM] even? · betweenNumbers: is [NUM] between [MIN] and [MAX]? · is_safe_number_block: is safe number [A]? · is_float_block: is float [A]? · exactlyEqual: [ONE] exactly equals [TWO]? · exactly_cont_block: [A] exactly contains [B]? · isCase: is [STRING] [TEXTCASE]?
- **vm:pm_sensingExpansion**: packaged: project packaged? · getButtonIsDown: [MOUSE_BUTTON] mouse button down? · changed: [ONE] changed?
- **vm:pm_eventsExpansion**: isBroadcastReceived: is message [BROADCAST] received? · spriteClicked: sprite clicked?
- **vm:pm_camera**: isFixed: [TARGET] fixed to the screen?
- **vm:pm_tilemap**: touchingMap: touching tilemap [MAP]? · touchingTile: touching tile [TILE] of [MAP]? · isSolid: tile at column [COLUMN] row [ROW] of [MAP] solid? · exists: tilemap [MAP] exists?
- **vm:pm_rays**: rayHit: ray hit something?
- **vm:pm_inputMap**: actionPressed: action [ACTION] pressed? · actionJustPressed: action [ACTION] just pressed? · actionJustReleased: action [ACTION] just released?
- **vm:pm_pathfinding**: isBlocked: cell x [X] y [Y] blocked? · pathFound: path found?
- **pm:Lighting**: isSpriteExcluded: is [SPRITE] excluded from lighting? · spriteTouchingLightSensitivity: [SPRITE] touching light [LIGHT] sensitivity [SENSITIVITY]%? · lightExists: light [ID] exists?
- **pm:3D Math**: project2DBehindCam: is [a] behind camera?
- **pm:Extra Timers**: is_paused: is [TIMER] paused?
- **pm:Number Utilities**: isInteger: is [NUMBER] an integer? · isFinite: is [NUMBER] finite?
- **pm:Device Motion**: deviceDirectionAbs: is device direction absolute? · deviceMotionIsShakenContinuous: device shaking? · deviceMotionIsShakenSingle: device shaking?
- **tw:Runtime Options**: getEnabled: [thing] enabled?
- **tw:Bitwise**: isNumberBits: is [CENTRAL] binary?
- **tw:Video**: getState: video [NAME] is [STATE]?
- **tw:Pen Plus V7**: isPenDown: pen is down? · doesRenderTextureExist: does render texture named [name] exist?
- **tw:Simple 3D**: getHqPen: high quality pen enabled?
- **tw:Sensing Plus**: supportsTouches: supports touches? · isFingerDown: is finger [ID] down? · touchingFinger: touching a finger? · touchingSpecificFinger: touching finger [ID]? · touchingOriginal: touching the original [Sprite]? · touchingClone: touching a clone of [Sprite]? · isHidden: hidden? · isPackaged: is packaged? · isrecording: recording?
- **tw:Clones Plus**: touchingCloneWithVar: touching clone with [INPUTA] set to [INPUTB]? · touchingMainSprite: touching main sprite? · cloneExists: clone with [INPUTA] set to [INPUTB] exists? · isClone: is clone?
- **tw:Looks Plus**: spriteVisible: [TARGET] visible?
- **tw:Window Controls**: isTouchingEdge: is window touching screen edge? · isFocused: is window focused?
- **tw:Device Info**: getPreferredReducedMotion: user prefers reduced motion? · getPreferredContrast: user prefers more contrast?
- **tw:Sound Expanded**: isLooping: [SOUND] is looping? · isSoundPlaying: sound [SOUND] is playing?
- **tw:CloudLink V4**: getComState: connected? · getRoomState: connected? · getComLostConnectionState: linked to rooms? · getComFailedConnectionState: lost connection? · getUsernameState: failed to connnect? · returnIsNewData: username synced? · returnIsNewVarData: got new [TYPE] data for variable [VAR]? · returnIsNewListener: got new packet with listener [ID]? · checkForID: ID [ID] connected?
- **tw:Font Manager**: fontAdded: font [NAME] added?
- **tw:Zip**: isOpen: archive is open? · isError: error opening archive? · exists: [OBJECT] exists?
- **tw:WebSocket**: isConnected: is connected? · hasErrored: connection errored? · isClosed: is connection closed?
- **tw:Steamworks**: getAchievement: achievement [ACHIEVEMENT] unlocked?
- **sp:Hyper-Sense**: isScrolled: is scrolling [TYPE] ? · isKey: key [KEY] [TYPE] ? · spriteTouchingSprite: is [SPRITE1] touching [SPRITE2]? · spriteTouchingSpriteType: is [SPRITE1] touching [TYPE] of [SPRITE2]? · spriteDraggable: is [SPRITE] [DRAG] ? · boolean: is [STRING] real?
- **sp:Popup-Phoenix**: isDropOpen: is dropdown [DROP_ID] in popup [POP_ID] open? · popupWaiting: is popup [ID] waiting?
- **sp:Particle-Engine**: engineAction: is [TARGET] engine [TYPE]? · emitterExist: emitter [NAME] in [TARGET] exists?
- **sp:Recording**: isRecordingMic: is recording?
- **sp:Files-Expanded**: modalOpen: is modal open?
- **sp:Temporary-Variables**: varExists: [TYPE] var [NAME] exists?
- **sp:Variables-and-Lists**: exists: does [VARIABLE] exist? · isShowing: is [VARIABLE] showing? · isButtonPressed: is [VARIABLE] button [TYPE]?
- **sp:Gamepad-Expanded**: gamepadConnected: gamepad [pad] connected? · buttonDown: button [b] on pad [i] pressed?
- **sp:Geolocation**: isAvailiable: user allows geolocation? · isHighAccuracy: is high accuracy?
- **sp:Time-Calculation**: countdownBoolean: countdown to [TIME] reached?
- **sp:Extra-Controls**: ifElseVal: is branch with ID [ID] true?
- **sp:Pen-Papers**: paperExists: paper [NAME] exists? · paperVisibe: is paper [NAME] showing? · touchingPaper: is [TARGET] touching paper [NAME] ? · touchingPaperPoint: is paper [NAME] touching x [X] y [Y] ?

### "get" at the start of a reporter: left out (the ( ) brackets say it gives a value) (54)
- **core**: data_listarray: get list [LIST] as an array
- **vm:jg_tailgating**: getSpriteFollowPos: get position [INDEX] behind [NAME]
- **pm:Boxed Physics**: getTouching: Get all objects touching [NAME] · getBodyIDAt: Get object of type [type] at x: [X] y: [Y] · getBodyAttr: Get [BODYATTRREAD] from object [NAME] · getJointAttr: Get [JOINTATTRREAD] of joint: [JOINTID] · rotationFromPoint: Get rotation from x [x1] y [y1] to x [x2] y [y2]
- **pm:Lighting**: settingGet: get setting [SETTING]
- **pm:3D Math**: getAxisOfV3: get the [axis] axis of [vector] · project2DFromCam: get projected [a] to 2D from camera · project2DFromPos: get projected [a] to 2D from [b] yaw:[yaw] pitch:[pitch] roll:[roll] · cam3DgetPosition: get camera position · cam3DgetRotation: get camera rotation
- **pm:Translation Keys**: get_translation_json: get current translation data as json · get_all_translation_json: get all translation data as json · get_translation: get translation [translation_key] · get_translation_with_data: get translation [translation_key] with data [data]
- **tw:Local Storage**: get: get [KEY] from storage
- **tw:Pen Plus V7**: getStampAttribute: get pen square's [target] · getTrianglePointAttribute: get triangle point [point]'s [attribute] · getCostumeDataURI: get data uri for costume [costume] · getDimensionOf: get the [dimension] of [costume] in pen+ costume library · getpixelcolor: get pixel [x] [y]'s color in [costume] · getPenPlusCostumeURI: get data uri of [costume] in the pen+ costume library · getNumberInShader: get value of number [uniformName] in [shader] · getVec2InShader: get value of [component] in vector 2 [uniformName] in [shader] · getVec3InShader: get value of [component] in vector 3 [uniformName] in [shader] · getVec4InShader: get value of [component] in vector 4 [uniformName] in [shader] · getMatrixInShader: get value of matrix [uniformName] in [shader] as an array · getTextureInShader: get the texture of [uniformName] in [shader] · getCubemapInShader: get the cubemap of [uniformName] in [shader] · getArrayNumberInShader: get item [item]'s value in number array [uniformName] in [shader] · getArrayVec2InShader: get item [item]'s [component] value in vector 2 array [uniformName] in [shader] · getArrayVec3InShader: get item [item]'s [component] value in vector 3 array [uniformName] in [shader] · getArrayVec4InShader: get item [item]'s [component] value in vector 4 array [uniformName] in [shader]
- **tw:Sensing Plus**: listInSprite: get index [index] of [List]
- **tw:Network**: get_block: get [USER_URL] respond [RESPONSES_TYPES] split by [SPLIT]
- **tw:Canvas Effects**: geteffect: get canvas [EFFECT]
- **sp:Hyper-Sense**: getAllString: get [TEXT] in [STRING]
- **sp:Temporary-Variables**: getVar: get [TYPE] var [NAME]
- **sp:Gamepad-Expanded**: gamepadDetail: get [d] of pad [i] · getdeadzone: get axis deadzone · getdeadzoneButton: get axis deadzone
- **sp:Geolocation**: getLocation: get [TYPE] · getIPInfo: get [TYPE] from IP [IP] · getCountryName: get country name from code [CODE] · getTimeout: get timeout
- **sp:Layer-Control**: getAllID: get all layer IDs · getID: get ID layer of [TARGET] · getOwner: get owner of layer ID [ID]
- **sp:Extra-Controls**: getInClone: get [THING] from clone [ID] of [SPRITE] with [VAR] set to [VAL]
- **sp:GIF-Manager**: getAllFrames: get all frames from GIF url [GIF] · getFrame: get frame #[NUM] from GIF url [GIF]
- **sp:My-Blocks-Plus**: getParam: get [PARAM]

## Need a decision

### set [X] to [V] → X = V (could read as the = comparison) (234)
- **core**: data_arraylist: set [LIST] to array [VALUE] · looks_setStretch: set stretch to x: [X] y: [Y] · looks_setTintColor: set tint color to [color] · looks_seteffectto: set [EFFECT] effect to [VALUE] · looks_setsizeto: set size to [SIZE] % · motion_setx: set x to [X] · motion_sety: set y to [Y] · procedures_set: set [PARAM] to [VALUE] · sensing_set_of: set [PROPERTY] of [OBJECT] to [VALUE] · sound_set_stop_fadeout_to: set fade out to [VALUE] seconds on [SOUND_MENU] · sound_seteffectto: set [EFFECT] effect to [VALUE] · sound_setvolumeto: set volume to [VOLUME] %
- **vm:scratch3_pen**: setPenColorToColor: set pen color to [COLOR] · setPenColorParamTo: set pen [COLOR_PARAM] to [VALUE] · setPenSizeTo: set pen size to [SIZE] · setPrintFont: set print font to [FONT] · setPrintFontSize: set print font size to [SIZE] · setPrintFontColor: set print font color to [COLOR] · setPrintFontStrokeColor: set print stroke color to [COLOR] · setPrintFontStrokeWidth: set print stroke width to [WIDTH] · setPrintFontWeight: set print font weight to [WEIGHT]
- **vm:pm_operatorsExpansion**: setReplacer: set replacer [REPLACER] to [TEXT]
- **vm:jg_tailgating**: savePositionsBehindSprite: set max saved positions behind [NAME] to [MAX]
- **vm:pm_camera**: setXpos: set camera x to [X] · setYpos: set camera y to [Y] · setSize: set camera zoom to [ZOOM] %
- **vm:pm_tilemap**: setTileset: set tileset of [MAP] to [COSTUME] tiles [WIDTH] by [HEIGHT] · setTile: set tile at column [COLUMN] row [ROW] of [MAP] to [TILE] · setTurn: set turn of tile at column [COLUMN] row [ROW] of [MAP] to [TURN] · setPosition: set position of [MAP] to x [X] y [Y] · setSize: set size of [MAP] to [SIZE] % · setEffect: set [EFFECT] effect of [MAP] to [VALUE] · setDrawing: set drawing of [MAP] to [STYLE] · setScrollSpeed: set camera scroll speed of [MAP] to [SPEED] %
- **vm:pm_animation**: setFrame: set animation frame to [FRAME] · setSpeed: set animation speed to [SPEED] % · setFps: set fps of animation [NAME] to [FPS] · setMode: set animation [NAME] to [MODE] · setFrameLength: set length of frame [FRAME] of animation [NAME] to [LENGTH] frames
- **vm:pm_sprite_tree**: setParent: set parent to [PARENT] · setLocal: set local [PART] to [VALUE]
- **vm:pm_pathfinding**: setBlocked: set cell x [X] y [Y] to [STATE] · setCost: set cost of cell x [X] y [Y] to [COST]
- **pm:Iris Text**: setBaseSize: set text size to [SIZE] · setFont: set font to [FONT] · setEmojiMode: set emoji mode to [MODE] · setAllTypingSpeeds: set typing speed for all categories to [SECONDS] seconds · setCustomTypingSpeed: set typing speed for custom characters [CHARS] to [SECONDS] seconds · setTextShadowColor: set shadow color to [COLOR] · setTextShadowOpacity: set shadow opacity to [PCT] % · setTextShadowBlur: set shadow blur to [BLUR] · setTextBackgroundColor: set text background color to [COLOR] · setTextBackgroundOpacity: set text background opacity to [PCT] % · setTextBackgroundRadius: set text background radius to [RADIUS] · setTextBackgroundPadding: set text background padding to [PADDING] · setBackgroundBorder: set background border color to [COLOR] size to [SIZE] · setBackgroundBorderColor: set background border color to [COLOR] · setBackgroundBorderSize: set background border size to [SIZE] · setBackgroundBorderRoundness: set background border roundness to [ROUNDNESS] % · setTextBorderColor: set text border color to [COLOR] · setTextBorderOpacity: set text border opacity to [PCT] % · setTextBorderSize: set text border size to [SIZE] · setMaxHeight: set max height to [HEIGHT] · setMaxDimensions: set max width to [WIDTH] and max height to [HEIGHT] · setLineHeight: set line height to [HEIGHT] · setCharPos: set character [INDEX] position to x: [X] y: [Y] · setCharAxisPos: set character [INDEX] [AXIS] to [VALUE] · setCharRotation: set character [INDEX] rotation to [DEG] degrees · setCharScale: set character [INDEX] scale to [PCT] % · setCharOpacity: set character [INDEX] opacity to [PCT] % · setCharColor: set character [INDEX] color to [COLOR] · setCharacterStyle: set style of character [INDEX] to JSON [STYLE] · setCharacterMaskCoverage: set character [START] to [END] mask coverage to [COVERAGE] % · setCharacterMaskDirection: set character [START] to [END] mask direction to [DIRECTION] · setCharacterMaskSeamless: set character [START] to [END] mask seamless [SEAMLESS] · setCharacterMaskOpacity: set character [START] to [END] mask opacity to [OPACITY] % · setCharacterMaskBlur: set character [START] to [END] mask blur to [BLUR] · setCharacterMaskPosition: set character [START] to [END] mask position to x [X] y [Y] · setCharacterMaskZoom: set character [START] to [END] mask zoom to [ZOOM] % · setCharacterMaskRotation: set character [START] to [END] mask rotation to [ROTATION]
- **pm:Boxed Physics**: setBodyAttr: Set [BODYATTR] of object [NAME] to [VALUE] · changevel: Set Velocity of object [NAME] to X: [X] Y: [Y] Dir: [DIR] · rotateto: Set rotation of object [NAME] to [ROT]
- **pm:Lighting**: setCameraFollowName: set camera to follow [NAME] · setLightCameraName: set light [ID] to follow camera [NAME] · setShadowOpacity: set overlay opacity to [OPACITY]% · setBgOpacity: set background opacity to [OPACITY]% · setLightColor: set light [ID] color to [COLOR] · settingSetBgOpacity: set background opacity to [OPACITY] · settingSetAmbient: set ambient color to [COLOR] · settingSetBloomRadius: set bloom radius to [VALUE] · settingSetBloomThreshold: set bloom threshold to [VALUE] · settingSetPixelSize: set pixel size to [SIZE] · settingSetColorTemp: set color temperature to [VALUE] · setRenderThread: set render thread to [THREAD]
- **pm:3D Math**: cam3DsetRotation: set camera rotation to [a] · setFov: set fov to [dist] · spr3DsetPosition: set my position to [a] · spr3DsetPositionComponent: set my [component] to [a] · spr3DsetSize: set my 3d size to [a] · setOpMode: set [mode] to [enable]
- **pm:Beat Sync**: setBPM: set BPM to [BPM] · setBeatsPerMeasure: set beats per measure to [NUM]
- **pm:Text To Speech**: setVoice: set voice to [VOICE] language to [LANGUAGE] · setSpeed: set speed to [SPEED] · setPitch: set pitch to [PITCH] · setCloneVoice: set voice to clone of sound [SOUND]
- **pm:Random Utilities**: datasetdefault: set dataset to default · dataset: set dataset to default
- **pm:Notifications**: setCustomStyle: set toast style [STYLE] to [VALUE] · setTypeStyle: set [TYPE] toast background to [BG] and text color to [COLOR]
- **pm:Translation Keys**: set_translation_json: set current translation data to json [json] · set_lang_translation_json: set translation data of language [lang] to json [json] · set_current_language: set current language to [lang]
- **pm:Device Motion**: setTiltThreshold: set tilt threshold to [THRESHOLD]
- **pm:Google Sign-in**: setPrivacy: set privacy policy address to [URL]
- **pm:(built-in library entry, file in PM gallery)**: setAllVolume: set volume for all IDs to [VOLUME]% · setAllPitch: set pitch for all notes to [PITCH]
- **tw:Camera Sensing**: setSizeToFaceSize: set size to face size
- **tw:Mouse Cursor**: setCur: set cursor to [cur] · setCursorImage: set cursor to current costume center: [position] max size: [size]
- **tw:Runtime Options**: setEnabled: set [thing] to [enabled] · setFramerate: set framerate limit to [fps] · setCloneLimit: set clone limit to [limit] · setUsername: set username to [username]
- **tw:Local Storage**: set: set [KEY] to [VALUE] in storage · setProjectId: set namespace to [ID]
- **tw:Video**: toggleLooping: set video [NAME] to [LOOP] · setVolume: set volume of video [NAME] to [VALUE] · setPlaybackRate: set playback rate of video [NAME] to [RATE]
- **tw:Pen Plus V7**: setStampAttribute: set pen square's [target] to [number] · setTrianglePointAttribute: set triangle point [point]'s [attribute] to [value] · setWholeTrianglePointAttribute: set triangle's [wholeAttribute] to [value] · setpixelcolor: set pixel [x] [y]'s color to [color] in [costume] · setTextureInShader: set texture [uniformName] in [shader] to [texture] · setNumberInShader: set number [uniformName] in [shader] to [number] · setVec2InShader: set vector 2 [uniformName] in [shader] to [numberX] [numberY] · setVec3InShader: set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setVec4InShader: set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · setMatrixInShader: set matrix [uniformName] in [shader] to [list] · setMatrixInShaderArray: set matrix [uniformName] in [shader] to [array] · setCubeInShader: set cubemap [uniformName] in [shader] to [cubemap] · setArrayNumberInShader: set item [item] in number array [uniformName] in [shader] to [number] · setArrayVec2InShader: set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY] · setArrayVec3InShader: set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setArrayVec4InShader: set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · setNumberAttributeInShader: set number attribute [attributeName] of point [pointID] in [shader] to [number] · setVec2AttributeInShader: set vector 2 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] · setVec3AttributeInShader: set vector 3 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] · setVec4AttributeInShader: set vector 4 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] [numberW] · editTriDef: set the [attribute] of point [id] to [value] in [def] · setTriangleFilterMode: set texture filter mode to [filter]
- **tw:Simple 3D**: setMeshDrawRange: set [NAME] vertex draw range from [START] to [END] · setMeshDrawRanges: set [NAME] vertex draw ranges from [STARTS] to [ENDS] · setRenderTargetBox: set [BOXTYPE] to X1:[X1] Y1:[Y1] X2:[X2] Y2:[Y2] · setCanvasSize: set canvas [SIZE] to X: [X] Y: [Y] · setLayerVisibility: set Simple3D layer visibility to [STATE]
- **tw:Sensing Plus**: setClipBoard: set clipboard to [TEXT]
- **tw:Clones Plus**: setVariableOfClone: set variable [INPUTA] to [INPUTB] for clones with [INPUTC] set to [INPUTD] · setVariableOfMainSprite: set variable [INPUTA] to [INPUTB] for main sprite
- **tw:Looks Plus**: setLayerTo: set layer # of [TARGET] to [LAYER] · replaceCostumeContentNew: set svg for [COSTUME] to [CONTENT]
- **tw:Mobile Keyboard**: setCurrentValue: set textbox current value to [TEXT]
- **tw:Window Controls**: setX: set window x to [X] · setY: set window y to [Y] · setW: set window width to [W] · setH: set window height to [H] · changeTitleTo: set window title to [TITLE]
- **tw:Color Picker**: setPos: set picker position to x: [X] y: [Y] · setColor: set picker color to [COLOR]
- **tw:Sound Expanded**: setProjectVolume: set project volume to [VALUE]%
- **tw:Network**: set_header_block: set request header [NAME] to [VALUE] · set_headers_json_block: set request headers to json [JSON] · set_form_block: set [NAME] to [VALUE] in multipart form
- **tw:ShovelUtils**: setlist: set list [NAME] to [TEXT] · setedtarget: set editing target to [NAME]
- **tw:Canvas Effects**: seteffect: set canvas [EFFECT] to [NUMBER] · setBorder: set canvas border to [WIDTH] pixels [STYLE] with color [COLOR1] and background [COLOR2] · renderscale: set canvas render size to width: [X] height: [Y]
- **tw:Zip**: setFileMeta: set [META] of [FILE] to [VALUE] · setComment: set archive comment to [COMMENT]
- **tw:Steamworks**: setAchievement: set achievement [ACHIEVEMENT] unlocked to [STATUS]
- **sp:Sharktilities**: setTargetCostume: set costume of [SPRITE] to [NUM] · unboundSound: set [EFFECT] of [SPRITE] to [VALUE] unclamped
- **sp:Hyper-Sense**: setScrollDist: set scroll distance [POS] to [AMT] · spriteDragMode: set drag mode of [SPRITE] to [DRAG] · setAskType: set ask box input to [TYPE] default value [TEXT] · setAskList: set ask box input to dropdown with items in array [LIST]
- **sp:Popup-Phoenix**: setPopupPos: set position of [ID] to x: [X] y: [Y] · setDefaultValue: set default value of input [ID] to [VALUE] · setDropOptions: set options of dropdown [ID] to [ARRAY] · setForceClose: set auto-close action in popup [ID] to [KEY] key · setPopupAlign: set alignment of popup [ID] to [TYPE] · setInputAlign: set alignment of input [ID] to [TYPE] · setInputFont: set font of [ELEMENT] [ID] to [FONT] · setInputFontSZ: set font size of [ELEMENT] [ID] to [SIZE] · setElementOutline: set text outline of [ELEMENT] [ID] to color [COLOR] weight [WEIGHT] · setElementAtt: set [PARAM] of [ELEMENT] [ID] to [VALUE] · setElementBorder: set border of [ELEMENT] [ID] to [TYPE] [COLOR] weight [WEIGHT] · setElementShadow: set shadow of [ELEMENT] [ID] to x: [X] y: [Y] color [COLOR] blur [AMT] strength [BLUR] · setElementEffect: set [EFFECT] of [ELEMENT] [ID] to [VALUE]
- **sp:Particle-Engine**: setEngineSize: set size of [TARGET] engine to x [x] y [y] · setCanvasQuality: set quality of [TARGET] engine to [QUALITY] · setLayer: set layer of [TARGET] engine to [VAL] · setEngineBlend: set blend mode of engine [TARGET] to [TYPE] · setEmitPos: set position of emitter [NAME] in [TARGET] to x [x] y [y] · setEmitTexture: set texture of emitter [NAME] in [TARGET] to [IMG] · setEmitMotion: set [TYPE] of emitter [NAME] in [TARGET] to [VAL] ± [INT] · setEmitColor: set [TYPE] color of emitter [NAME] in [TARGET] to [VAL] ± [INT]
- **sp:Files-Expanded**: borderColors: set selector [OPTION] color to [COLOR] · visualsSelect: set selector [OPTION] to [AMT] · imageSet: set selector image to [IMG] · borderTypeSet: set selector border type to [TYPE] · fontSet: set selector font to [FONT] · textSet: set file selector text to [TEXT]
- **sp:Temporary-Variables**: setVar: set [TYPE] var [NAME] to [VALUE]
- **sp:Variables-and-Lists**: setString: set [VARIABLE] to [STRING] · setColor: set [VARIABLE] to [COLOR] · setFont: set font of [VARIABLE] to [FONT] · setFontSize: set font size of [VARIABLE] to [SIZE] · setInpColor: set [THING] color of [VARIABLE] to [VALUE] · setEffect: set [EFFECT] of [VARIABLE] to [AMOUNT]
- **sp:Gamepad-Expanded**: deadzone: set axis deadzone to [i] · deadzoneButton: set button deadzone to [i]
- **sp:Geolocation**: setTimeoutTo: set timeout to [SECONDS] seconds · setAccuracy: set accuracy to [ACCURACY]
- **sp:Color-Master**: changeHexAtt: set [ATT] of [COLOR] to [NUM]
- **sp:QR-Codes**: setColors: set QR [TYPE] to [COLOR]
- **sp:GIF-Manager**: setQuality: set color quality of GIF [NAME] to [NUM] · setDither: set dithering of GIF [NAME] to [TYPE]
- **sp:Turbo-Skins**: setCostumeSkin: set skin of [TARGET] to [NAME] in [SCRAP] · setHitbox: set hitbox of skin [NAME] to [SCRAP]
- **sp:MIDI-Tools**: setPlaybackRate: set playback speed to [RATE]x · setActiveTrack: set active track to [INDEX]

### change [X] by [V] → X += V (could read as a sum) (36)
- **core**: looks_changeStretch: change stretch by x: [X] y: [Y] · looks_changeeffectby: change [EFFECT] effect by [CHANGE] · looks_changesizeby: change size by [CHANGE] · motion_changebyxy: change by x: [DX] y: [DY] · motion_changexby: change x by [DX] · motion_changeyby: change y by [DY] · sound_changeeffectby: change [EFFECT] effect by [VALUE] · sound_changevolumeby: change volume by [VOLUME]
- **vm:scratch3_pen**: changePenColorParamBy: change pen [COLOR_PARAM] by [VALUE] · changePenSizeBy: change pen size by [SIZE]
- **vm:pm_camera**: changeXpos: change camera x by [X] · changeYpos: change camera y by [Y] · changeSize: change camera zoom by [ZOOM] %
- **vm:pm_tilemap**: changePosition: change position of [MAP] by x [X] y [Y] · changeEffect: change [EFFECT] effect of [MAP] by [VALUE]
- **pm:Iris Text**: changeCharPos: change character [INDEX] position by x: [X] y: [Y] · changeCharRotation: change character [INDEX] rotation by [DEG] degrees · changeCharacterMaskPosition: change character [START] to [END] mask position by x [X] y [Y]
- **pm:Lighting**: changeLightProp: change [PROP] of light [ID] by [VAL]
- **pm:3D Math**: cam3DchangePosition: change camera position by [a] · cam3DchangePositionOnAxis: change camera [axis] by [a] · cam3DchangeRotation: change camera rotation by [a] · cam3DchangeRotationOnAxis: change camera [rotator] by [a] · changeFov: change fov by [dist] · spr3DchangePosition: change my position by [a] · spr3DchangePositionComponent: change my [component] by [a] · spr3DchangeSize: change my 3d size by [a]
- **tw:Window Controls**: changeX: change window x by [X] · changeY: change window y by [Y] · changeW: change window width by [W] · changeH: change window height by [H]
- **tw:Sound Expanded**: changeProjectVolume: change project volume by [VALUE]
- **tw:Canvas Effects**: changeEffect: change canvas [EFFECT] by [NUMBER]
- **sp:Sharktilities**: hexBrightness: change brightness of [COLOR] by [CHANGE]
- **sp:Hyper-Sense**: changeScrollDist: change scroll distance [POS] by [AMT]
- **sp:Temporary-Variables**: changeVar: change [TYPE] var [NAME] by [VALUE]

### when ⚑ clicked / other hats: "when" left out (the hat shape says it) (58)
- **core**: control_start_as_clone: when I start as a clone · event_whenanything: when [ANYTHING] · event_whenbackdropswitchesto: when backdrop switches to [BACKDROP] · event_whenbroadcastreceived: when I receive [BROADCAST_OPTION] · event_whenflagclicked: when <blue-flag> clicked · event_whengreaterthan: when [WHENGREATERTHANMENU] > [VALUE] · event_whenmousescrolled: when mouse is scrolled [KEY_OPTION] · event_whenstopclicked: when <control_stop> clicked · event_whenthisspriteclicked: when this sprite clicked
- **vm:pm_eventsExpansion**: whenSpriteClicked: when [SPRITE] clicked · receivedData: when I receive [BROADCAST] with data · whenTrueFalse: when [CONDITION] becomes [STATE] · whenValueChanged: when [INPUT] is changed · whenScreenChanges: when [SCREEN] entered · whenSpriteDragDrop: when [SPRITE] is [TYPE] · whenCostumeChanged: when costume switches to [COSTUME] · whenSpriteListChange: when [TARGET_TYPE] is [TYPE] · whenAnyMsgReceived: when I receive any message · whenMsgReceived: when I receive [MSG]
- **vm:pm_inputMap**: whenAction: when action [ACTION] [EVENT]
- **pm:Iris Text**: onCharAnimationFinished: when a character animation finishes
- **pm:Beat Sync**: whenBeatReachesStep: when beat reaches step [STEP] · whenBeatBetween: when beat position between [A] and [B] · whenFullBeat: when full beat happens · whenMeasureHappen: when new measure starts · whenNthBeatInMeasure: when beat [N] in measure starts · whenBeatStarted: when syncing starts · whenBeatStopped: when syncing stops
- **pm:Extra Timers**: whengt: when [TIMER] > [TIME] [UNITS]
- **pm:Device Motion**: whenNewMotionCaptureReceived: when new motion data received
- **pm:MIDI Controller**: whenNotePressed: when MIDI note pressed · whenNoteReleased: when MIDI note released · whenSpecificNotePressed: when MIDI note released · whenSequencePlayed: when sequence [SEQUENCE] played
- **tw:Camera Sensing**: whenTilted: when face tilts [DIRECTION] · whenSpriteTouchesPart: when this sprite touches a [PART]
- **tw:Runtime Options**: whenChange: when [WHAT] changed
- **tw:Clipboard**: whenCopied: when something is copied · whenPasted: when something is pasted
- **tw:Simple 3D**: whenCanvasResized: when canvas resolution changes
- **tw:Clones Plus**: whenCloneStartsWithVar: when I start as a clone with [INPUTA] set to [INPUTB]
- **tw:Color Picker**: whenChanged: when color changed
- **tw:CloudLink V4**: onConnect: when connected · onClose: when disconnected · onListener: when I receive new message with listener [ID] · onNewPacket: when I receive new [TYPE] message · onNewVar: When I receive new [TYPE] data for [VAR] · whenuserdisconnects: when any user disconnects · whenuserconnects: when any user connects
- **tw:Font Manager**: whenFont: when font is [ADDED]
- **sp:Sharktilities**: whenChanged: when [INPUT] is changed [CHANGE]
- **sp:Hyper-Sense**: whenScrolled: when scrolled [DIR]
- **sp:Recording**: whenMic: when mic turns [ON_OFF]
- **sp:Geolocation**: whenLocationChanged: when location changed
- **sp:MIDI-Tools**: onAnyNote: when any note is played · onPlaybackEnd: when MIDI playback ends · onPause: when MIDI is paused · onResume: when MIDI is resumed

### "is" at the start of a Boolean left out (45)
- **core**: control_is_clone: is clone? · data_listisempty: is [LIST] empty? · looks_getOtherSpriteVisible: is [VISIBLE_OPTION] shown? · sensing_mousescrolling: is mouse scrolling [SCROLL_OPTION] ? · sound_isSoundPlaying: is [SOUND_MENU] playing?
- **vm:pm_operatorsExpansion**: isNumberMultipleOf: is [NUM] multiple of [MULTIPLE]? · isInteger: is [NUM] an integer? · isPrime: is [NUM] a prime number? · isEven: is [NUM] even? · betweenNumbers: is [NUM] between [MIN] and [MAX]? · is_safe_number_block: is safe number [A]? · is_float_block: is float [A]? · isCase: is [STRING] [TEXTCASE]?
- **vm:pm_eventsExpansion**: isBroadcastReceived: is message [BROADCAST] received?
- **pm:Lighting**: isSpriteExcluded: is [SPRITE] excluded from lighting?
- **pm:3D Math**: project2DBehindCam: is [a] behind camera?
- **pm:Extra Timers**: is_paused: is [TIMER] paused?
- **pm:Number Utilities**: isInteger: is [NUMBER] an integer? · isFinite: is [NUMBER] finite?
- **pm:Device Motion**: deviceDirectionAbs: is device direction absolute?
- **tw:Bitwise**: isNumberBits: is [CENTRAL] binary?
- **tw:Sensing Plus**: isFingerDown: is finger [ID] down? · isPackaged: is packaged?
- **tw:Clones Plus**: isClone: is clone?
- **tw:Window Controls**: isTouchingEdge: is window touching screen edge? · isFocused: is window focused?
- **tw:WebSocket**: isConnected: is connected? · isClosed: is connection closed?
- **sp:Hyper-Sense**: isScrolled: is scrolling [TYPE] ? · spriteTouchingSprite: is [SPRITE1] touching [SPRITE2]? · spriteTouchingSpriteType: is [SPRITE1] touching [TYPE] of [SPRITE2]? · spriteDraggable: is [SPRITE] [DRAG] ? · boolean: is [STRING] real?
- **sp:Popup-Phoenix**: isDropOpen: is dropdown [DROP_ID] in popup [POP_ID] open? · popupWaiting: is popup [ID] waiting?
- **sp:Particle-Engine**: engineAction: is [TARGET] engine [TYPE]?
- **sp:Recording**: isRecordingMic: is recording?
- **sp:Files-Expanded**: modalOpen: is modal open?
- **sp:Variables-and-Lists**: isShowing: is [VARIABLE] showing? · isButtonPressed: is [VARIABLE] button [TYPE]?
- **sp:Geolocation**: isHighAccuracy: is high accuracy?
- **sp:Extra-Controls**: ifElseVal: is branch with ID [ID] true?
- **sp:Pen-Papers**: paperVisibe: is paper [NAME] showing? · touchingPaper: is [TARGET] touching paper [NAME] ? · touchingPaperPoint: is paper [NAME] touching x [X] y [Y] ?

### and / or / not → ∧ ∨ ¬ (or & | !) (1)
- **core**: operator_not: not [OPERAND]

### item [I] of [L] → L[I] (3)
- **core**: data_itemoflist: item [INDEX] of [LIST] · data_replaceitemoflist: replace item [INDEX] of [LIST] with [ITEM]
- **vm:pm_operatorsExpansion**: split: item [ITEM] of [STRING] split by [SPLIT]

### length of [X] → |X| or #X (6)
- **core**: data_lengthoflist: length of [LIST] · operator_length: length of [STRING] · sound_getLength: length of [SOUND_MENU]
- **vm:pm_animation**: setFrameLength: set length of frame [FRAME] of animation [NAME] to [LENGTH] frames
- **tw:Sensing Plus**: lengthOfListInSprite: length of [List]
- **sp:MIDI-Tools**: currentNotePlaying: length of current note in seconds

### minutes / hours / days after an input → min / h / d (0)

### unit words after a value left out (steps, layers, times…) (4)
- **core**: looks_goforwardbackwardlayers: go [FORWARD_BACKWARD] [NUM] layers · motion_movesteps: move [STEPS] steps
- **vm:pm_motionExpansion**: steptowards: move [STEPS] steps towards x: [X] y: [Y]
- **vm:pm_camera**: moveSteps: move camera [STEPS] steps

### x position / y position → x / y (3)
- **core**: motion_xposition: x position · motion_yposition: y position
- **pm:Iris Text**: getCharY: y position of character [INDEX]

### "current" / "the" / "a" left out (138)
- **core**: control_start_as_clone: when I start as a clone · sensing_current: current [CURRENTMENU] · sensing_mobile: running on a phone?
- **vm:scratch3_pen**: drawRect: use [COLOR] to draw a square on x:[X] y:[Y] width:[WIDTH] height:[HEIGHT]
- **vm:pm_motionExpansion**: tweentowards: move [PERCENT]% of the way to x: [X] y: [Y]
- **vm:pm_operatorsExpansion**: isPrime: is [NUM] a prime number? · negative_block: - [A] · sign_of: sign of [A] · scale_block: map [A] from range [m1] - [M1] to range [m2] - [M2] · is_safe_number_block: is safe number [A]? · is_float_block: is float [A]? · almost_equal_block: [A] ≈ [B] · not_almost_equal_block: [A] ≉ [B] · almost_equal_modular: [A] ≉ [B] · exactly_cont_block: [A] exactly contains [B]?
- **vm:pm_sensingExpansion**: currentMillisecond: current millisecond
- **vm:pm_controlsExpansion**: restartFromTheTop: restart from the top [ICON]
- **vm:pm_camera**: isFixed: [TARGET] fixed to the screen?
- **vm:pm_tilemap**: setCamera: make [MAP] [FOLLOW] the camera
- **vm:pm_animation**: currentAnimation: current animation · currentFrame: current animation
- **pm:Iris Text**: onCharAnimationFinished: when a character animation finishes · getCharAt: character [INDEX] of the text
- **pm:3D Math**: getAxisOfV3: get the [axis] axis of [vector] · addV3: V3: [a] + [b] · subV3: V3: [a] - [b] · mulV3: V3: [a] * [b] · divV3: V3: [a] / [b] · dotProductOfV3: V3: dot product between [a] and [b] · crossProductOfV3: V3: cross product between [a] and [b] · magnitudeV3: V3: magnitude of [a] · magnitudeSqV3: V3: squared magnitude of [a] · normalizeV3: V3: normalize [a] · distanceV3: V3: distance between [a] and [b] · angleV3: V3: angle between [a] and [b] · rotateAroundPointV3: V3: rotate [a] around [b] by yaw:[yaw] pitch:[pitch], and roll:[roll] · rotateAroundCenterV3: V3: rotate [a] around the center by yaw:[yaw] pitch:[pitch], and roll:[roll] · getAxisOfV2: V2: get the [axis] axis of [vector] · project2DFromCam: get projected [a] to 2D from camera · project2DBehindCam: is [a] behind camera? · project2DFromPos: get projected [a] to 2D from [b] yaw:[yaw] pitch:[pitch] roll:[roll] · addV2: V2: [a] + [b] · subV2: V2: [a] - [b] · mulV2: V2: [a] * [b] · divV2: V2: [a] / [b] · dotProductOfV2: V2: dot product between [a] and [b] · crossProductOfV2: V2: cross product between [a] and [b] · magnitudeV2: V2: magnitude of [a] · magnitudeSqV2: V2: squared magnitude of [a] · normalizeV2: V2: normalize [a] · distanceV2: V2: distance between [a] and [b] · angleV2: V2: angle between [a] and [b] · rotateAroundPointV2: V2: rotate [a] around [b] by [yaw] degrees · rotateAroundCenterV2: V2: rotate [a] around the center by [yaw] degrees · cam3DchangePosition: change camera position by [a] · cam3DchangePositionOnAxis: change camera [axis] by [a] · cam3DsetRotation: set camera rotation to [a] · cam3DchangeRotation: change camera rotation by [a] · cam3DchangeRotationOnAxis: change camera [rotator] by [a] · spr3DsetPosition: set my position to [a] · spr3DsetPositionComponent: set my [component] to [a] · spr3DchangePosition: change my position by [a] · spr3DchangePositionComponent: change my [component] by [a] · spr3DsetSize: set my 3d size to [a] · spr3DchangeSize: change my 3d size by [a] · draw3dTexTri: draw 3d triangle between [point1], [point2], [point3] with the image [texture]
- **pm:Beat Sync**: getCurrentMeasure: current beat number · getBeatInMeasure: current measure number · whenBeatBetween: when beat position between [A] and [B]
- **pm:Translation Keys**: get_selected_language: current selected language · get_translation_json: get current translation data as json · set_translation_json: set current translation data to json [json] · set_current_language: set current language to [lang] · clear_translations: clear current translation data · clear_all_translations: clear current translation data · add_translation: add translation key [key] with value [value] to current lang · remove_translation: remove translation key [key] from current lang
- **pm:MIDI Controller**: currentNote: current note number · currentVelocity: current note number · currentChannel: current note velocity · currentPad: current channel · currentPadVelocity: current pad ID · currentInstrument: current pad velocity · isDrumInstrument: current instrument number
- **tw:Camera Sensing**: whenSpriteTouchesPart: when this sprite touches a [PART] · whenFaceDetected: when a face is detected · faceIsDetected: a face is detected?
- **tw:Mouse Cursor**: setCursorImage: set cursor to current costume center: [position] max size: [size]
- **tw:Video**: getCurrentVideo: current video on [TARGET] · getFrame: screenshot of video [NAME] at current time
- **tw:Pen Plus V7**: squareTexDown: stamp pen square with the texture of [tex] · drawTexTri: draw textured triangle between [x1] [y1], [x2] [y2] and [x3] [y3] with the texture [tex] · addBlankIMG: add blank image that is [color] and the size of [width], [height] named [name] to Pen+ Library · getDimensionOf: get the [dimension] of [costume] in pen+ costume library · getPenPlusCostumeURI: get data uri of [costume] in the pen+ costume library · getTextureInShader: get the texture of [uniformName] in [shader] · getCubemapInShader: get the cubemap of [uniformName] in [shader] · doesCubemapexist: does [name] exist as a cubemap · texTriDef: define textured tri [x1] [y1] [c1], [x2] [y2] [c2] and [x3] [y3] [c3] with the uv's [u1] [v1], [u2] [v2] and [u3] [v3] · editTriDef: set the [attribute] of point [id] to [value] in [def]
- **tw:Simple 3D**: clearColor: set clear color R: [RED] G: [GREEN] B: [BLUE] A: [ALPHA] · setMeshColorsRGBA: set [NAME] colors RGBA [R] [G] [B] [A] · readRenderTarget: read current render target into [DSTLIST]
- **tw:Sensing Plus**: touchingFinger: touching a finger? · getTouchingFingerID: current finger touching · touchingOriginal: touching the original [Sprite]? · touchingClone: touching a clone of [Sprite]? · hasDevice: Needs a gyroscope or accelerometer · getDeviceSpeed: [type] on the [axis] axis
- **tw:Clones Plus**: whenCloneStartsWithVar: when I start as a clone with [INPUTA] set to [INPUTB]
- **tw:Mobile Keyboard**: setCurrentValue: set textbox current value to [TEXT]
- **tw:Window Controls**: moveToPresets: move window to the [PRESETS]
- **tw:Encoding**: Conversioncodes: convert the character [string] to [CodeList] · Restorecode: [string] corresponding to the [CodeList] character · Fontgenerationstring: use [wordbank] to generate a random [position] character string
- **tw:Zip**: close: remove current archive · currentArchive: current archive name · currentDir: current directory path
- **tw:Graphics 2D**: vertical: [a] ⊥ [b] · round: circle of [rd][a]'s [CS]
- **sp:Popup-Phoenix**: setPopupTarget: show next popup with ID [ID] on the [TYPE]
- **sp:Files-Expanded**: showPickerExtensionsAs: open a [extension] file as [as] · currentX: current selector [THING]
- **sp:Variables-and-Lists**: currentPos: current [POSITION] of [VARIABLE] · currentEffect: current [EFFECT] of [VARIABLE]
- **sp:Turbo-Skins**: currentSkin: current skin of [TARGET]
- **sp:Scenes**: createScene: Remove a Scene · currentScene: current scene · switchScene: current scene
- **sp:Pen-Papers**: currentPaper: current paper · paperDrawing: current paper
- **sp:MIDI-Tools**: getMidiAsBase64: current MIDI as base64 · loadMidiFromList: current MIDI as base64 · getTranspose: current transpose semitones · getDuration: MIDI current time (secs) · currentNotePlaying: length of current note in seconds · getActiveTrack: current active track · getSongLength: current active track

### "effect" after an effect menu left out (10)
- **core**: looks_changeeffectby: change [EFFECT] effect by [CHANGE] · looks_getEffectValue: [EFFECT] effect · looks_seteffectto: set [EFFECT] effect to [VALUE] · sound_changeeffectby: change [EFFECT] effect by [VALUE] · sound_getEffectValue: [EFFECT] effect · sound_seteffectto: set [EFFECT] effect to [VALUE]
- **vm:pm_tilemap**: setEffect: set [EFFECT] effect of [MAP] to [VALUE] · changeEffect: change [EFFECT] effect of [MAP] by [VALUE]
- **tw:Sensing Plus**: getEffect: this sprite's [effect] effect
- **tw:Looks Plus**: effectValue: [EFFECT] effect of [TARGET]

### "list" / "variable" before its own menu left out (19)
- **core**: data_hidelist: hide list [LIST] · data_listarray: get list [LIST] as an array · data_showlist: show list [LIST]
- **vm:jg_tween**: tweenVariable: tween variable [VAR] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION] · tweenVariableCancel: stop tween for variable [VAR]
- **vm:pm_tilemap**: putList: put tiles from list [LIST] into [MAP] at column [COLUMN] row [ROW]
- **tw:Pen Plus V7**: renderTexturedTrisFromList: draw textured triangles from list [list] using [tex] · renderShaderTrisFromList: draw shader triangles from list [list] using [shader]
- **tw:Simple 3D**: textureFromList: texture from list [NAME] at [POS] of size [WIDTH] [HEIGHT]
- **tw:Clones Plus**: setVariableOfClone: set variable [INPUTA] to [INPUTB] for clones with [INPUTC] set to [INPUTD] · getVariableOfClone: variable [INPUTA] of clone with [INPUTB] set to [INPUTC] · setVariableOfMainSprite: set variable [INPUTA] to [INPUTB] for main sprite · getVariableOfMainSprite: variable [INPUT] of main sprite
- **tw:CloudLink V4**: returnIsNewVarData: got new [TYPE] data for variable [VAR]? · sendGDataAsVar: send variable [VAR] with data [DATA] · sendPDataAsVar: send variable [VAR] to [ID] with data [DATA]
- **tw:ShovelUtils**: getlist: list [TEXT] as array · setlist: set list [NAME] to [TEXT]
- **sp:Variables-and-Lists**: setVis: [VIS] variable [VAR]

### character → char (47)
- **core**: operator_tabCharacter: tab character
- **pm:Iris Text**: setCustomTypingSpeed: set typing speed for custom characters [CHARS] to [SECONDS] seconds · onCharacterType: on character type · onTypingFinished: on character type · repeatForEachChar: repeat for each character [CHAR] · currentCharIndex: character # · repeatForCharInLine: repeat for each character in line [CHAR] [LINE] · setResetCharTransformsOnText: Character Transforms · setCharPos: set character [INDEX] position to x: [X] y: [Y] · changeCharPos: change character [INDEX] position by x: [X] y: [Y] · setCharAxisPos: set character [INDEX] [AXIS] to [VALUE] · setCharRotation: set character [INDEX] rotation to [DEG] degrees · changeCharRotation: change character [INDEX] rotation by [DEG] degrees · setCharScale: set character [INDEX] scale to [PCT] % · setCharOpacity: set character [INDEX] opacity to [PCT] % · setCharColor: set character [INDEX] color to [COLOR] · clearCharColor: clear character [INDEX] color override · animateCharNew: animate character [INDEX] [PROPERTY] to [VALUE] over [SECS] secs easing [EASING] [DIRECTION] and [WAIT] · stopCharAnimations: stop animations for character [INDEX] · onCharAnimationFinished: when a character animation finishes · resetCharTransform: reset character [INDEX] transform · resetAllCharTransforms: reset all character transforms · getCharacterStyle: Character Style · setCharacterStyle: set style of character [INDEX] to JSON [STYLE] · resetCharacterStyle: reset style of character [INDEX] · setCharacterMask: Character Mask · setCharacterMaskCoverage: set character [START] to [END] mask coverage to [COVERAGE] % · setCharacterMaskDirection: set character [START] to [END] mask direction to [DIRECTION] · setCharacterMaskSeamless: set character [START] to [END] mask seamless [SEAMLESS] · setCharacterMaskOpacity: set character [START] to [END] mask opacity to [OPACITY] % · setCharacterMaskBlur: set character [START] to [END] mask blur to [BLUR] · setCharacterMaskPosition: set character [START] to [END] mask position to x [X] y [Y] · changeCharacterMaskPosition: change character [START] to [END] mask position by x [X] y [Y] · setCharacterMaskZoom: set character [START] to [END] mask zoom to [ZOOM] % · setCharacterMaskRotation: set character [START] to [END] mask rotation to [ROTATION] · clearCharacterMask: clear character [START] to [END] mask · clearAllCharacterMasks: clear all character masks · characterHasMask: clear all character masks · getCharY: y position of character [INDEX] · getCharAt: character [INDEX] of the text · getCharDimension: character [INDEX] [DIMENSION] · getCharCount: number of characters · getPlainText: number of characters
- **tw:Encoding**: Conversioncodes: convert the character [string] to [CodeList] · Restorecode: [string] corresponding to the [CodeList] character · Randomstrings: randomly generated [position] character string · Fontgenerationstring: use [wordbank] to generate a random [position] character string

### "named" before a name left out (create … named [N]) (22)
- **tw:Pen Plus V7**: addBlankIMG: add blank image that is [color] and the size of [width], [height] named [name] to Pen+ Library · addIMGfromDURI: add image named [name] from [dataURI] to Pen+ Library · removeIMGfromDURI: remove image named [name] from Pen+ Library · removeCubemapfromDURI: remove cubemap named [name] · createRenderTextureOfSize: create render texture named [name] of size [width] [height] · removeRenderTexture: remove render texture named [name] · doesRenderTextureExist: does render texture named [name] exist?
- **tw:Font Manager**: addSystemFont: add system font named [NAME] with fallback [BACKUP] · addCustomFont: add font named [NAME] with fallback [BACKUP] from URL [URL]
- **tw:Zip**: createEmptyAs: create empty archive named [NAME] · openAs: open archive from zip [TYPE] [DATA] named [NAME] · goToArchive: switch to archive named [NAME]
- **sp:Recording**: saveRecording: save recording to [SPRITE] named [NAME]
- **sp:Variables-and-Lists**: makeVariable: create variable named [VARIABLE] [TYPE] · deleteVariable: delete variable named [VARIABLE]
- **sp:GIF-Manager**: deleteGif: delete GIF named [NAME] · exportGif: export GIF named [NAME]
- **sp:Turbo-Skins**: createSkin: create [TYPE] skin [IMG] named [NAME] · deleteSkin: delete skin named [NAME]
- **sp:Scenes**: deleteScene: remove scene named [NAME]
- **sp:Pen-Papers**: createPaper: create new paper named [NAME] · removePaper: remove paper named [NAME]

### width / height → w / h (37)
- **vm:scratch3_pen**: drawRect: use [COLOR] to draw a square on x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] · drawUriImageWHR: draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] pointed at: [ROTATE] · drawUriImageWHCX1Y1X2Y2R: draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] cropping from x:[CROPX] y:[CROPY] width:[CROPW] height:[CROPH] pointed at: [ROTATE] · setPrintFontStrokeWidth: set print stroke width to [WIDTH]
- **vm:pm_tilemap**: setTileset: set tileset of [MAP] to [COSTUME] tiles [WIDTH] by [HEIGHT]
- **vm:pm_pathfinding**: makeGrid: make grid width [WIDTH] height [HEIGHT]
- **pm:Iris Text**: setMaxHeight: set max height to [HEIGHT] · setMaxDimensions: set max width to [WIDTH] and max height to [HEIGHT] · clearMaxDimensions: remove max width and height bounds · setLetterSpacing: remove max width and height bounds · setLineHeight: set line height to [HEIGHT] · getExactTextHeight: text height
- **pm:Boxed Physics**: defineRect: Define Box, Width: [WIDTH] Height: [HEIGHT]
- **pm:Lighting**: createAreaLight: create area light [ID] at x: [X] y: [Y] width: [WIDTH] height: [HEIGHT] color: [COLOR] softness: [SOFTNESS]
- **tw:Runtime Options**: setDimensions: set stage size width: [width] height: [height]
- **tw:Pen Plus V7**: addBlankIMG: add blank image that is [color] and the size of [width], [height] named [name] to Pen+ Library · createRenderTextureOfSize: create render texture named [name] of size [width] [height]
- **tw:Simple 3D**: textureFromList: texture from list [NAME] at [POS] of size [WIDTH] [HEIGHT] · textureFromSize: texture of size [WIDTH] [HEIGHT] · stageSizeWidth: stage width · stageSizeHeight: stage height · canvasWidth: canvas width · canvasHeight: canvas height
- **tw:Window Controls**: resizeTo: resize window to width: [W] height: [H] · changeW: change window width by [W] · setW: set window width to [W] · changeH: change window height by [H] · setH: set window height to [H] · windowW: window width · windowH: window width · screenW: screen width · screenH: screen width
- **tw:Network**: open_window_block: open [USER_URL] in new window with width: [WIDTH] height: [HEIGHT] left: [LEFT] top: [TOP]
- **tw:Canvas Effects**: setBorder: set canvas border to [WIDTH] pixels [STYLE] with color [COLOR1] and background [COLOR2] · renderscale: set canvas render size to width: [X] height: [Y]
- **sp:Sharktilities**: genShape: make [TYPE] shape with points [POINTS] filled [COLOR] width [WIDTH] height [HEIGHT] x [X] y [Y] curve [LINE]
- **sp:Hyper-Sense**: setAskDisplay: set ask monitor x: [x] y: [y] width: [width]

### number → # (Block wording does only "number of") (31)
- **core**: sensing_thing_is_number: [TEXT1] is number?
- **vm:pm_operatorsExpansion**: isPrime: is [NUM] a prime number? · truncateNumber: truncate number [NUM] · is_safe_number_block: is safe number [A]?
- **pm:Beat Sync**: getCurrentMeasure: current beat number · getBeatInMeasure: current measure number
- **pm:Number Utilities**: toLocaleString: format number [NUMBER] with locale [LOCALE] · toFixed: format [NUMBER] with [DECIMALS] decimal places · toPrecision: format [NUMBER] with [PRECISION] significant figures · toExponential: convert [NUMBER] to exponential notation with [DECIMALS] decimals · formatShort: format [NUMBER] in short notation (K, M, B) with [DECIMALS] decimals · formatCurrency: format [NUMBER] as currency in [CURRENCY] · formatPercentage: format [NUMBER] as percentage with [DECIMALS] decimals · roundNumber: round [NUMBER] to nearest [MULTIPLE] · isInteger: is [NUMBER] an integer? · isFinite: is [NUMBER] finite? · clamp: clamp [NUMBER] between [MIN] and [MAX]
- **pm:Random Utilities**: seedednumber: seeded random number between [MIN] and [MAX] · rndchance: random number 1-10 with [RND]% chance for 1
- **pm:MIDI Controller**: currentNote: current note number · currentVelocity: current note number · isDrumInstrument: current instrument number
- **tw:Bitwise**: ofNumberBits: [CENTRAL] to number
- **tw:Pen Plus V7**: setStampAttribute: set pen square's [target] to [number] · setNumberInShader: set number [uniformName] in [shader] to [number] · getNumberInShader: get value of number [uniformName] in [shader] · setArrayNumberInShader: set item [item] in number array [uniformName] in [shader] to [number] · getArrayNumberInShader: get item [item]'s value in number array [uniformName] in [shader] · setNumberAttributeInShader: set number attribute [attributeName] of point [pointID] in [shader] to [number]
- **tw:Canvas Effects**: seteffect: set canvas [EFFECT] to [NUMBER] · changeEffect: change canvas [EFFECT] by [NUMBER]

### "and wait" / "until done" → ⌛ (already a picture in symbols mode) (19)
- **core**: event_broadcastandwait: broadcast [BROADCAST_INPUT] and wait · sensing_askandwait: ask [QUESTION] and wait · sound_play_at_seconds_until_done: play sound [SOUND_MENU] starting at [VALUE] seconds and wait · sound_playuntildone: play sound [SOUND_MENU] and wait
- **vm:pm_eventsExpansion**: broadcastFunction: broadcast [BROADCAST] and wait · broadcastFunctionArgs: broadcast [BROADCAST] with data [ARGS] and wait · broadcastToTargetAndWait: broadcast [BROADCAST] to [SPRITE] and wait · broadcastDataToTargetAndWait: broadcast [BROADCAST] to [SPRITE] with data [DATA] and wait
- **vm:pm_animation**: playAndWait: play animation [NAME] and wait
- **pm:Dictation**: getRecognizedSpeech: Recognize speech and wait
- **pm:Text To Speech**: speakAndWait: speak [TEXT] and wait
- **pm:WebRTC**: getData: Send [data] to peer [peer] using channel [channel] and wait? [wait]
- **tw:Video**: startVideoAndWait: start video [NAME] at [DURATION] seconds and wait until done
- **tw:Mobile Keyboard**: showKeyboardAndWaitBlock: show [TYPE] keyboard and wait
- **tw:Sound Expanded**: playSoundAtAndWait: play sound [SOUND] from [START] seconds until done · playSoundToAndWait: play sound [SOUND] from [START] to [END] seconds until done
- **sp:Popup-Phoenix**: showPopupReport: show popup with ID [ID] and wait
- **sp:Particle-Engine**: deleteEmitterWait: delete emitter [NAME] from [TARGET] and wait
- **sp:Extra-Controls**: runBranchWait: call [ID] to run and wait

## Far-fetched

### between [A] and [B] → A…B (25)
- **vm:pm_operatorsExpansion**: betweenNumbers: is [NUM] between [MIN] and [MAX]?
- **vm:pm_tilemap**: setTilesetGaps: set tileset of [MAP] gap between tiles [SPACING] border [MARGIN]
- **pm:Boxed Physics**: createJointOfType: Create joint [JOINTID] of type [JOINTTYPE] between [BODY1] at [X1] [Y1] and [BODY2] at [X2] [Y2] · distanceOfPoint: Distance between x [a1] y [a2] and x [b1] y [b2]
- **pm:3D Math**: dotProductOfV3: V3: dot product between [a] and [b] · crossProductOfV3: V3: cross product between [a] and [b] · distanceV3: V3: distance between [a] and [b] · angleV3: V3: angle between [a] and [b] · dotProductOfV2: V2: dot product between [a] and [b] · crossProductOfV2: V2: cross product between [a] and [b] · distanceV2: V2: distance between [a] and [b] · angleV2: V2: angle between [a] and [b] · draw3dTri: draw 3d triangle between [point1], [point2], [point3] · draw3dTexTri: draw 3d triangle between [point1], [point2], [point3] with the image [texture]
- **pm:Beat Sync**: getElapsedTime: time between beats (s) · whenBeatBetween: when beat position between [A] and [B]
- **pm:Number Utilities**: clamp: clamp [NUMBER] between [MIN] and [MAX]
- **pm:Random Utilities**: seedednumber: seeded random number between [MIN] and [MAX]
- **tw:Pen Plus V7**: drawSolidTri: draw triangle between [x1] [y1], [x2] [y2] and [x3] [y3] · drawTexTri: draw textured triangle between [x1] [y1], [x2] [y2] and [x3] [y3] with the texture [tex] · drawShaderTri: draw triangle using [shader] between [x1] [y1], [x2] [y2] and [x3] [y3]
- **sp:Time-Calculation**: calculatetimedurationfromdate: difference between [DATE] and now in [TIME_MENU] · calculatetimedurationfromstamp: difference between [START_TIME] and [END_TIME] in [TIME_MENU] · calculatetimedurationfromtime: difference between [START_TIME] and now in [TIME_MENU] · calculatetimedifference: difference between [START_TIME] and [END_TIME] in [TIME_MENU]

### color → a swatch of its colour (67)
- **core**: looks_setTintColor: set tint color to [color] · looks_tintColor: tint color
- **vm:scratch3_pen**: setPenColorToColor: set pen color to [COLOR] · drawRect: use [COLOR] to draw a square on x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] · drawArrayComplexShape: draw polygon from points [SHAPE] with fill [COLOR] · setPrintFontColor: set print font color to [COLOR] · setPrintFontStrokeColor: set print stroke color to [COLOR]
- **pm:Iris Text**: setTextShadowColor: set shadow color to [COLOR] · setTextBackgroundColor: set text background color to [COLOR] · setBackgroundBorder: set background border color to [COLOR] size to [SIZE] · setBackgroundBorderColor: set background border color to [COLOR] · setTextBorderColor: set text border color to [COLOR] · setCharColor: set character [INDEX] color to [COLOR] · clearCharColor: clear character [INDEX] color override · shadowMarkup: shadow [TEXT] with color [COLOR] opacity [OPACITY] % blur [BLUR] offset x [OFFSET_X] y [OFFSET_Y] · borderMarkup: border [TEXT] with color [COLOR] opacity [OPACITY] % size [SIZE]
- **pm:Lighting**: createSpotLight: create spot light [ID] at x: [X] y: [Y] direction: [DIRECTION] angle: [ANGLE]\u00b0 radius: [RADIUS] color: [COLOR] softness: [SOFTNESS] · createAreaLight: create area light [ID] at x: [X] y: [Y] width: [WIDTH] height: [HEIGHT] color: [COLOR] softness: [SOFTNESS] · setLightColor: set light [ID] color to [COLOR] · settingSetAmbient: set ambient color to [COLOR] · settingSetColorTemp: set color temperature to [VALUE]
- **pm:Random Utilities**: rndcolor: random [COLOR] color
- **pm:Notifications**: setTypeStyle: set [TYPE] toast background to [BG] and text color to [COLOR]
- **tw:Pen Plus V7**: tintSquare: tint pen square to [color] · tintTriPoint: tint triangle point [point] to [color] · tintTri: tint triangle to [color] · addBlankIMG: add blank image that is [color] and the size of [width], [height] named [name] to Pen+ Library · setpixelcolor: set pixel [x] [y]'s color to [color] in [costume] · getpixelcolor: get pixel [x] [y]'s color in [costume]
- **tw:Simple 3D**: clearColor: set clear color R: [RED] G: [GREEN] B: [BLUE] A: [ALPHA] · setMeshMultiSampleInterpolation: set [NAME] compute color [MODE] · textureFromText: texture from text [TEXT] font [FONT] color [COLOR] · textureFromTextWithBorder: texture from text [TEXT] font [FONT] color [COLOR] border [BORDERSIZE] [BORDERCOLOR] · setFogColor: set fog color R: [RED] G: [GREEN] B: [BLUE]
- **tw:Looks Plus**: colorHex: hex of [COLOR]
- **tw:Color Picker**: showPicker: show color picker · setColor: set picker color to [COLOR] · getColor: color [TYPE] value · whenChanged: when color changed
- **tw:ShovelUtils**: brightnessByColor: brightness of [color]
- **tw:Canvas Effects**: setBorder: set canvas border to [WIDTH] pixels [STYLE] with color [COLOR1] and background [COLOR2]
- **sp:Sharktilities**: setSpriteEffect: Color and Effects · hexBrightness: change brightness of [COLOR] by [CHANGE] · genShape: make [TYPE] shape with points [POINTS] filled [COLOR] width [WIDTH] height [HEIGHT] x [X] y [Y] curve [LINE]
- **sp:Hyper-Sense**: objTouchingColor: color touching [SPRITE] · colorAtPosition: color at x [x] y [y]
- **sp:Popup-Phoenix**: setElementOutline: set text outline of [ELEMENT] [ID] to color [COLOR] weight [WEIGHT] · setElementBorder: set border of [ELEMENT] [ID] to [TYPE] [COLOR] weight [WEIGHT] · setElementShadow: set shadow of [ELEMENT] [ID] to x: [X] y: [Y] color [COLOR] blur [AMT] strength [BLUR]
- **sp:Particle-Engine**: setEmitColor: set [TYPE] color of emitter [NAME] in [TARGET] to [VAL] ± [INT]
- **sp:Files-Expanded**: borderColors: set selector [OPTION] color to [COLOR]
- **sp:Variables-and-Lists**: setColor: set [VARIABLE] to [COLOR] · setInpColor: set [THING] color of [VARIABLE] to [VALUE]
- **sp:Color-Master**: convPen: convert hex [COLOR] to pen-friendly · changeHexAtt: set [ATT] of [COLOR] to [NUM] · mergeHex: mix [COLOR] with [COLOR2] by [NUM]% · invertHex: invert [COLOR] · sameColor: does [COLOR] match [COLOR2] with softness [NUM]% · randomHex: random [COLOR] color · RGB2hex: rgb [COLOR] to hex · HSV2hex: hsv [COLOR] to hex · DEC2hex: decimal [COLOR] to hex · maker1: [COLOR], [STRING] · maker2: [COLOR] at [PERCENT] %, [STRING] · maker3: [COLOR] at angle [PERCENT], [STRING]
- **sp:QR-Codes**: setColors: set QR [TYPE] to [COLOR]
- **sp:GIF-Manager**: setQuality: set color quality of GIF [NAME] to [NUM]

### join → & or ‿ (clashes with & for "and") (1)
- **core**: operator_expandablejoininputs: join [REMOVE] [ADD]

### letter [N] of [S] → S[N] (1)
- **core**: operator_letter_of: letter [LETTER] of [STRING]

### go to x: y: / point / move → arrows (26)
- **core**: looks_gotofrontback: go to [FRONT_BACK] layer · looks_layersSetLayer: go to layer [NUM] · motion_goto: go to [TO] · motion_gotoxy: go to x: [X] y: [Y] · motion_move_sprite_to_scene_side: move to stage [ALIGNMENT] · motion_movesteps: move [STEPS] steps · motion_pointindirection: point in direction [DIRECTION] · motion_pointtowards: point towards [TOWARDS] · motion_pointtowardsxy: point towards x: [X] y: [Y] · sensing_hitboxmoveout: move out of [SPRITE]
- **vm:pm_motionExpansion**: steptowards: move [STEPS] steps towards x: [X] y: [Y] · tweentowards: move [PERCENT]% of the way to x: [X] y: [Y] · gotoHome: go to home
- **vm:pm_camera**: moveSteps: move camera [STEPS] steps · pointTowards: point camera in direction [DIRECTION] · pointTowardsPoint: point camera towards x: [X] y: [Y]
- **vm:pm_tilemap**: moveOut: move out of tilemap [MAP]
- **vm:pm_inputMap**: moveMouse: move mouse to x: [X] y: [Y]
- **pm:Boxed Physics**: moveto: Move object [NAME] to X: [X] Y: [Y]
- **pm:3D Math**: spr3D: go to my position in 3D
- **tw:Camera Sensing**: goToPart: go to [PART] · pointInFaceTiltDirection: point in direction of face tilt
- **tw:Simple 3D**: matMove: move X: [X] Y: [Y] Z: [Z]
- **tw:Window Controls**: moveTo: move window to x: [X] y: [Y] · moveToPresets: move window to the [PRESETS]
- **tw:Zip**: goToDir: go to directory [DIR]

### broadcast / when I receive → ⇒ / ⇐ (19)
- **core**: event_broadcast: broadcast [BROADCAST_INPUT] · event_broadcastandwait: broadcast [BROADCAST_INPUT] and wait · event_whenbroadcastreceived: when I receive [BROADCAST_OPTION]
- **vm:pm_eventsExpansion**: sendWithData: broadcast [BROADCAST] with data [DATA] · receivedData: when I receive [BROADCAST] with data · isBroadcastReceived: is message [BROADCAST] received? · broadcastToSprite: broadcast [BROADCAST] to [SPRITE] · broadcastFunction: broadcast [BROADCAST] and wait · broadcastThreadCount: broadcast [BROADCAST] and get # of blocks started · broadcastFunctionArgs: broadcast [BROADCAST] with data [ARGS] and wait · broadcastToTargetAndWait: broadcast [BROADCAST] to [SPRITE] and wait · broadcastDataToTarget: broadcast [BROADCAST] to [SPRITE] with data [DATA] · broadcastDataToTargetAndWait: broadcast [BROADCAST] to [SPRITE] with data [DATA] and wait · whenAnyMsgReceived: when I receive any message · whenMsgReceived: when I receive [MSG]
- **tw:CloudLink V4**: onListener: when I receive new message with listener [ID] · onNewPacket: when I receive new [TYPE] message · onNewVar: When I receive new [TYPE] data for [VAR]
- **sp:Sharktilities**: broadcastRun: broadcast [MSG] and repeat while waiting

### x: [X] y: [Y] → (X, Y) (45)
- **core**: looks_changeStretch: change stretch by x: [X] y: [Y] · looks_setStretch: set stretch to x: [X] y: [Y] · motion_changebyxy: change by x: [DX] y: [DY] · motion_gotoxy: go to x: [X] y: [Y] · motion_pointtowardsxy: point towards x: [X] y: [Y] · sensing_touchingrect: touching rectangle x1: [X1] y1: [Y1] x2: [X2] y2: [Y2] ? · sensing_touchingxy: touching x: [X] y: [Y] ?
- **vm:scratch3_pen**: drawRect: use [COLOR] to draw a square on x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] · drawUriImage: draw image [URI] at x:[X] y:[Y] · drawUriImageWHR: draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] pointed at: [ROTATE] · drawUriImageWHCX1Y1X2Y2R: draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] cropping from x:[CROPX] y:[CROPY] width:[CROPW] height:[CROPH] pointed at: [ROTATE] · printText: print [TEXT] on x:[X] y:[Y]
- **vm:pm_motionExpansion**: steptowards: move [STEPS] steps towards x: [X] y: [Y] · tweentowards: move [PERCENT]% of the way to x: [X] y: [Y]
- **vm:pm_operatorsExpansion**: atan2: atan2 of x: [X] y: [Y]
- **vm:jg_tween**: tweenXY: tween to x: [X] y: [Y] over [SEC] seconds using [MODE] ease [DIRECTION]
- **vm:pm_camera**: gotoXY: set camera x: [X] y: [Y] · pointTowardsPoint: point camera towards x: [X] y: [Y]
- **vm:pm_inputMap**: clickMouse: click [BUTTON] mouse button at x: [X] y: [Y] for [SECONDS] seconds and [AND_WAIT] · moveMouse: move mouse to x: [X] y: [Y]
- **pm:Iris Text**: setCharPos: set character [INDEX] position to x: [X] y: [Y] · changeCharPos: change character [INDEX] position by x: [X] y: [Y]
- **pm:Boxed Physics**: placeBody: Make object [NAME] at X: [X] y: [Y] Dir: [DIR] · applyForceToBody: Apply [FORCETYPE] to object [NAME] at X: [X] Y: [Y] with power [POWER] in direction [DIR] · changevel: Set Velocity of object [NAME] to X: [X] Y: [Y] Dir: [DIR] · moveto: Move object [NAME] to X: [X] Y: [Y] · getBodyIDAt: Get object of type [type] at x: [X] y: [Y]
- **pm:Lighting**: createSpotLight: create spot light [ID] at x: [X] y: [Y] direction: [DIRECTION] angle: [ANGLE]\u00b0 radius: [RADIUS] color: [COLOR] softness: [SOFTNESS] · createAreaLight: create area light [ID] at x: [X] y: [Y] width: [WIDTH] height: [HEIGHT] color: [COLOR] softness: [SOFTNESS] · setLightXY: set light [ID] x: [X] y: [Y]
- **pm:3D Math**: newV3: vector 3 x:[x] y:[y] z:[z] · newV2: vector 2 x:[x] y:[y]
- **tw:Clipping & Blending**: setClipbox: set clipping box x1:[X1] y1:[Y1] x2:[X2] y2:[Y2]
- **tw:Simple 3D**: matMove: move X: [X] Y: [Y] Z: [Z] · matScale: scale X: [X] Y: [Y] Z: [Z] · matTransformFromTo: transform X: [X] Y: [Y] Z: [Z] from [FROM] to [TO] · matTransformFromToDir: transform direction X: [X] Y: [Y] Z: [Z] from [FROM] to [TO] · setRenderTargetBox: set [BOXTYPE] to X1:[X1] Y1:[Y1] X2:[X2] Y2:[Y2] · setFogPosition: set fog [SPACE] origin at X: [X] Y: [Y] Z: [Z] · setCanvasSize: set canvas [SIZE] to X: [X] Y: [Y]
- **tw:Window Controls**: moveTo: move window to x: [X] y: [Y]
- **tw:Color Picker**: setPos: set picker position to x: [X] y: [Y]
- **sp:Hyper-Sense**: setAskDisplay: set ask monitor x: [x] y: [y] width: [width]
- **sp:Popup-Phoenix**: setPopupPos: set position of [ID] to x: [X] y: [Y] · setElementShadow: set shadow of [ELEMENT] [ID] to x: [X] y: [Y] color [COLOR] blur [AMT] strength [BLUR]

### stop / start / play / run words → ■ ▶ (69)
- **core**: control_all_at_once: run without screen refresh ⟦⟧ · control_backToGreenFlag: run <blue-flag> · control_exitCase: stop checking <arrow-down> · control_stop: stop [STOP_OPTION] · control_stop_sprite: stop [STOP_OPTION] · sound_play: start sound [SOUND_MENU] · sound_play_at_seconds: start sound [SOUND_MENU] at [VALUE] seconds · sound_play_at_seconds_until_done: play sound [SOUND_MENU] starting at [VALUE] seconds and wait · sound_playallsounds: play all sounds · sound_playuntildone: play sound [SOUND_MENU] and wait · sound_stop: stop sound [SOUND_MENU] · sound_stopallsounds: stop all sounds
- **vm:jg_tween**: tweenVariableCancel: stop tween for variable [VAR] · tweenPropertyCancel: stop tween for [PROPERTY]
- **vm:jg_tailgating**: startTrackingSprite: start tracking [SPRITE] as [NAME] · stopTrackingSprite: stop tracking [NAME]
- **vm:pm_tilemap**: stopAnimation: stop animating tile [TILE] of [MAP]
- **vm:pm_animation**: play: play animation [NAME] · playAndWait: play animation [NAME] and wait · stop: stop animation · whenFinished: stop animation
- **pm:Iris Text**: isTyping: stop typing · stopCharAnimations: stop animations for character [INDEX]
- **pm:Beat Sync**: startBeat: start syncing to beat · stopBeat: start syncing to beat · resetBeat: stop syncing to beat
- **pm:Extra Timers**: unpause: start [TIMER] · stop: stop [TIMER]
- **pm:Text To Speech**: stopSpeaking: stop speaking · isSpeaking: stop speaking
- **pm:MIDI Controller**: startListening: start MIDI listener · stopListening: start MIDI listener · setNote: stop MIDI listener
- **pm:(built-in library entry, file in PM gallery)**: playNoteV2: play [WAVE] note [NOTE] for [DURATION] seconds with ID [ID] · playNoteContinuouslyV2: play [WAVE] note [NOTE] continuously with ID [ID] · stopID: stop note with ID [ID] · stopNote: stop all notes
- **tw:Runtime Options**: greenFlag: run green flag [flag]
- **tw:Video**: stopShowingVideo: stop showing video on [TARGET] · startVideo: start video [NAME] at [DURATION] seconds · startVideoAndWait: start video [NAME] at [DURATION] seconds and wait until done
- **tw:Simple 3D**: matStartWithPerspective: start with perspective FOV: [FOV] near: [NEAR] far: [FAR] · matStartWithOrthographic: start with orthographic near: [NEAR] far: [FAR] · matStartWithIdentity: start with no transformation · matStartWithSavedIn: start with saved in [SRCLIST] at [POS]
- **tw:Clones Plus**: stopScriptsInSprite: stop scripts in [INPUT] · stopScriptsInClone: stop scripts in clones with [INPUTA] set to [INPUTB] · stopScriptsInMainSprite: stop scripts in main sprite
- **tw:Sound Expanded**: startLooping: start looping [SOUND] · startLoopingBegin: start looping [SOUND] loop start [START] seconds · startLoopingBeginEnd: start looping [SOUND] loop region [START] to [END] seconds · playSoundAtAndWait: play sound [SOUND] from [START] seconds until done · playSoundAt: start sound [SOUND] from [START] seconds · playSoundToAndWait: play sound [SOUND] from [START] to [END] seconds until done · playSoundTo: start sound [SOUND] from [START] to [END] seconds · stopSound: stop sound [SOUND] · stopAllSpriteSounds: stop all sounds in [TARGET]
- **sp:Hyper-Sense**: stopAsking: stop asking question · currentTyped: stop asking question
- **sp:Temporary-Variables**: scopeVar: run thread vars in scope
- **sp:Geolocation**: startWatching: start watching position · stopWatching: start watching position · isWatching: stop watching position
- **sp:Extra-Controls**: runFlag: run [FLAG] and continue · callFunc: run func [NAME] with data [ARG] · reportFunc: run func [NAME] with data [ARG]
- **sp:My-Blocks-Plus**: stopCallerScript: stop caller script
- **sp:MIDI-Tools**: pauseMidi: play MIDI · setPlaybackSpeed: stop MIDI

### create … / clone … → + (42)
- **core**: control_create_clone_of: create clone of [CLONE_OPTION]
- **vm:pm_camera**: setFixed: make [TARGET] [MODE]
- **vm:pm_tilemap**: setCamera: make [MAP] [FOLLOW] the camera · setSolid: make tile [TILE] of [MAP] [SOLID] · setAllSolid: make all tiles of [MAP] [SOLID]
- **vm:pm_pathfinding**: makeGrid: make grid width [WIDTH] height [HEIGHT] · makeGridFromMap: make grid from tile map [MAP]
- **pm:Boxed Physics**: placeBody: Make object [NAME] at X: [X] y: [Y] Dir: [DIR] · createJointOfType: Create joint [JOINTID] of type [JOINTTYPE] between [BODY1] at [X1] [Y1] and [BODY2] at [X2] [Y2] · CreateMouseJoint: Create pin [JOINTID] with force [FORCE] for [BODY1] at [X1] [Y1]
- **pm:Lighting**: createPointLight: Create Lights · createSpotLight: create spot light [ID] at x: [X] y: [Y] direction: [DIRECTION] angle: [ANGLE]\u00b0 radius: [RADIUS] color: [COLOR] softness: [SOFTNESS] · createAreaLight: create area light [ID] at x: [X] y: [Y] width: [WIDTH] height: [HEIGHT] color: [COLOR] softness: [SOFTNESS]
- **pm:Extra Timers**: createTimerModal: create timer · getter: create timer
- **pm:WebRTC**: newPeer: Create peer [name] connection object · closePeer: Create peer [name] connection object · getOffer: Make an offer for peer [peer] · getAnswer: Make answer for peer [peer] using offer [offer] · closeChannel: Create data channel [channel] with peer [peer] and is this channel ordered? [ordered]
- **tw:Runtime Options**: getCloneLimit: clone limit
- **tw:Pen Plus V7**: createRenderTextureOfSize: create render texture named [name] of size [width] [height]
- **tw:Simple 3D**: createMesh: create mesh [NAME] · inheritMeshes: make [NAME] inherit from meshes [NAMES] · canvasFilter: make scaled canvas look [FILTER]
- **tw:Clones Plus**: createCloneOfMyselfWithVar: create clone of myself with [INPUTA] set to [INPUTB] · createCloneWithVar: create clone of original with [INPUTA] set to [INPUTB] · cloneExists: clone with [INPUTA] set to [INPUTB] exists? · cloneCount: clone count · spriteCloneCount: clone count of [INPUT]
- **tw:Zip**: createEmptyAs: create empty archive named [NAME] · createDir: create directory [DIR]
- **sp:Sharktilities**: genShape: make [TYPE] shape with points [POINTS] filled [COLOR] width [WIDTH] height [HEIGHT] x [X] y [Y] curve [LINE]
- **sp:Popup-Phoenix**: createPopup: create new popup with ID [ID] · createPopLabel: create new label with ID [ID] and text [TEXT] · createPopInput: create new [TYPE] input with ID [ID] · createBtnRow: create new button row with ID [ID] · createPopBtn: create new button with ID [ID] and text [TEXT]
- **sp:Particle-Engine**: createEngine: create engine for [TARGET]
- **sp:Variables-and-Lists**: makeVariable: create variable named [VARIABLE] [TYPE]
- **sp:Turbo-Skins**: createSkin: create [TYPE] skin [IMG] named [NAME]
- **sp:Pen-Papers**: createPaper: create new paper named [NAME]

### contains → ∋, in → ∈ (82)
- **core**: control_for_each: for each [VARIABLE] in [VALUE] ⟦⟧ <repeat> · data_amountinlist: amount of [VALUE] in [LIST] · data_itemexistslist: item [INDEX] exists in [LIST] ? · data_itemnumoflist: item # of [ITEM] in [LIST] · data_listcontainsitem: [LIST] contains [ITEM] ? · data_listforeachitem: for each value: [VARIABLE] in [LIST] ⟦⟧ <repeat> · data_listforeachnum: for each index: [VARIABLE] in [LIST] ⟦⟧ <repeat> · operator_contains: [STRING1] contains [STRING2] ? · operator_getLettersFromIndexToIndexInTextFixed: letters from [INDEX1] to [INDEX2] in [TEXT] · operator_indexOfTextInText: index of [TEXT1] in [TEXT2] · operator_lastIndexOfTextInText: last index of [TEXT1] in [TEXT2] · operator_replaceAll: in [text] replace all [term] with [res] · operator_replaceFirst: in [text] replace first [term] with [res]
- **vm:pm_operatorsExpansion**: textAfter: text after [TEXT] in [BASE] · textBefore: text before [TEXT] in [BASE] · exactly_cont_block: [A] exactly contains [B]?
- **vm:pm_eventsExpansion**: forceRunEvent: force run [NAME] in [TARGET] [TYPE]
- **vm:jg_tween**: tweenC: [MODE] ease [DIRECTION] [CHANGE] [START] to [END] in [SEC] seconds
- **vm:pm_tilemap**: usedArea: [EDGE] of tiles used in [MAP]
- **vm:pm_pathfinding**: findPath: find path from x [X1] y [Y1] to x [X2] y [Y2] in [DIRECTIONS] directions
- **pm:Extra Timers**: elapsed: time elapsed for [TIMER] in [UNITS]
- **pm:Number Utilities**: formatCurrency: format [NUMBER] as currency in [CURRENCY]
- **tw:Pen Plus V7**: setpixelcolor: set pixel [x] [y]'s color to [color] in [costume] · getpixelcolor: get pixel [x] [y]'s color in [costume] · setTextureInShader: set texture [uniformName] in [shader] to [texture] · setNumberInShader: set number [uniformName] in [shader] to [number] · setVec2InShader: set vector 2 [uniformName] in [shader] to [numberX] [numberY] · setVec3InShader: set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setVec4InShader: set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · setMatrixInShader: set matrix [uniformName] in [shader] to [list] · setMatrixInShaderArray: set matrix [uniformName] in [shader] to [array] · setCubeInShader: set cubemap [uniformName] in [shader] to [cubemap] · getNumberInShader: get value of number [uniformName] in [shader] · getVec2InShader: get value of [component] in vector 2 [uniformName] in [shader] · getVec3InShader: get value of [component] in vector 3 [uniformName] in [shader] · getVec4InShader: get value of [component] in vector 4 [uniformName] in [shader] · getMatrixInShader: get value of matrix [uniformName] in [shader] as an array · getTextureInShader: get the texture of [uniformName] in [shader] · getCubemapInShader: get the cubemap of [uniformName] in [shader] · setArrayNumberInShader: set item [item] in number array [uniformName] in [shader] to [number] · setArrayVec2InShader: set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY] · setArrayVec3InShader: set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] · setArrayVec4InShader: set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW] · getArrayNumberInShader: get item [item]'s value in number array [uniformName] in [shader] · getArrayVec2InShader: get item [item]'s [component] value in vector 2 array [uniformName] in [shader] · getArrayVec3InShader: get item [item]'s [component] value in vector 3 array [uniformName] in [shader] · getArrayVec4InShader: get item [item]'s [component] value in vector 4 array [uniformName] in [shader] · setNumberAttributeInShader: set number attribute [attributeName] of point [pointID] in [shader] to [number] · setVec2AttributeInShader: set vector 2 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] · setVec3AttributeInShader: set vector 3 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] · setVec4AttributeInShader: set vector 4 attribute [attributeName] of point [pointID] in [shader] to [numberX] [numberY] [numberZ] [numberW] · editTriDef: set the [attribute] of point [id] to [value] in [def]
- **tw:Simple 3D**: matStartWithSavedIn: start with saved in [SRCLIST] at [POS]
- **tw:Sensing Plus**: itemNumberInList: item # of [term] in [List]
- **tw:Clones Plus**: stopScriptsInSprite: stop scripts in [INPUT] · deleteClonesInSprite: delete clones in [INPUT]
- **tw:Looks Plus**: targetCostumeNumber: # of costumes in [TARGET] · replaceColors: replace [COLOR1] with [COLOR2] in [SVG]
- **tw:Encoding**: encode: encode [string] in [code]
- **tw:Sound Expanded**: stopAllSpriteSounds: stop all sounds in [TARGET]
- **tw:ShovelUtils**: deleteImage: delete costume [COSNAME] in [SPRITE]
- **tw:Zip**: copyFileToArchive: copy [FROM] in [FROMARCHIVE] to [TO] in [TOARCHIVE]
- **sp:Sharktilities**: costumeInfo: [INFO] of costume #[NUM] in [SPRITE]
- **sp:Hyper-Sense**: getAllString: get [TEXT] in [STRING]
- **sp:Popup-Phoenix**: lastButtonPress: last button pressed in [ID]
- **sp:Particle-Engine**: setEngineOpt: set [OPT] in [TARGET] engine [TYPE] · emitterExist: emitter [NAME] in [TARGET] exists? · setEmitPos: set position of emitter [NAME] in [TARGET] to x [x] y [y] · emitterPos: [TYPE] of emitter [NAME] in [TARGET] · setEmitTexture: set texture of emitter [NAME] in [TARGET] to [IMG] · setEmitMotion: set [TYPE] of emitter [NAME] in [TARGET] to [VAL] ± [INT] · setEmitColor: set [TYPE] color of emitter [NAME] in [TARGET] to [VAL] ± [INT] · getBehaviour: [BEHAVE] [TYPE] of emitter [NAME] in [TARGET] · exportEmit: export emitter [NAME] in [TARGET]
- **sp:Geolocation**: calculateDistance: distance from lat [LAT1] long [LONG1] to lat [LAT2] long [LONG2] in [UNIT]
- **sp:Time-Calculation**: calculatetimedurationfromdate: difference between [DATE] and now in [TIME_MENU] · calculatetimedurationfromstamp: difference between [START_TIME] and [END_TIME] in [TIME_MENU] · calculatetimedurationfromtime: difference between [START_TIME] and now in [TIME_MENU] · calculatetimedifference: difference between [START_TIME] and [END_TIME] in [TIME_MENU] · daysinmonth: number of days in [MONTH] [YEAR] · countdownReport: countdown to [TIME] in [MENU]
- **sp:Turbo-Skins**: setCostumeSkin: set skin of [TARGET] to [NAME] in [SCRAP]

### show / hide words before a menu → eye pictures (only where Block wording has none yet) (18)
- **vm:pm_tilemap**: show: show tilemap [MAP] · hide: hide tilemap [MAP]
- **pm:Iris Text**: clearText: show sprite (hide text) · renderNow: show sprite (hide text)
- **pm:Notifications**: showToastNew: show [TYPE] toast with title [TITLE] message [MESSAGE] at [POSITION] · showImageToast: show [TYPE] toast with image [IMAGE] title [TITLE] message [MESSAGE] at [POSITION]
- **tw:Mouse Cursor**: hideCur: hide cursor · getCur: hide cursor
- **tw:Video**: showVideo: show video [NAME] on [TARGET]
- **tw:Pen Plus V7**: setCullMode: hide triangles that turn [direction]
- **tw:Looks Plus**: showSprite: show [TARGET] · hideSprite: hide [TARGET]
- **tw:Mobile Keyboard**: showKeyboardBlock: show [TYPE] keyboard · showKeyboardAndWaitBlock: show [TYPE] keyboard and wait
- **tw:Color Picker**: showPicker: show color picker
- **sp:Popup-Phoenix**: showPopup: show popup with ID [ID] and [TYPE] · showPopupReport: show popup with ID [ID] and wait · setPopupTarget: show next popup with ID [ID] on the [TYPE]
