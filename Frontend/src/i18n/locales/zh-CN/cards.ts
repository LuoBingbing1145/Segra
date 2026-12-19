/** 侧栏状态卡片、上传/导入/剪辑/更新进度、迁移界面、恢复弹窗与合并对话框。 */
export const cards = {
  // RecordingCard：录制状态卡片、捕获方式提示与显示器下拉框。
  'cards.recording.captureGame': '游戏捕获（使用游戏钩子）',
  'cards.recording.captureWindow': '窗口捕获（游戏钩子不可用）',
  'cards.recording.captureDisplay': '显示器捕获（未使用游戏钩子）',
  'cards.recording.monitorLabelDuplicate': '{name}（{index}）{primary}',
  'cards.recording.monitorLabel': '{name}{primary}',
  'cards.recording.monitorPrimaryTag': '（主显示器）',
  'cards.recording.recording': '录制中',
  'cards.recording.addToBlockList': '添加到屏蔽列表',

  // ClippingCard：剪辑/合并进度卡片。
  'cards.clipping.cancelClip': '取消剪辑',
  'cards.clipping.mergeFailed': '合并失败',
  'cards.clipping.merging': '正在合并',
  'cards.clipping.clipFailed': '剪辑失败',
  'cards.clipping.creatingClip': '正在创建剪辑',
  'cards.clipping.unknownError': '未知错误',

  // UploadCard：上传进度卡片。
  'cards.upload.uploadingProgress': '正在上传 {progress}%',
  'cards.upload.processing': '正在处理',
  'cards.upload.complete': '上传完成',
  'cards.upload.failed': '上传失败',
  'cards.upload.uploading': '正在上传…',
  'cards.upload.cancel': '取消上传',

  // UploadModal：上传到 Segra.tv 的弹窗。
  'cards.uploadModal.title': '上传到 Segra.tv',
  'cards.uploadModal.close': '关闭',
  'cards.uploadModal.signInHint': '登录 Segra.tv 即可上传剪辑，并通过链接分享。',
  'cards.uploadModal.titleLabel': '标题',
  'cards.uploadModal.titlePlaceholder': '输入标题',
  'cards.uploadModal.titleRequired': '请输入标题',
  'cards.uploadModal.descriptionLabel': '描述',
  'cards.uploadModal.descriptionPlaceholder': '添加描述',
  'cards.uploadModal.visibilityLabel': '可见性',
  'cards.uploadModal.public': '公开',
  'cards.uploadModal.unlisted': '不公开',
  'cards.uploadModal.openInBrowser': '在浏览器中打开',
  'cards.uploadModal.signInToUpload': '登录并上传',
  'cards.uploadModal.upload': '上传',

  // ImportCard：导入/恢复进度卡片。
  'cards.import.recovering': '正在恢复',
  'cards.import.importingOf': '正在导入第 {current} 个，共 {total} 个',
  'cards.import.recoveryComplete': '恢复完成',
  'cards.import.importComplete': '导入完成',
  'cards.import.importError': '导入出错',
  'cards.import.importing': '正在导入…',

  // LiveSessionCard：正在录制的场次卡片。
  'cards.live.thumbnailAlt': '缩略图',
  'cards.live.opening': '正在打开…',

  // UpdateCard：侧栏更新提醒卡片。
  'cards.update.inProgress': '正在更新',
  'cards.update.available': '有可用更新',
  'cards.update.version': '版本 {version}',
  'cards.update.dismiss': '关闭更新通知',
  'cards.update.installNow': '立即安装',
  'cards.update.releaseNotes': '更新日志',

  // ContentMigrationCard：内容移动进度卡片。
  'cards.migrationCard.cancelling': '正在取消…',
  'cards.migrationCard.movingOf': '正在移动第 {current} 个，共 {total} 个',
  'cards.migrationCard.cancelled': '已取消移动',
  'cards.migrationCard.complete': '移动完成',
  'cards.migrationCard.error': '移动出错',
  'cards.migrationCard.moving': '正在移动…',
  'cards.migrationCard.cancel': '取消移动',

  // MigrationFlow：选择内容迁移目标时的路径示意。
  'cards.migrationFlow.summary': '将 {count} 个视频（{size} GB）移动到你的录制路径。',
  'cards.migrationFlow.from': '来源',
  'cards.migrationFlow.to': '目标',

  // MigrationOverlay：版本升级时的全屏迁移提示。
  'cards.migrationOverlay.title': '正在更新 Segra',
  'cards.migrationOverlay.description': '正在为新版本准备你的内容。',
  'cards.migrationOverlay.step': '第 {step} 步，共 {stepCount} 步',
  'cards.migrationOverlay.progress': '已处理 {current} / {total} {unit}',

  // UnavailableDeviceCard：音频设备不可用提醒。
  'cards.unavailableDevice.message': '部分已选音频设备不可用',

  // CloudBadge：需要联网的提示。
  'cards.cloudBadge.usesInternet': '需要联网',

  // RecoveryModal：崩溃录像文件恢复弹窗。
  'cards.recovery.deleteConfirmTitle': '删除恢复的文件？',
  'cards.recovery.deleteConfirmBefore': '确定要永久删除 ',
  'cards.recovery.deleteConfirmAfter': ' 吗？',
  'cards.recovery.deleteConfirmIrreversible': '此操作无法撤销。',
  'cards.recovery.delete': '删除',
  'cards.recovery.title': '恢复视频文件？',
  'cards.recovery.counter': '第 {current} 个，共 {total} 个',
  'cards.recovery.foundWithoutMetadata': '发现缺少元数据的视频文件：',
  'cards.recovery.mayBeFromCrash': '这可能来自一次异常中断的录制。',
  'cards.recovery.type': '类型',
  'cards.recovery.size': '大小',
  'cards.recovery.game': '游戏',
  'cards.recovery.searchGames': '搜索游戏…',
  'cards.recovery.location': '位置',
  'cards.recovery.openInFolder': '在文件资源管理器中打开',
  'cards.recovery.recover': '恢复',
  'cards.recovery.skip': '跳过',

  // ConfirmationModal：确认对话框的默认按钮文字。
  'cards.confirmation.confirm': '确认',
  'cards.confirmation.cancel': '取消',

  // MergeModal：合并多个内容时的排序与确认弹窗。
  'cards.merge.nounSession': '场次',
  'cards.merge.nounBuffer': '回放缓冲',
  'cards.merge.nounClip': '剪辑',
  'cards.merge.nounHighlight': '精彩集锦',
  'cards.merge.title': '合并 {count} 个{noun}',
  'cards.merge.dragToReorder': '拖动可调整顺序。',
  'cards.merge.sessionNote': '合并结果会保存为新的场次，并保留所有标记。',
  'cards.merge.slowNote': '这些视频的设置不同，因此会重新编码为新的剪辑，可能需要一些时间。',
  'cards.merge.normalNote': '合并后的视频会保存为新的剪辑。',
  'cards.merge.totalLength': '总时长 {duration}',
  'cards.merge.mergeSlow': '合并（较慢）',
  'cards.merge.merge': '合并',
} as const;
