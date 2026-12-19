/** 设置 - 录制：捕获模式、快捷键、视频、音频设备与摄像头。 */
export const settingsRecording = {
  // 通用
  'settingsRecording.appliesToNextRecording': '（下次录制生效）',

  // 捕获模式
  'settingsRecording.capture.title': '捕获模式',
  'settingsRecording.capture.session.title': '场次录制',
  'settingsRecording.capture.session.description': '将每款游戏从启动到关闭录制为一个完整视频。',
  'settingsRecording.capture.session.usage': '会占用磁盘空间。',
  'settingsRecording.capture.buffer.title': '回放缓冲',
  'settingsRecording.capture.buffer.description':
    '将最近 {bufferLength} 的游戏过程保留在内存中，以便保存为剪辑。',
  'settingsRecording.capture.buffer.usage': '会占用内存。',
  'settingsRecording.capture.hybrid.title': '混合模式（场次 + 回放缓冲）',
  'settingsRecording.capture.hybrid.description':
    '将每款游戏录制为一个完整视频，并可保存最近 {bufferLength} 作为剪辑。',
  'settingsRecording.capture.hybrid.usage': '会占用内存和磁盘空间。',
  'settingsRecording.capture.alwaysOn.title': '始终开启回放缓冲',
  'settingsRecording.capture.alwaysOn.description':
    '没有游戏在录制时，仍会为显示器持续运行回放缓冲。按{hotkey}即可将最近 {bufferLength} 保存为剪辑。',
  'settingsRecording.capture.saveHotkeyFallback': '保存回放缓冲快捷键',
  'settingsRecording.capture.discard.title': '丢弃没有标记的场次',
  'settingsRecording.capture.discard.description':
    '场次录制结束时，如果你没有用快捷键添加标记，该场次会被删除。击杀和其他自动标记不计入。',
  'settingsRecording.capture.split.title': '按对局拆分场次',
  'settingsRecording.capture.split.description':
    '将每场对局保存为单独的场次，并剪掉对局之间停留在菜单里的时间。',
  'settingsRecording.capture.split.worksIn': ' 适用于 {games}。',
  'settingsRecording.capture.duration.seconds': '{seconds} 秒',
  'settingsRecording.capture.duration.minutes': '{minutes} 分钟',
  'settingsRecording.capture.duration.minutesSeconds': '{minutes} 分钟 {seconds} 秒',

  // 快捷键
  'settingsRecording.hotkeys.title': '快捷键',
  'settingsRecording.hotkeys.action.createBookmark': '创建标记',
  'settingsRecording.hotkeys.action.saveReplayBuffer': '保存回放缓冲',
  'settingsRecording.hotkeys.action.toggleRecording': '开始/停止录制',
  'settingsRecording.hotkeys.action.togglePreview': '开关录制预览',
  'settingsRecording.hotkeys.action.toggleRecordingHint':
    '录制当前聚焦的游戏；如果没有聚焦的游戏，则录制显示器。会停止当前正在进行的录制。',
  'settingsRecording.hotkeys.pressKeys': '请按下按键…',
  'settingsRecording.hotkeys.waitingForKeys': '{keys} + …',
  'settingsRecording.hotkeys.unknownKey': '按键 {code}',

  // 视频
  'settingsRecording.video.title': '视频设置',
  'settingsRecording.video.integratedGpu': '集成显卡',
  'settingsRecording.video.secondaryGpu': '副显卡',
  'settingsRecording.video.secondaryGpuTooltip': '运行在与主显卡不同的另一块 GPU 上',
  'settingsRecording.video.screen': '屏幕',
  'settingsRecording.video.pickedInScreenShareDialog': '已在屏幕共享对话框中选择',
  'settingsRecording.video.asksOnNextRecording': '下次录制时询问',
  'settingsRecording.video.changeScreen': '更改屏幕',
  'settingsRecording.video.screenUsage': '用于手动录制和始终开启的回放缓冲。',
  'settingsRecording.video.monitorSelection': '显示器选择',
  'settingsRecording.video.automatic': '自动',
  'settingsRecording.video.primaryDisplay': '（主显示器）',
  'settingsRecording.video.displayWithIndex': '{name}（{index}）',
  'settingsRecording.video.preset.low': '低画质',
  'settingsRecording.video.preset.standard': '标准',
  'settingsRecording.video.preset.high': '高画质',
  'settingsRecording.video.preset.custom': '自定义',
  'settingsRecording.video.preset.customHint': '手动配置',
  'settingsRecording.video.bufferDuration': '缓冲时长',
  'settingsRecording.video.secondsUnit': '秒',
  'settingsRecording.video.bufferMaxSize': '缓冲最大容量',
  'settingsRecording.video.clearAfterSave.title': '保存后清空缓冲',
  'settingsRecording.video.clearAfterSave.description':
    '每次保存的剪辑只包含上次保存之后的画面。关闭此选项后，每次都会保存完整的缓冲时长。',
  'settingsRecording.video.resolution': '分辨率',
  'settingsRecording.video.frameRate': '帧率',
  'settingsRecording.video.rateControl': '码率控制',
  'settingsRecording.video.rateControl.cbr': 'CBR（固定码率）',
  'settingsRecording.video.rateControl.vbr': 'VBR（可变码率）',
  'settingsRecording.video.rateControl.crf': 'CRF（恒定速率因子）',
  'settingsRecording.video.rateControl.cqp': 'CQP（恒定量化参数）',
  'settingsRecording.video.bitrate': '码率',
  'settingsRecording.video.minBitrate': '最小码率',
  'settingsRecording.video.maxBitrate': '最大码率',
  'settingsRecording.video.crfValue': 'CRF 值',
  'settingsRecording.video.cqLevel': 'CQ 级别',
  'settingsRecording.video.encoder': '视频编码器',
  'settingsRecording.video.encoder.softwareX264': '软件编码 x264',
  'settingsRecording.video.encoder.softwareOpenH264': '软件编码 OpenH264',
  'settingsRecording.video.codec': '编解码器',
  'settingsRecording.video.stretch.title': '将 4:3 拉伸到 16:9',
  'settingsRecording.video.stretch.description':
    '以 4:3 分辨率运行的游戏会铺满整个视频，而不会出现黑边。',
  'settingsRecording.video.hdr.title': '以 HDR 录制',
  'settingsRecording.video.hdr.description':
    '保留 HDR 的亮度和色彩，但在不支持 HDR 的屏幕上视频可能会显得灰暗。关闭后，HDR 会转换为 SDR。',
  'settingsRecording.video.gpuPriority.title': 'GPU 实时优先级',
  'settingsRecording.video.gpuPriority.description':
    '让录制在显卡负载较高的游戏中保持流畅。关闭后，游戏可获得稍高的 FPS，但录制可能出现卡顿。',

  // 音频设备
  'settingsRecording.audio.title': '音频',
  'settingsRecording.audio.defaultDevice': '默认设备',
  'settingsRecording.audio.defaultSuffix': '（默认）',
  'settingsRecording.audio.noiseSuppression': '噪声抑制',
  'settingsRecording.audio.mono': '单声道',
  'settingsRecording.audio.fullMixOnlyTooltip': '此音源仅会被包含在完整混音中',
  'settingsRecording.audio.sourceUnavailable': '此音源不可用',
  'settingsRecording.audio.inputDevices': '输入设备',
  'settingsRecording.audio.outputDevices': '输出设备',
  'settingsRecording.audio.whatToRecord': '录制内容',
  'settingsRecording.audio.mode.everything': '所有声音',
  'settingsRecording.audio.mode.everythingDescription':
    '所选输出设备发出的全部声音，包括音乐和语音聊天。',
  'settingsRecording.audio.mode.gameOnly': '仅游戏',
  'settingsRecording.audio.mode.gameOnlyDescription': '仅录制游戏本身的声音。',
  'settingsRecording.audio.mode.gameAndVoiceChat': '游戏和语音聊天',
  'settingsRecording.audio.mode.gameAndVoiceChatDescription':
    '游戏声音，以及 Discord 和 TeamSpeak 的声音。',
  'settingsRecording.audio.appAudio': '应用音频',
  'settingsRecording.audio.appAudioDescription':
    '录制游戏音频时一并录制这些应用；开启“独立音轨”后，每个应用会单独占用一条音轨。显示器录制已包含全部桌面音频，因此不会额外添加应用。',
  'settingsRecording.audio.removeApp': '移除 {app}',
  'settingsRecording.audio.addApp': '添加应用',
  'settingsRecording.audio.noOtherApps': '没有其他正在运行的应用',
  'settingsRecording.audio.loading': '正在加载…',
  'settingsRecording.audio.separateTracks.title': '独立音轨',
  'settingsRecording.audio.separateTracks.description':
    '将每个音频源单独保存为一条音轨，与完整混音并存。',
  'settingsRecording.audio.trackLimitWarning':
    '你选择的音频源超过了 {max} 个。只有前 {max} 个会保存为独立音轨。其余音源只会录进完整混音。',
  'settingsRecording.audio.dismissTrackLimitWarning': '关闭音轨数量超限警告',

  // 摄像头
  'settingsRecording.webcam.title': '摄像头',
  'settingsRecording.webcam.record': '录制摄像头',
  'settingsRecording.webcam.beta': '测试版',
  'settingsRecording.webcam.description':
    '将摄像头录制为独立的图层。你可以在编辑器中移动、调整大小或隐藏它；剪辑会包含处于显示状态的摄像头画面。',
  'settingsRecording.webcam.camera': '摄像头设备',
  'settingsRecording.webcam.disconnectedCamera': '已断开的摄像头',
  'settingsRecording.webcam.noCameras': '未找到摄像头',
  'settingsRecording.webcam.selectCamera': '选择摄像头',

  // 输入组警告
  'settingsRecording.inputGroup.message':
    '快捷键仅在游戏处于聚焦状态时有效。若要在任何地方都能使用，请在终端中运行 {command}，然后注销并重新登录。',
  'settingsRecording.inputGroup.copy': '复制',
  'settingsRecording.inputGroup.copied': '已复制',

  // 快捷键助手警告
  'settingsRecording.hotkeyBroker.outdated':
    '用于在以管理员身份运行的游戏中使用快捷键的助手已过期。更新该助手需要管理员权限。',
  'settingsRecording.hotkeyBroker.missing':
    '快捷键无法作用于以管理员身份运行的游戏。安装助手即可解决此问题，安装需要管理员权限。',
  'settingsRecording.hotkeyBroker.update': '更新',
  'settingsRecording.hotkeyBroker.install': '安装',

  // 待生效设置提示
  'settingsRecording.pendingBanner.message':
    '部分更改将在下次录制时生效。当前录制仍会沿用开始时的设置。',

  // 通用下拉框
  'settingsRecording.dropdown.placeholder': '请选择',
} as const;
