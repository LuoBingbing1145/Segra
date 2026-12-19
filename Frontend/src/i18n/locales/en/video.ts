/** 视频播放器页面（Pages/video.tsx）。 */
export const video = {
  // 顶部信息栏与片段工具栏
  'video.back': 'Back',
  'video.copy': 'Copy',
  'video.copyCompressed': 'Copy as compressed file',
  'video.upload': 'Upload',
  'video.createClip': 'Create Clip',
  'video.addSegment': 'Add Segment',
  'video.clearSegments': 'Clear',
  'video.totalSegmentsLength': 'Total length of all segments',
  'video.segmentOptions': 'Segment options',
  'video.clearSegmentsAfterClip': 'Clear segments after clipping',
  'video.clipOutput': 'Clip output',
  'video.clipOutputCombined': 'Combined',
  'video.clipOutputSeparate': 'Separate',

  // 播放器控件
  'video.player.audioTracks': 'Audio tracks',
  'video.player.zoomOut': 'Zoom out',
  'video.player.zoomIn': 'Zoom in',
  'video.player.changeSpeed': 'Change playback speed',
  'video.player.enterFullscreen': 'Enter Fullscreen',
  'video.player.exitFullscreen': 'Exit Fullscreen',
  'video.player.play': 'Play',
  'video.player.pause': 'Pause',
  'video.player.mute': 'Mute',
  'video.player.unmute': 'Unmute',
  'video.player.previousVideo': 'Previous video',
  'video.player.nextVideo': 'Next video',
  'video.player.back5Seconds': 'Back 5 seconds',
  'video.player.forward5Seconds': 'Forward 5 seconds',

  // 片段时间线
  'video.segment.audio': 'Segment audio',
  'video.segment.resizeStart': 'Resize segment start',
  'video.segment.resizeEnd': 'Resize segment end',
  'video.segment.deleteTitle': 'Delete segment?',
  'video.segment.deleteDescription':
    'Remove this segment from the clip? This action cannot be undone.',
  'video.segment.deleteAllTitle': 'Delete all segments?',
  'video.segment.deleteAllDescription':
    'Remove all {count} segment(s) from the clip? This action cannot be undone.',
  'video.segment.deleteAllConfirm': 'Delete all',

  // 标记
  'video.bookmark.type.manual': 'Manual',
  'video.bookmark.type.kill': 'Kill',
  'video.bookmark.type.goal': 'Goal',
  'video.bookmark.type.assist': 'Assist',
  'video.bookmark.type.death': 'Death',
  'video.bookmark.subtype.headshot': 'Headshot',
  'video.bookmark.deleteTitle': 'Delete bookmark?',
  'video.bookmark.deleteDescription':
    'Delete the {type} bookmark at {time}? This action cannot be undone.',
  'video.bookmark.markerLabel': '{type} at {time}',
  'video.bookmark.filterLabel': '{type} bookmarks',
  'video.bookmark.tooltip': '{type} at {time}',
  'video.bookmark.tooltipWithSubtype': '{type} ({subtype}) at {time}',

  // 时间线上的对局
  'video.match.label': 'Match {index}',
  'video.match.result.win': 'Win',
  'video.match.result.loss': 'Loss',
  'video.match.result.draw': 'Draw',
} as const;
