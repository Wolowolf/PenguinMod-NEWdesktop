# Remaining inline candidates (Session 362)

Which extension reporters still spend most of their time in the call (own work under 40 ns, inline survey of Session 361, `docs/EXTENSION-INTEGRATION.md` "Inline survey") and were **not** written inline in section 351, why not, and what doing them would need. 373 blocks were call-heavy; section 351 wrote 24 inline (10 pure, 14 plain); **349 remain**. Counts per reason (each block counted once, the first reason in this order): hidden state 168, page access 76, patched engine parts or hooks 70, renderer 6, left out on purpose 17, large 4, no source found 8.

General rule for all of them: a block is worth writing inline only when a project calls it in a tight loop; each saves about 15-40 ns per call. Every one needs its code read, a shared definition (one copy for the interpreter and the compiler), the equality test (`block-eq auto`) and, for page blocks, the page test.

## Hidden state (37)
- **Why not done:** They answer from data the extension keeps for itself (connection state, loaded files, MIDI input, frame lists, physics bodies). Inline code would have to reach into the extension object (`this.<field>` or a variable inside the extension file) from the compiler: two copies of the extension's internals that drift apart when the extension changes, and the answer is only as cheap as that field lookup anyway.
- **What it would need:** Per extension: the state moved into a small shared object (for example on the runtime, like `runtime.fontManager`) that both the extension and the inline code read; or a shared definition that takes the extension object as a parameter (a new kind for `ext-plain.js`: `$EXT`, the extension object, made once per script with `evaluateOnce`). Then each block a one-line definition. Most worth it: Cloudlink (26) and MIDI (16), only if projects read them in tight loops.
- **Blocks:**
  - cloudlink (26): returnGlobalData, returnPrivateData, returnDirectData, returnLinkData, returnStatusCode, returnUserListData, returnUsernameDataNew, returnServerVersion, returnMOTD, returnClientIP, returnUserObject, returnListenerData, returnVarData, getComState, getRoomState, getComLostConnectionState, getComFailedConnectionState, getUsernameState, returnIsNewData, returnIsNewVarData, returnIsNewListener, checkForID, getNextPacket, newPacketsExist, recentlyjoined, recentlyleft
  - midi (16): currentNote, currentVelocity, currentChannel, currentPad, currentPadVelocity, currentInstrument, isDrumInstrument, notesPressed, notesByChannel, getPitchBend, getModWheel, getJoystickX, getJoystickY, lastNNotesPressed, noteHeldTime, anyNoteHeldTime
  - spritesheeter (16): getSpritesheetNames, doesSpritesheetExist, getSpritesheetDimensions, getTotalFrames, getCurrentFrame, getSpriteWidth, getSpriteHeight, getFrameJSON, getFrameByName, getAllFrameNames, getFrameNameAt, getCurrentFrameName, getFramesWithPrefix, getGridDimensions, getFrameGroups, getFramesInRange
  - ObscurasMIDITools (13): getTranspose, isMidiPlaying, getCurrentTime, getDuration, getCurrentMeasure, getNotesAtTime, allNotes, notesCurrentlyPlaying, getBPM, currentNoteLengthSeconds, currentNotePlaying, getDurationIfNoteIsPlaying, getActiveTrack
  - P7BoxPhys (7): impactDetectionBool, scrapingDetectionBool, getTouching, getBodyAttr, getJointAttr, getjoints, getsimspeed
  - itch (7): returnGameDataJson, gameBool, rewardsLenght, rewardsBool, subProductsLength, subProductsBool, saleBool
  - beatSync (6): getBeatValue, getCurrentBeat, getCurrentMeasure, getBeatInMeasure, getTimeBetweenBeats, getElapsedTime
  - cst1229zip (6): isOpen, isError, currentArchive, getDir, currentDir, getComment
  - enderKeysPlusV2 (6): keybindListTriggers, keybindKeysInTrigger, listAllKeybinds, listTags, importError, isSettingEnabled
  - g1nxLighting (6): isSpriteExcluded, spriteTouchingLightSensitivity, getLightCameraFollow, getLightProp, lightExists, settingGet
  - gsaWebsocket (5): messageData, hasErrored, isClosed, closeCode, closeMessage
  - SPpopups (4): userInput, isDropOpen, popupWaiting, lastButtonPress
  - filesExpanded (4): fileInfo, modalOpen, storedInfo, currentX
  - randomutils (4): seedednumber, seed, dataset, rndstr
  - videoSensing (4): frameSize, faceIsDetected, faceTilt, faceSize
  - SPgeolocation (3): isWatching, getTimeout, isHighAccuracy
  - SPsoundWaves (3): getVol, getPitch, isPlaying
  - SPspriteParent (3): linkExists, contentsLink, whoMaster
  - googleAuth (3): isLoggedIn, getUser, getError
  - webrtc (3): getOffer, getAnswer, getIce
  - Gamepad (2): getdeadzone, getdeadzoneButton
  - SPgrids (2): gridExists, gridData
  - dtbyxeroname (2): dt, fps
  - mobilekeyboard0419 (2): typedTextSinceKeyboardOpened, isKeyboardOpen
  - pmSensingExpansion (2): averageLoudness, changed
  - pooiod7Dictation (2): getRecognizedSpeech, speechSoFar
  - SPASfontManager (1): fontsChanged
  - SPanimations (1): allAnimationsX
  - SPgifManager (1): frameCnt
  - SPpenPapers (1): paperExists
  - SPrecording2 (1): isRecordingMic
  - embintranslation (1): get_selected_language
  - jgTailgating (1): getSpriteFollowPos
  - pmOperatorsExpansion (1): applyReplacers
  - sharkpoolPrinting (1): elementCount
  - shovelColorPicker (1): getPos
  - theshovelcanvaseffects (1): geteffect

