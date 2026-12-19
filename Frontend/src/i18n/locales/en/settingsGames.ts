/** Settings - Games: game detection, game integrations and custom games. */
export const settingsGames = {
  // Game detection
  'settingsGames.detection.title': 'Game Recording & Overrides',
  'settingsGames.detection.description':
    "Games you record show up here automatically. Pick one to change its recording settings or whether it gets recorded. Add a game below only if Segra doesn't record it on its own.",
  'settingsGames.detection.autoRecord': 'Auto-Record Games',
  'settingsGames.detection.autoRecordDesc':
    'Automatically start recording when a game launches. Games set to Always and manual recordings are unaffected.',
  'settingsGames.detection.addGame': 'Add a Game',
  'settingsGames.detection.searchPlaceholder': 'Search for a game to record...',
  'settingsGames.detection.addCustom': 'Add Custom Game',
  'settingsGames.detection.noCatalogMatch': 'No matching game in the catalog.',
  'settingsGames.detection.empty':
    'No games yet. Games you record show up here, or search for one above.',
  'settingsGames.detection.removeConfirmTitle': 'Remove game settings?',
  'settingsGames.detection.removeConfirmDesc':
    'Remove {name} and all of its recording overrides? Existing recordings will not be deleted.',
  'settingsGames.detection.removeConfirmAction': 'Remove',
  'settingsGames.gameCard.removeAria': 'Remove {name}',
  // Override summary
  'settingsGames.overrides.default': 'Default settings',
  'settingsGames.overrides.notRecorded': 'Not recorded',
  'settingsGames.overrides.more': '+{count} more',
  'settingsGames.overrides.count': '{count} override(s)',
  // Auto-record options
  'settingsGames.record.auto': 'Auto',
  'settingsGames.record.autoDesc': 'Follows Auto-Record Games',
  'settingsGames.record.always': 'Always',
  'settingsGames.record.alwaysDesc': 'Even when Auto-Record is off',
  'settingsGames.record.never': 'Never',
  'settingsGames.record.neverDesc': 'Only when started manually',
  // Recording modes
  'settingsGames.mode.hybrid': 'Hybrid',
  'settingsGames.mode.session': 'Session',
  'settingsGames.mode.buffer': 'Replay Buffer',
  // Quality presets
  'settingsGames.preset.manualConfig': 'Manual config',
  // Game details panel
  'settingsGames.panel.executables': '{count} executables',
  'settingsGames.panel.automaticRecording': 'Automatic Recording',
  'settingsGames.panel.autoDesc':
    'Whether Segra starts recording when this game launches. Auto-Record Games is currently {status}.',
  'settingsGames.panel.statusOn': 'on',
  'settingsGames.panel.statusOff': 'off',
  'settingsGames.panel.recordingQuality': 'Recording Quality',
  'settingsGames.panel.recordingQualityDesc':
    'Override resolution, frame rate and bitrate for this game.',
  'settingsGames.panel.recordingMode': 'Recording Mode',
  'settingsGames.panel.recordingModeDesc':
    'Override whether this game records a full session, a replay buffer, or both.',
  'settingsGames.panel.bufferDuration': 'Buffer Duration',
  'settingsGames.panel.bufferMaxSize': 'Buffer Maximum Size',
  'settingsGames.unit.seconds': 'sec',
  'settingsGames.panel.discardTitle': 'Discard Sessions Without Bookmarks',
  'settingsGames.panel.discardDesc':
    'Override whether sessions of this game are discarded when they have no manual bookmarks.',
  'settingsGames.panel.discardCheckbox': 'Discard Session Recordings Without Manual Bookmarks',
  'settingsGames.panel.hdrTitle': 'HDR Recording',
  'settingsGames.panel.hdrDesc':
    'Override whether HDR recording is enabled for this game (e.g. disable it for games where HDR injection tools break capture).',
  'settingsGames.panel.hdrCheckbox': 'Record in HDR when the display supports it',
  'settingsGames.panel.volumeTitle': 'Recording Volume',
  'settingsGames.panel.volumeDesc':
    'Override the captured game/system audio volume for this game, without changing your own in-game or Windows volume.',
  'settingsGames.panel.paddingTitle': 'Highlight Padding',
  'settingsGames.panel.paddingDesc':
    'Override how many seconds are kept before and after each highlight moment in this game.',
  'settingsGames.panel.paddingBefore': 'Before Highlight',
  'settingsGames.panel.paddingAfter': 'After Highlight',
  // Quality override editor
  'settingsGames.quality.presetLow': 'Low Quality',
  'settingsGames.quality.presetStandard': 'Standard',
  'settingsGames.quality.presetHigh': 'High Quality',
  'settingsGames.quality.presetCustom': 'Custom',
  'settingsGames.quality.resolution': 'Resolution',
  'settingsGames.quality.frameRate': 'Frame Rate',
  'settingsGames.quality.rateControl': 'Rate Control',
  'settingsGames.quality.rateControlCbr': 'CBR (Constant Bitrate)',
  'settingsGames.quality.rateControlVbr': 'VBR (Variable Bitrate)',
  'settingsGames.quality.rateControlCrf': 'CRF (Constant Rate Factor)',
  'settingsGames.quality.rateControlCqp': 'CQP (Constant Quantization Parameter)',
  'settingsGames.quality.bitrate': 'Bitrate',
  'settingsGames.quality.minBitrate': 'Minimum Bitrate',
  'settingsGames.quality.maxBitrate': 'Maximum Bitrate',
  'settingsGames.quality.crfValue': 'CRF Value',
  'settingsGames.quality.cqLevel': 'CQ Level',
  'settingsGames.quality.videoEncoder': 'Video Encoder',
  'settingsGames.quality.codec': 'Codec',
  // Game integrations
  'settingsGames.integrations.title': 'Game Integrations',
  'settingsGames.integrations.pending': '(applies to next recording)',
  'settingsGames.integrations.description':
    'Enable automatic event detection for supported games. When enabled, Segra will automatically bookmark kills, goals, and other events during gameplay.',
  'settingsGames.integrations.beta': 'Beta',
  'settingsGames.integrations.overwatchBetaNote':
    'Kills and assists only work with color\u00a0blind mode off.',
  // Custom games
  'settingsGames.customGame.removeExeTitle': 'Remove executable?',
  'settingsGames.customGame.removeExeDesc': 'Remove this executable from the custom game?',
  'settingsGames.customGame.removeAction': 'Remove',
  'settingsGames.customGame.runningApps': 'Running apps',
  'settingsGames.customGame.refresh': 'Refresh',
  'settingsGames.customGame.noRunningApps': 'No apps running. Start the game, then press Refresh.',
  'settingsGames.customGame.loading': 'Loading...',
  'settingsGames.customGame.or': 'or',
  'settingsGames.customGame.selecting': 'Selecting...',
  'settingsGames.customGame.browseExe': 'Browse for .exe',
  'settingsGames.customGame.title': 'Add Custom Game',
  'settingsGames.customGame.description':
    "For games Segra doesn't detect on its own. It records the game whenever one of these executables runs.",
  'settingsGames.customGame.nameLabel': 'Game Name',
  'settingsGames.customGame.namePlaceholder': 'Enter game name...',
  'settingsGames.customGame.catalogMatch':
    "Matches {name} in Segra's game list, so it gets that game's icon and cover.",
  'settingsGames.customGame.executables': 'Executables',
  'settingsGames.customGame.removeExeAria': 'Remove {name}',
  'settingsGames.customGame.addAnotherExe': 'Add another executable',
  'settingsGames.customGame.addGame': 'Add Game',
  // Discord status preview
  'settingsGames.discordPreview.playing': 'Playing',
  'settingsGames.discordPreview.clipping': 'Clipping',
  'settingsGames.discordPreview.recording': 'Recording',
  'settingsGames.discordPreview.withSegra': '{game} with Segra',
  // Discord presence prompt
  'settingsGames.discordPrompt.title': 'Discord Rich Presence',
  'settingsGames.discordPrompt.keepDisabled': 'Keep Disabled',
  'settingsGames.discordPrompt.description':
    'Segra can now show the game you are recording on your Discord profile. It is one way to support Segra, since friends who see it can find the app.',
  'settingsGames.discordPrompt.settingsHint':
    'You can change this later in Settings, under Preferences.',
  'settingsGames.discordPrompt.enable': 'Enable',
  // Webcam overlay and toggle
  'settingsGames.webcam.dragToMove': 'Webcam, drag to move',
  'settingsGames.webcam.resize': 'Resize webcam',
  'settingsGames.webcam.show': 'Show webcam',
  'settingsGames.webcam.hide': 'Hide webcam',
} as const;
