/** 媒体库：内容卡片、内容页、筛选器、空状态与场次/片段/高亮页面。 */
export const library = {
  // 页面标题（Pages/sessions|clips|highlights|replay-buffer）
  'library.page.sessions': '完整录制',
  'library.page.clips': '剪辑',
  'library.page.highlights': '精彩集锦',
  'library.page.replayBuffer': '回放缓冲',

  // 排序与筛选（ContentFilters、ContentPage）
  'library.sort.newest': '最新',
  'library.sort.oldest': '最早',
  'library.sort.size': '大小',
  'library.sort.duration': '时长',
  'library.sort.game': '游戏',
  'library.sort.gameAZ': '游戏 A–Z',
  'library.filter.allGames': '所有游戏',
  'library.game.manualRecording': '手动录制',
  'library.game.imported': '已导入',
  'library.game.unknown': '未知',

  // 内容页（ContentPage）
  'library.contentPage.import': '导入',
  'library.contentPage.selected': '已选择 {count} 项',
  'library.contentPage.merge': '合并',
  'library.contentPage.mergeSlow': '合并（较慢）',
  'library.contentPage.delete': '删除',
  'library.contentPage.cancel': '取消',
  'library.deleteMany.title': '删除 {count} 个项目？',
  'library.deleteMany.description': '确定要永久删除所选的 {count} 个项目吗？\n\n此操作无法撤销。',
  'library.merge.hintSelect': '至少选择两个项目才能合并',
  'library.merge.hintSlowSessions':
    '这些录制使用了不同的视频或音频设置。合并它们需要重新编码，对于完整录制来说耗时过长。',
  'library.merge.hintSlowClips': '这些录制的视频设置不同，因此会按你的剪辑设置重新编码。',

  // 内容卡片（ContentCard）
  'library.card.untitled': '未命名',
  'library.card.thumbnailAlt': '缩略图',
  'library.card.newBadge': '新',
  'library.card.matches': '{count} 场对局',
  'library.card.moving': '正在移动…',
  'library.card.waitingToMove': '等待移动',
  'library.card.compressing': '正在压缩…',
  'library.card.compressDone': '完成！',
  'library.card.compressSkipped': '已跳过',
  'library.card.compressError': '错误',
  'library.card.killsAria': '{count} 次击杀',
  'library.card.deathsAria': '{count} 次死亡',
  'library.card.goalsAria': '{count} 个进球',
  'library.card.menu.upload': '上传',
  'library.card.menu.copy': '复制',
  'library.card.menu.creatingHighlight': '正在创建精彩集锦…',
  'library.card.menu.createHighlight': '创建精彩集锦',
  'library.card.menu.noHighlights': '暂无精彩时刻',
  'library.card.menu.rename': '重命名',
  'library.card.menu.openFileLocation': '打开文件位置',
  'library.card.menu.compress': '压缩',
  'library.card.menu.delete': '删除',

  // 卡片删除确认（ContentCard）
  'library.deleteTitle.session': '删除场次？',
  'library.deleteTitle.buffer': '删除回放缓冲？',
  'library.deleteTitle.clip': '删除剪辑？',
  'library.deleteTitle.highlight': '删除精彩集锦？',
  'library.deleteConfirm.before': '确定要永久删除 ',
  'library.deleteConfirm.after': ' 吗？',
  'library.deleteConfirm.irreversible': '此操作无法撤销。',

  // 对局结果（ContentCard）
  'library.matchResult.win': '胜利',
  'library.matchResult.loss': '失败',
  'library.matchResult.draw': '平局',

  // 空状态（EmptyLibraryState）
  'library.empty.changeCaptureMode': '更改捕获模式',
  'library.empty.noSessions': '还没有场次',
  'library.empty.sessionInBufferMode':
    '你的捕获模式是回放缓冲，因此游戏不会保存为完整录制。你保存的精彩时刻会显示在回放缓冲中。',
  'library.empty.sessionAutoRecordOn':
    '开始游戏后，Segra 会在后台录制。关闭游戏后，完整录制会显示在这里。',
  'library.empty.sessionAutoRecordOff':
    '自动录制已关闭，因此只有你手动开始录制时，游戏才会被录制。',
  'library.empty.sessionHotkeyBefore': '按 ',
  'library.empty.sessionHotkeyAfter': ' 开始或停止录制。',
  'library.empty.noReplayBuffers': '还没有回放缓冲',
  'library.empty.bufferOff':
    '回放缓冲已关闭。将捕获模式切换为“回放缓冲”或“混合模式”，即可通过快捷键保存游戏最近的时刻。',
  'library.empty.bufferHotkeyBefore': '游玩时，Segra 会在内存中保留最近 ',
  'library.empty.bufferHotkeyMiddle': '的录像。按 ',
  'library.empty.bufferHotkeyAfter': ' 即可保存到这里。',
  'library.empty.bufferNoHotkey':
    '游玩时，Segra 会在内存中保留最近 {length}的录像。启用“保存回放缓冲”快捷键后，即可保存到这里。',
  'library.empty.setUpHotkeys': '设置快捷键',
  'library.empty.noClips': '还没有剪辑',
  'library.empty.clipsGuide': '打开一段录制，按“添加片段”标记你想要的时刻，然后按“创建剪辑”。',
  'library.empty.highlightsOff': '精彩集锦已关闭',
  'library.empty.highlightsOffGuide': '开启后，可将一场对局中的击杀和进球合并成一个视频。',
  'library.empty.openHighlightSettings': '打开精彩集锦设置',
  'library.empty.noHighlights': '还没有精彩集锦',
  'library.empty.highlightsAutoOn':
    '在受支持的游戏中，Segra 会标记你的击杀和进球，并在录制结束时将它们合并成一个视频。你也可以在场次的菜单中选择“创建精彩集锦”。',
  'library.empty.highlightsAutoOff':
    '在场次的菜单中选择“创建精彩集锦”，即可将其中的击杀和进球合并成一个视频。',

  // 片段卡片（SegmentCard）
  'library.segment.deleteTitle': '删除片段？',
  'library.segment.deleteDescription': '要从剪辑中移除此片段吗？此操作无法撤销。',
  'library.segment.thumbnailAlt': '片段缩略图',
  'library.segment.noThumbnail': '无缩略图',
  'library.segment.audioAria': '片段音频',

  // AI 精彩集锦进度卡片（AiContentCard）
  'library.aiCard.creatingHighlight': '正在创建精彩集锦',
} as const;
