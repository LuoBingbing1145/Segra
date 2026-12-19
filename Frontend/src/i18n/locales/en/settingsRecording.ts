/** Settings - Recording: capture modes, hotkeys, video, audio devices, and webcam. */
export const settingsRecording = {
  // General
  'settingsRecording.appliesToNextRecording': '(applies to next recording)',

  // Capture mode
  'settingsRecording.capture.title': 'Capture Mode',
  'settingsRecording.capture.session.title': 'Session Recording',
  'settingsRecording.capture.session.description':
    'Records each game from launch to close as one video.',
  'settingsRecording.capture.session.usage': 'Uses disk space.',
  'settingsRecording.capture.buffer.title': 'Replay Buffer',
  'settingsRecording.capture.buffer.description':
    'Keeps the last {bufferLength} of gameplay in memory so you can save it as a clip.',
  'settingsRecording.capture.buffer.usage': 'Uses RAM.',
  'settingsRecording.capture.hybrid.title': 'Hybrid (Session + Buffer)',
  'settingsRecording.capture.hybrid.description':
    'Records each game as one video and lets you save the last {bufferLength} as a clip.',
  'settingsRecording.capture.hybrid.usage': 'Uses RAM and disk space.',
  'settingsRecording.capture.alwaysOn.title': 'Always-on Replay Buffer',
  'settingsRecording.capture.alwaysOn.description':
    'Keeps a replay buffer of your display running when no game is recording. Press {hotkey} to save the last {bufferLength} as a clip.',
  'settingsRecording.capture.saveHotkeyFallback': 'the Save Replay Buffer hotkey',
  'settingsRecording.capture.discard.title': 'Discard Sessions Without Bookmarks',
  'settingsRecording.capture.discard.description':
    "Deletes a session recording when it ends unless you added a bookmark with the hotkey. Kills and other automatic bookmarks don't count.",
  'settingsRecording.capture.split.title': 'Split Sessions Into Matches',
  'settingsRecording.capture.split.description':
    'Saves each match as its own session and deletes the time in menus between matches.',
  'settingsRecording.capture.split.worksIn': ' Works in {games}.',
  'settingsRecording.capture.duration.seconds': '{seconds} sec',
  'settingsRecording.capture.duration.minutes': '{minutes} min',
  'settingsRecording.capture.duration.minutesSeconds': '{minutes} min {seconds} sec',

  // Hotkeys
  'settingsRecording.hotkeys.title': 'Hotkeys',
  'settingsRecording.hotkeys.action.createBookmark': 'Create Bookmark',
  'settingsRecording.hotkeys.action.saveReplayBuffer': 'Save Replay Buffer',
  'settingsRecording.hotkeys.action.toggleRecording': 'Start / Stop Recording',
  'settingsRecording.hotkeys.action.togglePreview': 'Toggle Recording Preview',
  'settingsRecording.hotkeys.action.toggleRecordingHint':
    'Records the focused game, or your display if no game is focused. Stops any active recording.',
  'settingsRecording.hotkeys.pressKeys': 'Press Keys...',
  'settingsRecording.hotkeys.waitingForKeys': '{keys} + ...',
  'settingsRecording.hotkeys.unknownKey': 'Key({code})',

  // Video
  'settingsRecording.video.title': 'Video Settings',
  'settingsRecording.video.integratedGpu': 'Integrated GPU',
  'settingsRecording.video.secondaryGpu': 'Secondary GPU',
  'settingsRecording.video.secondaryGpuTooltip': 'Runs on a different GPU than your main one',
  'settingsRecording.video.screen': 'Screen',
  'settingsRecording.video.pickedInScreenShareDialog': 'Picked in screen-share dialog',
  'settingsRecording.video.asksOnNextRecording': 'Asks on next recording',
  'settingsRecording.video.changeScreen': 'Change screen',
  'settingsRecording.video.screenUsage':
    'Used for manual recordings and the always-on replay buffer.',
  'settingsRecording.video.monitorSelection': 'Monitor Selection',
  'settingsRecording.video.automatic': 'Automatic',
  'settingsRecording.video.primaryDisplay': ' (Primary)',
  'settingsRecording.video.displayWithIndex': '{name} ({index})',
  'settingsRecording.video.preset.low': 'Low Quality',
  'settingsRecording.video.preset.standard': 'Standard',
  'settingsRecording.video.preset.high': 'High Quality',
  'settingsRecording.video.preset.custom': 'Custom',
  'settingsRecording.video.preset.customHint': 'Manual config',
  'settingsRecording.video.bufferDuration': 'Buffer Duration',
  'settingsRecording.video.secondsUnit': 'sec',
  'settingsRecording.video.bufferMaxSize': 'Buffer Maximum Size',
  'settingsRecording.video.clearAfterSave.title': 'Clear Buffer After Saving',
  'settingsRecording.video.clearAfterSave.description':
    'Each saved clip only contains footage since the last save. Turn off to always save the full buffer duration.',
  'settingsRecording.video.resolution': 'Resolution',
  'settingsRecording.video.frameRate': 'Frame Rate',
  'settingsRecording.video.rateControl': 'Rate Control',
  'settingsRecording.video.rateControl.cbr': 'CBR (Constant Bitrate)',
  'settingsRecording.video.rateControl.vbr': 'VBR (Variable Bitrate)',
  'settingsRecording.video.rateControl.crf': 'CRF (Constant Rate Factor)',
  'settingsRecording.video.rateControl.cqp': 'CQP (Constant Quantization Parameter)',
  'settingsRecording.video.bitrate': 'Bitrate',
  'settingsRecording.video.minBitrate': 'Minimum Bitrate',
  'settingsRecording.video.maxBitrate': 'Maximum Bitrate',
  'settingsRecording.video.crfValue': 'CRF Value',
  'settingsRecording.video.cqLevel': 'CQ Level',
  'settingsRecording.video.encoder': 'Video Encoder',
  'settingsRecording.video.encoder.softwareX264': 'Software x264',
  'settingsRecording.video.encoder.softwareOpenH264': 'Software OpenH264',
  'settingsRecording.video.codec': 'Codec',
  'settingsRecording.video.stretch.title': 'Stretch 4:3 to 16:9',
  'settingsRecording.video.stretch.description':
    'Games running at a 4:3 resolution fill the whole video instead of getting black bars.',
  'settingsRecording.video.hdr.title': 'Record in HDR',
  'settingsRecording.video.hdr.description':
    'Keeps HDR brightness and color, but videos can look washed out on screens without HDR. When off, HDR is converted to SDR.',
  'settingsRecording.video.gpuPriority.title': 'Realtime GPU Priority',
  'settingsRecording.video.gpuPriority.description':
    'Keeps recordings smooth in GPU-heavy games. When off, the game gets a few more FPS but recordings can stutter.',

  // Audio devices
  'settingsRecording.audio.title': 'Audio',
  'settingsRecording.audio.defaultDevice': 'Default Device',
  'settingsRecording.audio.defaultSuffix': ' (Default)',
  'settingsRecording.audio.noiseSuppression': 'Noise Suppression',
  'settingsRecording.audio.mono': 'Mono',
  'settingsRecording.audio.fullMixOnlyTooltip': 'This source will be included in the Full Mix only',
  'settingsRecording.audio.sourceUnavailable': 'This source is unavailable',
  'settingsRecording.audio.inputDevices': 'Input Devices',
  'settingsRecording.audio.outputDevices': 'Output Devices',
  'settingsRecording.audio.whatToRecord': 'What to Record',
  'settingsRecording.audio.mode.everything': 'Everything',
  'settingsRecording.audio.mode.everythingDescription':
    'All sound from the selected output devices, including music and voice chat.',
  'settingsRecording.audio.mode.gameOnly': 'Game Only',
  'settingsRecording.audio.mode.gameOnlyDescription': "Only the game's own sound.",
  'settingsRecording.audio.mode.gameAndVoiceChat': 'Game and Voice Chat',
  'settingsRecording.audio.mode.gameAndVoiceChatDescription':
    'The game plus Discord and TeamSpeak.',
  'settingsRecording.audio.appAudio': 'App Audio',
  'settingsRecording.audio.appAudioDescription':
    "Records these apps together with the game's audio, each on its own track when Separate Audio Tracks is on. Display recordings already include all desktop audio, so apps are not added there.",
  'settingsRecording.audio.removeApp': 'Remove {app}',
  'settingsRecording.audio.addApp': 'Add App',
  'settingsRecording.audio.noOtherApps': 'No other apps running',
  'settingsRecording.audio.loading': 'Loading...',
  'settingsRecording.audio.separateTracks.title': 'Separate Audio Tracks',
  'settingsRecording.audio.separateTracks.description':
    'Saves each audio source as its own track, next to the full mix.',
  'settingsRecording.audio.trackLimitWarning':
    'You have selected more than {max} audio sources. Only the first {max} will be saved as separate audio tracks. Any additional sources will be recorded in the Full Mix only.',
  'settingsRecording.audio.dismissTrackLimitWarning': 'Dismiss track limit warning',

  // Webcam
  'settingsRecording.webcam.title': 'Webcam',
  'settingsRecording.webcam.record': 'Record Webcam',
  'settingsRecording.webcam.beta': 'BETA',
  'settingsRecording.webcam.description':
    'Records your camera as a separate layer. Move, resize or hide it in the editor, and clips include it while it is shown.',
  'settingsRecording.webcam.camera': 'Camera',
  'settingsRecording.webcam.disconnectedCamera': 'Disconnected camera',
  'settingsRecording.webcam.noCameras': 'No cameras found',
  'settingsRecording.webcam.selectCamera': 'Select a camera',

  // Input group warning
  'settingsRecording.inputGroup.message':
    'Hotkeys only work while a game is focused. To use them everywhere, run {command} in a terminal, then log out and back in.',
  'settingsRecording.inputGroup.copy': 'Copy',
  'settingsRecording.inputGroup.copied': 'Copied',

  // Hotkey broker warning
  'settingsRecording.hotkeyBroker.outdated':
    'The helper for hotkeys over games running as administrator is out of date. Updating it needs administrator permission.',
  'settingsRecording.hotkeyBroker.missing':
    'Hotkeys do not reach games that run as administrator. Installing the helper fixes this and needs administrator permission.',
  'settingsRecording.hotkeyBroker.update': 'Update',
  'settingsRecording.hotkeyBroker.install': 'Install',

  // Pending settings notice
  'settingsRecording.pendingBanner.message':
    'Some changes will apply from the next recording. The current recording keeps the settings it started with.',

  // Shared dropdown
  'settingsRecording.dropdown.placeholder': 'Select',
} as const;
