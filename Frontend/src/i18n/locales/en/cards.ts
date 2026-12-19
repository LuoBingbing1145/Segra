/** 侧栏状态卡片、上传/导入/剪辑/更新进度、迁移界面、恢复弹窗与合并对话框。 */
export const cards = {
  // RecordingCard：录制状态卡片、捕获方式提示与显示器下拉框。
  'cards.recording.captureGame': 'Game capture (using game hook)',
  'cards.recording.captureWindow': 'Window capture (game hook unavailable)',
  'cards.recording.captureDisplay': 'Display capture (not using game hook)',
  'cards.recording.monitorLabelDuplicate': '{name} ({index}){primary}',
  'cards.recording.monitorLabel': '{name}{primary}',
  'cards.recording.monitorPrimaryTag': ' (Primary)',
  'cards.recording.recording': 'Recording',
  'cards.recording.addToBlockList': 'Add to Block List',

  // ClippingCard：剪辑/合并进度卡片。
  'cards.clipping.cancelClip': 'Cancel clip',
  'cards.clipping.mergeFailed': 'Merge Failed',
  'cards.clipping.merging': 'Merging',
  'cards.clipping.clipFailed': 'Clip Failed',
  'cards.clipping.creatingClip': 'Creating Clip',
  'cards.clipping.unknownError': 'Unknown error',

  // UploadCard：上传进度卡片。
  'cards.upload.uploadingProgress': 'Uploading {progress}%',
  'cards.upload.processing': 'Processing',
  'cards.upload.complete': 'Upload Complete',
  'cards.upload.failed': 'Upload Failed',
  'cards.upload.uploading': 'Uploading...',
  'cards.upload.cancel': 'Cancel upload',

  // UploadModal：上传到 Segra.tv 的弹窗。
  'cards.uploadModal.title': 'Upload to Segra.tv',
  'cards.uploadModal.close': 'Close',
  'cards.uploadModal.signInHint': 'Sign in to Segra.tv to upload clips and share them with a link.',
  'cards.uploadModal.titleLabel': 'Title',
  'cards.uploadModal.titlePlaceholder': 'Enter a title',
  'cards.uploadModal.titleRequired': 'Title is required',
  'cards.uploadModal.descriptionLabel': 'Description',
  'cards.uploadModal.descriptionPlaceholder': 'Add a description',
  'cards.uploadModal.visibilityLabel': 'Visibility',
  'cards.uploadModal.public': 'Public',
  'cards.uploadModal.unlisted': 'Unlisted',
  'cards.uploadModal.openInBrowser': 'Open in Browser',
  'cards.uploadModal.signInToUpload': 'Sign In to Upload',
  'cards.uploadModal.upload': 'Upload',

  // ImportCard：导入/恢复进度卡片。
  'cards.import.recovering': 'Recovering',
  'cards.import.importingOf': 'Importing {current} of {total}',
  'cards.import.recoveryComplete': 'Recovery Complete',
  'cards.import.importComplete': 'Import Complete',
  'cards.import.importError': 'Import Error',
  'cards.import.importing': 'Importing...',

  // LiveSessionCard：正在录制的场次卡片。
  'cards.live.thumbnailAlt': 'thumbnail',
  'cards.live.opening': 'Opening...',

  // UpdateCard：侧栏更新提醒卡片。
  'cards.update.inProgress': 'Update in Progress',
  'cards.update.available': 'Update Available',
  'cards.update.version': 'Version {version}',
  'cards.update.dismiss': 'Dismiss update notification',
  'cards.update.installNow': 'Install Now',
  'cards.update.releaseNotes': 'Release Notes',

  // ContentMigrationCard：内容移动进度卡片。
  'cards.migrationCard.cancelling': 'Cancelling...',
  'cards.migrationCard.movingOf': 'Moving {current} of {total}',
  'cards.migrationCard.cancelled': 'Move Cancelled',
  'cards.migrationCard.complete': 'Move Complete',
  'cards.migrationCard.error': 'Move Error',
  'cards.migrationCard.moving': 'Moving...',
  'cards.migrationCard.cancel': 'Cancel move',

  // MigrationFlow：选择内容迁移目标时的路径示意。
  'cards.migrationFlow.summary': 'Move {count} video(s) ({size} GB) to your recording path.',
  'cards.migrationFlow.from': 'From',
  'cards.migrationFlow.to': 'To',

  // MigrationOverlay：版本升级时的全屏迁移提示。
  'cards.migrationOverlay.title': 'Updating Segra',
  'cards.migrationOverlay.description': 'Preparing your content for the new version.',
  'cards.migrationOverlay.step': 'Step {step} of {stepCount}',
  'cards.migrationOverlay.progress': '{current} of {total} {unit}',

  // UnavailableDeviceCard：音频设备不可用提醒。
  'cards.unavailableDevice.message': 'Some selected audio devices are unavailable',

  // CloudBadge：需要联网的提示。
  'cards.cloudBadge.usesInternet': 'Uses internet',

  // RecoveryModal：崩溃录像文件恢复弹窗。
  'cards.recovery.deleteConfirmTitle': 'Delete recovered file?',
  'cards.recovery.deleteConfirmBefore': 'Are you sure you want to permanently delete ',
  'cards.recovery.deleteConfirmAfter': '?',
  'cards.recovery.deleteConfirmIrreversible': 'This action cannot be undone.',
  'cards.recovery.delete': 'Delete',
  'cards.recovery.title': 'Recover Video Files?',
  'cards.recovery.counter': '{current} of {total}',
  'cards.recovery.foundWithoutMetadata': 'Found video file without metadata:',
  'cards.recovery.mayBeFromCrash': 'This may be from a crashed recording.',
  'cards.recovery.type': 'Type',
  'cards.recovery.size': 'Size',
  'cards.recovery.game': 'Game',
  'cards.recovery.searchGames': 'Search games...',
  'cards.recovery.location': 'Location',
  'cards.recovery.openInFolder': 'Open in File Explorer',
  'cards.recovery.recover': 'Recover',
  'cards.recovery.skip': 'Skip',

  // ConfirmationModal：确认对话框的默认按钮文字。
  'cards.confirmation.confirm': 'Confirm',
  'cards.confirmation.cancel': 'Cancel',

  // MergeModal：合并多个内容时的排序与确认弹窗。
  'cards.merge.nounSession': 'sessions',
  'cards.merge.nounBuffer': 'replay buffers',
  'cards.merge.nounClip': 'clips',
  'cards.merge.nounHighlight': 'highlights',
  'cards.merge.title': 'Merge {count} {noun}',
  'cards.merge.dragToReorder': 'Drag to change the order. ',
  'cards.merge.sessionNote': 'The result is saved as a new session and keeps all bookmarks.',
  'cards.merge.slowNote':
    'Their video settings differ, so they are re-encoded into a new clip. This takes a while.',
  'cards.merge.normalNote': 'The merged video is saved as a new clip.',
  'cards.merge.totalLength': 'Total length {duration}',
  'cards.merge.mergeSlow': 'Merge (slow)',
  'cards.merge.merge': 'Merge',
} as const;