## Page access (25)
- **Why not done:** They read the browser or the desktop (window, sensors, touch, clipboard, Steam, storage, video elements). Their answers change outside the engine, they may not exist on Android or in a packaged game, and the test app replaces them with stand-ins, so an inline copy could not be checked against the real thing.
- **What it would need:** A shared page-access layer the engine owns (one entry per device value, like the shared clock and random of section 154) that the extensions and inline code both read, plus a way to test it on each target (Windows, Linux, Mac, Android packager). A large, separate project; the gain per call is small next to the page work most of these do.
- **Blocks:**
  - gaimeriDeviceMotionExtension (11): deviceAccelerationOnAxis, deviceAccelerationMagnitude, deviceAccelerationGravityCurrent, deviceRotationOnAxis, deviceMotionInterval, deviceDirectionOnAxis, deviceDirectionAbs, deviceTiltDirection, deviceMotionIsShakenContinuous, deviceMotionIsShakenSingle, getCalibratedOrientation
  - obviousalexsensing (9): supportsTouches, getMaxTouches, getFingersTouching, isFingerDown, touchingFinger, touchingSpecificFinger, getTouchingFingerID, fingerPosition, getFingerSpeed
  - cubesterWindowControls (7): windowX, windowY, windowW, windowH, isFocused, windowTitle, isFullscreen
  - enderKeysPlusV2 (5): timeMouseDown, whileKeybindTriggered, causeKeybindTriggered, timeKeybindTriggered, listActiveKeybinds
  - steamworks (4): hasSteamworks, getUserInfo, getAchievement, getInstalled
  - webrtc (4): allPeerChannels, isPeerConnected, getData, isChannelOpen
  - xeltallivSimple3D (4): textureFromList, textureFromSize, textureFromLMSVideo, renderTargetInfo
  - HyperSense2SP (3): scrollValue, realMouse, mouseVelocity
  - g1nxIrisText (3): getCharacterStyle, getCharX, getCharY
  - lmsVideo (3): getAttribute, getFrame, getState
  - midi (3): deviceName, deviceManufacturer, deviceChannels
  - navigatorinfo (3): getPreferredReducedMotion, getPreferredContrast, isLocked
  - mobilekeyboard0419 (2): getCursorPosition, getSelectionEnd
  - p7videosharing (2): isSharing, getAspectRatio
  - spritesheeter (2): getFrameBase64, getCurrentFrameBase64
  - videoSensing (2): videoFrame, cameraSize
  - MouseCursor (1): isLocked
  - SPrecording2 (1): averageLoudness
  - SPsoundWaves (1): convertPressedKeyToNote
  - SPspriteEffectsV2 (1): applyVHS
  - clipboard (1): getLastPastedText
  - cst1229zip (1): getFileMeta
  - g1nxLighting (1): renderMode
  - gsaWebsocket (1): isConnected
  - localstorage (1): get

