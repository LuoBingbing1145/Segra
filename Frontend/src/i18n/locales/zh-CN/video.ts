/** 视频播放器页面（Pages/video.tsx）。 */
export const video = {
  // 顶部信息栏与片段工具栏
  'video.back': '返回',
  'video.copy': '复制',
  'video.copyCompressed': '复制为压缩文件',
  'video.upload': '上传',
  'video.createClip': '创建剪辑',
  'video.addSegment': '添加片段',
  'video.clearSegments': '清空',
  'video.totalSegmentsLength': '所有片段的总时长',
  'video.segmentOptions': '片段选项',
  'video.clearSegmentsAfterClip': '剪辑后清空片段',
  'video.clipOutput': '剪辑输出',
  'video.clipOutputCombined': '合并',
  'video.clipOutputSeparate': '单独',

  // 播放器控件
  'video.player.audioTracks': '音轨',
  'video.player.zoomOut': '缩小',
  'video.player.zoomIn': '放大',
  'video.player.changeSpeed': '更改播放速度',
  'video.player.enterFullscreen': '进入全屏',
  'video.player.exitFullscreen': '退出全屏',
  'video.player.play': '播放',
  'video.player.pause': '暂停',
  'video.player.mute': '静音',
  'video.player.unmute': '取消静音',
  'video.player.previousVideo': '上一个视频',
  'video.player.nextVideo': '下一个视频',
  'video.player.back5Seconds': '后退 5 秒',
  'video.player.forward5Seconds': '前进 5 秒',

  // 片段时间线
  'video.segment.audio': '片段音频',
  'video.segment.resizeStart': '调整片段起点',
  'video.segment.resizeEnd': '调整片段终点',
  'video.segment.deleteTitle': '删除片段？',
  'video.segment.deleteDescription': '从剪辑中移除此片段？此操作无法撤销。',
  'video.segment.deleteAllTitle': '删除所有片段？',
  'video.segment.deleteAllDescription': '从剪辑中移除全部 {count} 个片段？此操作无法撤销。',
  'video.segment.deleteAllConfirm': '全部删除',

  // 标记
  'video.bookmark.type.manual': '手动',
  'video.bookmark.type.kill': '击杀',
  'video.bookmark.type.goal': '进球',
  'video.bookmark.type.assist': '助攻',
  'video.bookmark.type.death': '死亡',
  'video.bookmark.subtype.headshot': '爆头',
  'video.bookmark.deleteTitle': '删除标记？',
  'video.bookmark.deleteDescription': '删除 {time} 处的{type}标记？此操作无法撤销。',
  'video.bookmark.markerLabel': '{type}，位置 {time}',
  'video.bookmark.filterLabel': '{type}标记',
  'video.bookmark.tooltip': '{type} · {time}',
  'video.bookmark.tooltipWithSubtype': '{type}（{subtype}） · {time}',

  // 时间线上的对局
  'video.match.label': '对局 {index}',
  'video.match.result.win': '胜利',
  'video.match.result.loss': '失败',
  'video.match.result.draw': '平局',
} as const;
