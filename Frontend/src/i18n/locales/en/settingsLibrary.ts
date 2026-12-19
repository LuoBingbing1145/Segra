/** Settings - Clips & Storage: clip export, highlights, storage locations, and automatic cleanup. */
export const settingsLibrary = {
  // Clip settings
  'settingsLibrary.clip.heading': 'Clip Settings',
  'settingsLibrary.clip.card.low.title': 'Low Quality',
  'settingsLibrary.clip.card.low.detail': 'Fast • 30fps',
  'settingsLibrary.clip.card.standard.title': 'Standard',
  'settingsLibrary.clip.card.standard.detail': 'Balanced • 60fps',
  'settingsLibrary.clip.card.high.title': 'High Quality',
  'settingsLibrary.clip.card.high.detail': 'Quality • 60fps',
  'settingsLibrary.clip.card.custom.title': 'Custom',
  'settingsLibrary.clip.card.custom.detail': 'Manual config',
  'settingsLibrary.clip.encoder': 'Encoder',
  'settingsLibrary.clip.quality': 'Quality',
  'settingsLibrary.clip.codec': 'Codec',
  'settingsLibrary.clip.frameRate': 'Frame Rate',
  'settingsLibrary.clip.frameRate.original': 'Original FPS',
  'settingsLibrary.clip.audioQuality': 'Audio Quality',
  'settingsLibrary.clip.preset': 'Preset',
  'settingsLibrary.clip.qualityOption': '{value} ({level})',
  'settingsLibrary.clip.qualityLevel.highest': 'Highest Quality',
  'settingsLibrary.clip.qualityLevel.high': 'High Quality',
  'settingsLibrary.clip.qualityLevel.normal': 'Normal Quality',
  'settingsLibrary.clip.qualityLevel.low': 'Low Quality',
  'settingsLibrary.clip.qualityLevel.lowest': 'Lowest Quality',
  'settingsLibrary.clip.preset.ultrafast': 'Ultrafast',
  'settingsLibrary.clip.preset.superfast': 'Superfast',
  'settingsLibrary.clip.preset.veryfast': 'Veryfast',
  'settingsLibrary.clip.preset.faster': 'Faster',
  'settingsLibrary.clip.preset.fast': 'Fast',
  'settingsLibrary.clip.preset.medium': 'Medium',
  'settingsLibrary.clip.preset.slow': 'Slow',
  'settingsLibrary.clip.preset.slower': 'Slower',
  'settingsLibrary.clip.preset.veryslow': 'Veryslow',
  'settingsLibrary.clip.nvencPreset.p1': 'P1 (Fastest)',
  'settingsLibrary.clip.nvencPreset.p4': 'P4 (Balanced)',
  'settingsLibrary.clip.nvencPreset.p7': 'P7 (Slowest/Best Quality)',
  'settingsLibrary.clip.amdPreset.quality': 'Quality',
  'settingsLibrary.clip.amdPreset.transcoding': 'Transcoding (Balanced)',
  'settingsLibrary.clip.amdPreset.lowLatency': 'Low Latency (Fast)',
  'settingsLibrary.clip.amdPreset.ultraLowLatency': 'Ultra Low Latency (Fastest)',
  'settingsLibrary.clip.audioBitrate.96k': '96 kbps (Low)',
  'settingsLibrary.clip.audioBitrate.128k': '128 kbps (Medium)',
  'settingsLibrary.clip.audioBitrate.192k': '192 kbps (High)',
  'settingsLibrary.clip.audioBitrate.256k': '256 kbps (Very High)',
  'settingsLibrary.clip.audioBitrate.320k': '320 kbps (Insane)',
  'settingsLibrary.clip.keepAudioTracksSeparated': 'Keep Audio Tracks Separated',
  'settingsLibrary.clip.keepAudioTracksSeparated.description':
    'Clips keep each audio source on its own track instead of only the full mix.',

  // Highlights settings
  'settingsLibrary.highlights.title': 'Highlights',
  'settingsLibrary.highlights.enable': 'Enable Highlights',
  'settingsLibrary.highlights.enable.description':
    'Adds Create Highlight to full sessions, which joins your kills and goals into one video.',
  'settingsLibrary.highlights.autoGenerate': 'Auto-Generate Highlights After Recording',
  'settingsLibrary.highlights.autoGenerate.description':
    'Creates the highlight automatically when a recording with kills or goals ends.',
  'settingsLibrary.highlights.before': 'Before Highlight',
  'settingsLibrary.highlights.after': 'After Highlight',
  'settingsLibrary.highlights.seconds': 'sec',

  // Storage settings
  'settingsLibrary.storage.title': 'Storage Settings',
  'settingsLibrary.storage.recordingPath': 'Recording Path',
  'settingsLibrary.storage.recordingPath.placeholder': 'Enter or select folder path',
  'settingsLibrary.storage.cachePath': 'Cache Path',
  'settingsLibrary.storage.cachePath.placeholder': 'Enter or select folder for metadata',
  'settingsLibrary.storage.browse': 'Browse',
  'settingsLibrary.storage.limit': 'Storage Limit',
  'settingsLibrary.storage.limit.placeholder': 'Set maximum storage in GB',
  'settingsLibrary.storage.unlimited': 'Unlimited',
  'settingsLibrary.storage.noLimit': 'No limit',
  'settingsLibrary.storage.description.unlimited':
    'Nothing is deleted to free up space. Recording stops when the drive is almost full.',
  'settingsLibrary.storage.description.limited':
    'Older sessions and replay buffers are deleted to stay under the limit.',
  'settingsLibrary.storage.gameFolders.title': 'Save Recordings in Game Folders',
  'settingsLibrary.storage.gameFolders.description':
    'Puts each recording in a folder named after the game. Changing this moves your existing recordings.',
  'settingsLibrary.storage.excludeClips.title': 'Exclude Clips and Highlights From Storage Limit',
  'settingsLibrary.storage.excludeClips.description':
    'Clips and highlights are never deleted to free up space. When on, only sessions and replay buffers count toward the limit.',
  'settingsLibrary.storage.deleteOriginal.title': 'Delete Original After Compression',
  'settingsLibrary.storage.deleteOriginal.description':
    'Removes the full-size video once its compressed copy is saved.',
  'settingsLibrary.storage.moveVideosTitle': 'Move videos to recording path',
  'settingsLibrary.storage.moveVideosConfirm': 'Move Videos',
  'settingsLibrary.storage.cancel': 'Cancel',
  'settingsLibrary.storage.limitWarning.title': 'Storage Limit Warning',
  'settingsLibrary.storage.limitWarning.description':
    'The storage limit ({limitGb} GB) is lower than your current folder size ({currentSizeGb} GB).\n\nThis will cause older recordings to be automatically deleted to free up space.\n\nAre you sure you want to continue?',
  'settingsLibrary.storage.limitWarning.confirm': 'Apply Limit',
  'settingsLibrary.storage.outside':
    '{count} video(s) ({sizeGb} GB) stored outside your recording path',
  'settingsLibrary.storage.outside.description':
    'Move them into your recording path to keep all your content in one place.',
  'settingsLibrary.storage.moving': 'Moving...',
  'settingsLibrary.storage.moveToRecordingPath': 'Move to Recording Path',

  // Auto-delete
  'settingsLibrary.autoDelete.dialog.title': 'Delete Old Videos',
  'settingsLibrary.autoDelete.noun.clip': 'clip',
  'settingsLibrary.autoDelete.noun.highlight': 'highlight',
  'settingsLibrary.autoDelete.noun.video': 'video',
  'settingsLibrary.autoDelete.noun.clipsAndHighlights': 'clips and highlights',
  'settingsLibrary.autoDelete.dialog.description':
    '{count} {noun} ({size}) exceeded the {days}-day limit and will be deleted now.\n\nAre you sure you want to continue?',
  'settingsLibrary.autoDelete.dialog.deleteClip': 'Delete Clip',
  'settingsLibrary.autoDelete.dialog.deleteHighlight': 'Delete Highlight',
  'settingsLibrary.autoDelete.dialog.deleteVideo': 'Delete Video',
  'settingsLibrary.autoDelete.dialog.deleteCount': 'Delete {count} Videos',
  'settingsLibrary.autoDelete.cancel': 'Cancel',
  'settingsLibrary.autoDelete.field.label': 'Delete Videos After',
  'settingsLibrary.autoDelete.field.placeholder.days': 'Set age in days',
  'settingsLibrary.autoDelete.field.placeholder.never': 'Never',
  'settingsLibrary.autoDelete.unit.day': 'day(s)',
  'settingsLibrary.autoDelete.never': 'Never',
  'settingsLibrary.autoDelete.description.never':
    'Videos are kept until you delete them or the storage limit is reached.',
  'settingsLibrary.autoDelete.description.withClips':
    'Videos older than this are deleted. Imported videos are kept.',
  'settingsLibrary.autoDelete.description.sessionsOnly':
    'Sessions and replay buffers older than this are deleted.',
  'settingsLibrary.autoDelete.clipsToggle.title': 'Delete Old Clips and Highlights',
  'settingsLibrary.autoDelete.clipsToggle.description':
    'Also deletes clips and highlights once they are older than the Delete Videos After age.',

  // Storage usage bar
  'settingsLibrary.storageUsage.type.session': 'Sessions',
  'settingsLibrary.storageUsage.type.buffer': 'Buffers',
  'settingsLibrary.storageUsage.type.clip': 'Clips',
  'settingsLibrary.storageUsage.type.highlight': 'Highlights',
  'settingsLibrary.storageUsage.other': 'Other',
  'settingsLibrary.storageUsage.title': 'Storage Usage',
  'settingsLibrary.storageUsage.used': '{used} GB used',
  'settingsLibrary.storageUsage.usedOfLimit': '{used} GB of {limit} GB limit',
  'settingsLibrary.storageUsage.noLimit': 'No limit',
  'settingsLibrary.storageUsage.overLimit': '{percent}% over limit',
  'settingsLibrary.storageUsage.aria.usedNoLimit': '{used} GB used, no storage limit',
  'settingsLibrary.storageUsage.aria.usedOfLimit': '{used} GB used of a {limit} GB limit',
  'settingsLibrary.storageUsage.notCounted': ' (not counted)',
  'settingsLibrary.storageUsage.freeOnDrive': 'Free on drive',
  'settingsLibrary.storageUsage.freeInLimit': 'Free in limit',
  'settingsLibrary.storageUsage.drive': 'Drive {letter}:',
  'settingsLibrary.storageUsage.disk': 'Disk',
  'settingsLibrary.storageUsage.driveUsage': '{drive} {used} GB used of {total} GB',
  'settingsLibrary.storageUsage.checkingDrive': 'Checking drive space...',
  'settingsLibrary.storageUsage.driveFree': '{free} GB free',

  // HEVC Video Extension prompt
  'settingsLibrary.hevc.restart': 'Restart',
  'settingsLibrary.hevc.installing': 'Installing',
  'settingsLibrary.hevc.install': 'Install',
  'settingsLibrary.hevc.player.restartToPlay': 'Restart Segra to play this video',
  'settingsLibrary.hevc.player.cantPlay': "This video can't play",
  'settingsLibrary.hevc.installed': 'The HEVC Video Extension is installed.',
  'settingsLibrary.hevc.player.needs': "It's H.265, which needs Microsoft's HEVC Video Extension.",
  'settingsLibrary.hevc.banner.installed':
    'The HEVC Video Extension is installed. Restart Segra to play H.265 videos.',
  'settingsLibrary.hevc.banner.needs':
    "H.265 videos need Microsoft's HEVC Video Extension to play in Segra.",
} as const;