## Patched engine parts or hooks (14)
- **Why not done:** The extension patches engine functions or registers hooks (Pen+, Iris Text, Simple 3D, Particle Engine, Sharktilities, Events Expansion, Turbo Skins, Advanced Control, 3D Math, Color Master, Clipblend, ...). Inline code would run outside those patches, or would have to know about them; a wrong order or a missed patch changes results only in projects using that extension together with others.
- **What it would need:** For each extension, read every patch (`docs/EXTENSION-RISKS.md`), move what the reporter reads into a place the patch also uses, and add an equality test with the extensions that patch the same part loaded together. Pen+ (23) is the largest group; its shader getters read WebGL state and should stay calls.
- **Blocks:**
  - penP (23): isPenDown, getPenHSV, getStampAttribute, getTrianglePointAttribute, RGB2HEX, HSV2RGB, doesIMGexist, getCostumeDataURI, getDimensionOf, getNumberInShader, getVec2InShader, getVec3InShader, getVec4InShader, getMatrixInShader, getCubemapInShader, getArrayNumberInShader, getArrayVec2InShader, getArrayVec3InShader, getArrayVec4InShader, doesCubemapexist, doesRenderTextureExist, getPenPVersion, getTrianglesDrawn
  - g1nxIrisText (8): isTyping, getCharCount, getPlainText, getFinalText, colorMarkup, sizeMarkup, blurMarkup, waitMarkup
  - xeltallivSimple3D (7): allMeshes, meshInfo, readMeasuredText, getFont, matTransformResult, stageSizeWidth, stageSizeHeight
  - SPpartEngine (5): engineAction, emitterExist, emitterPos, defaultTexture, exportEmit
  - SharkPoolSharktilities (5): getText, randomSingleInteger, smoothing2, typeString, shuffleArray
  - pmEventsExpansion (5): isBroadcastReceived, recievedDataReporter, oldValue, focusedTarget, messageName
  - SPturboSkins (4): skinLoaded, allSkinNames, currentSkin, attSkin
  - SPadvControl (3): loopInd, threadArgs, ifElseVal
  - obviousAlexCMath3d (3): getFov, spr3DgetPositionComponent, spr3DgetSize
  - SPcolorMaster (2): hexString, convPen
  - xeltallivclipblend (2): getClipbox, getBlend
  - MouseCursor (1): getCur
  - SPscenes (1): currentScene
  - ShovelUtils (1): brightnessByColor

## Renderer (6)
- **Why not done:** They ask the renderer (touching tests, skins, pen layers, video layer). Renderer answers depend on drawing done earlier in the frame; inlining moves no work, the call is a small part of their time in real projects (the survey measured them with an empty stage).
- **What it would need:** Measure them with real sprites first. Only if the call is still most of the time: a shared definition that calls the same renderer method (`runtime.renderer.<method>`), checked with the equality test and the page test.
- **Blocks:**
  - HyperSense2SP (1): spriteTouchingClone
  - SPlayering (1): getOwner
  - SPpenPapers (1): paperVisibe
  - lmsVideo (1): getCurrentVideo
  - lmsclonesplus (1): touchingMainSprite
  - videoSensing (1): videoOn

## Small, but left out on purpose (Session 362) (10)
- **Why not done:** They looked small in the survey, but their code reads more than its inputs: Sprite Effects' SVG helpers (`applyTransforms`, a large SVG rewrite) and the distortion table; Resolution's edge positions (some menu options ignore one input, so inline code would drop that input's evaluation); Sound Expanded loop/attribute and Clones+ "thing of clone" (the extension's own methods `_getSoundIndex` / `getCloneFromVariable`); Clones+ "thing of main sprite" (its helper is shared with "thing of clone"); Font Manager "font detail" (menu, asset encoding); Files Expanded size (module helper `formatFileSize`); Text to Speech "is speaking" and Camera "is video on" (state kept inside the extension file); Perlin noise (a noise library with its own tables); Text "split" (a cache kept between calls).
- **What it would need:** For each: move the helper or state into the shared definitions file and have the extension use it from there (so there is one copy), then a definition like the others in `ext-plain.js` / `ext-pure.js`. Resolution's edge positions need inline code that still works out every input (a helper taking all three). Perlin noise and split: the library or cache moved into shared code with the same state for both modes.
- **Blocks:**
  - SPspriteEffectsV2 (5): distortionPreset, setXY, setDIR, setSCALE, setSKEW
  - dogeiscutResolution (2): stageEdgePositionX, stageEdgePositionY
  - lmsSoundExpanded (2): isLooping, attributeOfSound
  - lmsclonesplus (2): getThingOfClone, getThingOfMainSprite
  - SPASfontManager (1): fontDetail
  - filesExpanded (1): findFileSize
  - pmTextToSpeech (1): isSpeaking
  - randomutils (1): perlinNoise
  - strings (1): split
  - videoSensing (1): isVideoOn

## Large (3)
- **Why not done:** Long methods (case conversions, SVG view box, graph drawing): the call is a small part once the code is copied, and a long copy is hard to keep equal.
- **What it would need:** Not worth it. If ever: one shared helper used by both the extension and the compiler, as for the others.
- **Blocks:**
  - strings (2): isCase, toCase
  - SPspriteEffectsV2 (1): expandViewBox
  - nonameawagraph (1): graph

## No source found by the survey (4)
- **Why not done:** Their method is made in a way the survey's source reader does not follow (Proto's label and placeholder reporters are made at load; Camera and Music are built-in blocks of the VM; Controls Expansion's broadcast argument).
- **What it would need:** Read each by hand. Proto's 4 are empty reporters (no work at all): they could become a constant, if the compiler knew that; Camera "y position" / "current camera" and Music "tempo" are built-in blocks that could get core inline code like the Motion blocks (section 292).
- **Blocks:**
  - jwProto (4): labelReporter, labelBoolean, placeholderReporter, placeholderBoolean
  - pmCamera (2): yPosition, getCurrentCamera
  - music (1): getTempo
  - pmControlsExpansion (1): asNewBroadcastArgBlock

