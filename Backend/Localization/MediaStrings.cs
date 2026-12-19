namespace Segra.Backend.Localization;

/// <summary>
/// 媒体处理：剪辑、合并、压缩、导入、上传、导出、FFmpeg 错误说明等。
/// 说明：仅存放界面可见的简体中文文案；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class MediaStrings
{
    // ---------- 通用 ----------
    public const string Done = "完成";
    public const string FileSizeUnknown = "未知";
    public const string FFmpegNotFound = "未找到 FFmpeg";
    public static string FFmpegProcessExited(int exitCode) => $"FFmpeg 进程异常退出（退出码 {exitCode}）";
    public static string FFmpegExecutableNotFound(string executable) => $"未找到 FFmpeg 可执行文件：{executable}";

    // ---------- 压缩 ----------
    public const string CompressionFileNotFound = "未找到文件";
    public const string CompressionCouldNotReadDuration = "无法读取视频时长";
    public const string CompressionFailed = "压缩失败";
    public const string CompressionNotSmaller = "压缩后的文件没有变小";
    public static string CompressUnderSizeFailed(int maxSizeMb) => $"无法压缩到 {maxSizeMb} MB 以下";

    // ---------- 导入 ----------
    public const string ImportErrorTitle = "导入出错";
    public const string ImportMissingSectionId = "缺少 sectionId 参数";
    public static string InvalidSectionId(string sectionId) => $"无效的 sectionId：{sectionId}";
    public const string ImportDialogTitle = "导入 MP4 视频文件";
    public const string ImportDialogFilter = "MP4 视频文件 (*.mp4)";
    public const string ImportFailedStatus = "导入失败";
    public const string ImportFinishedStatus = "已完成";
    public const string ImportAllFailedStatus = "失败";
    public static string ImportProcessFailed(string message) => $"导入过程失败：{message}";
    public static string ImportErrorDescription(string message) => $"导入过程中出错：{message}";
    public static string ImportFileFailed(string message) => $"导入失败：{message}";
    public static string ImportCompletedSummary(int imported, int failed) => $"已完成：{imported} 个成功，{failed} 个失败";
    public static string AudioTrackName(int index) => $"音轨 {index}";

    // ---------- 上传 ----------
    public const string UploadProcessing = "正在处理…";
    public static string UploadingProgress(int progress) => $"正在上传… {progress}%";
    public const string UploadStarting = "正在开始上传…";
    public const string UploadCompleted = "上传成功";
    public const string UploadCancelled = "已取消上传";
    public const string UploadErrorTitle = "上传出错";
    public const string UploadClipSubtitle = "无法上传剪辑";
    public static string UploadFailedDescription(string message) => $"上传失败。\n{message}";

    // ---------- 精彩集锦（进度提示） ----------
    public const string NoHighlightMoments = "本次场次中没有找到精彩时刻";
    public static string FoundHighlightMoments(int count) => $"找到 {count} 个精彩时刻";
    public const string HighlightSourceNotFound = "未找到源视频";
    public const string ExtractingClips = "正在提取剪辑…";
    public const string HighlightCreateFailed = "创建精彩集锦失败";
    public const string CreatingMetadata = "正在创建元数据…";
    public const string CreatingThumbnail = "正在生成缩略图…";
    public const string CreatingWaveform = "正在生成波形…";
    public const string CombiningClips = "正在合并剪辑…";
    public static string ExtractingClipOf(int index, int total) => $"正在提取第 {index} 个剪辑，共 {total} 个";
    public static string ErrorWithMessage(string message) => $"错误：{message}";

    // ---------- 剪辑与合并 ----------
    public const string NoSegmentsProvided = "未提供任何片段";
    public const string InvalidClipDuration = "剪辑时长无效";
    public const string NoValidClipsExtracted = "未能提取出有效的剪辑";
    public const string ClipCreationFailedTitle = "创建剪辑失败";
    public static string FailedToExtractClip(string fileName) => $"无法从 {fileName} 提取剪辑";
    public const string FailedToCreateFinalClip = "无法创建最终剪辑文件";
    public const string MergeNeedsReencode = "这些场次必须重新编码才能合并";
    public const string NotEnoughDiskSpace = "可用磁盘空间不足";
    public const string MergeFailedTitle = "合并失败";
    public static string MergeNotEnoughSpace(double neededGb) => $"合并后的场次需要在保存录制的磁盘上留有约 {neededGb:F1} GB 的可用空间。";
    public const string FailedToCreateMergedSession = "无法创建合并后的场次";

    // ---------- 内容迁移 ----------
    public const string NoRecordingPathConfigured = "尚未配置录制路径。";
    public const string NothingToMove = "没有需要移动的内容。";
    public const string NotEnoughSpaceTitle = "空间不足";
    public static string NotEnoughSpaceDescription(double neededGb, double freeGb) =>
        $"移动这些视频需要在录制盘上留有约 {neededGb:F1} GB 的可用空间，但目前只有 {freeGb:F1} GB。\n\n请清理一些空间或选择其他录制路径，然后重试。";
    public const string NotEnoughFreeSpace = "可用空间不足。";
    public static string MigrationCancelled(int moved) => $"已取消移动。已移动 {moved} 个视频。";
    public static string MigrationCompleted(int moved) => $"已将 {moved} 个视频移动到录制路径。";
    public static string MigrationPartiallyFailed(int moved, int failed) => $"已移动 {moved} 个视频，有 {failed} 个无法移动。详情请查看日志。";
    public const string MigrationFailedUnexpectedly = "迁移意外失败。";

    // ---------- 嵌入到视频的章节标题 ----------
    public const string ChapterStart = "开始";
    public const string ChapterBookmark = "标记";

    // ---------- FFmpeg 错误说明（FFmpegErrors.Describe） ----------
    public const string BugReportSuffix =
        "\n\n这很可能是一个程序错误（bug）。请通过我们的 Discord 或 GitHub 反馈：\nhttps://github.com/Segergren/Segra/issues";
    public const string FFmpegNotPermitted = "Segra 无权执行此操作。";
    public const string FFmpegFileNotFound = "找不到所需的文件。该文件可能在操作运行期间被移动或删除。";
    public const string FFmpegDriveIoError = "访问你的磁盘时发生读取或写入错误。";
    public const string FFmpegSystemBusy = "系统暂时繁忙。请稍后再试。";
    public const string FFmpegOutOfMemory = "Segra 在处理视频时内存不足。";
    public const string FFmpegAccessDenied = "文件访问被拒绝。该文件可能已被其他程序锁定（例如杀毒软件或视频播放器）。";
    public const string FFmpegFileInUse = "无法访问某个文件，因为它当前正被另一个程序使用。";
    public const string FFmpegFileInTheWay = "已有同名文件存在，且无法将其替换。";
    public const string FFmpegUnsupportedOrCorruptSource = "无法处理该视频。源文件可能已损坏，或格式不受支持。";
    public const string FFmpegTooManyOpenFiles = "打开的文件过多。请重启 Segra 后重试。";
    public const string FFmpegTempDiskFull = "写入临时文件时磁盘空间不足。请释放系统盘（C:）上的空间后重试。";
    public const string FFmpegReadOnlyDestination = "输出目标是只读的，无法写入。";
    public const string FFmpegProcessorClosed = "视频处理工具在完成前意外关闭。";
    public const string FFmpegEncoderUnsupported = "当前系统不支持所选的编码器。";
    public const string FFmpegInvalidData = "源视频似乎已损坏，或格式异常。";
    public const string FFmpegUnexpectedEof = "源视频比预期更早结束。";
    public const string FFmpegCancelled = "操作在完成前被取消。";
    public const string FFmpegInternalBug = "视频处理工具报告了内部错误。";
    public const string FFmpegUnknownError = "处理视频时发生未知错误。";
    public const string FFmpegExternalError = "视频处理器使用的某个组件发生了错误。";
    public const string FFmpegBufferTooSmall = "视频数据无法放入内部缓冲区。";
    public const string FFmpegBitstreamFilterMissing = "缺少此操作所需的比特流过滤器。";
    public const string FFmpegDecoderMissing = "缺少读取此文件所需的视频解码器。";
    public const string FFmpegEncoderMissing = "缺少生成输出所需的视频编码器。";
    public const string FFmpegMuxerMissing = "缺少生成输出格式所需的组件。";
    public const string FFmpegDemuxerMissing = "缺少读取输入格式所需的组件。";
    public const string FFmpegProtocolMissing = "缺少此操作所需的协议处理器。";
    public const string FFmpegFilterMissing = "缺少此操作所需的滤镜。";
    public const string FFmpegStreamMissing = "源文件中缺少预期的视频或音频流。";
    public const string FFmpegInvalidOption = "向视频处理器传递了无效的选项。";
    public const string FFmpegUnsupportedFeature = "视频处理器尚不支持此功能。";
    public const string FFmpegInputChanged = "输入在处理期间发生了意外变化。";
    public const string FFmpegOutputChanged = "输出在处理期间发生了意外变化。";
    public const string FFmpegExperimentalCodec = "此文件需要未启用的实验性编解码器。";
    public const string FFmpegHttpBadRequest = "远程服务器拒绝了请求（HTTP 400）。";
    public const string FFmpegHttpUnauthorized = "远程服务器要求身份验证（HTTP 401）。";
    public const string FFmpegHttpForbidden = "远程服务器拒绝了访问（HTTP 403）。";
    public const string FFmpegHttpNotFound = "未找到远程资源（HTTP 404）。";
    public const string FFmpegHttpTooManyRequests = "远程服务器正在限制请求频率（HTTP 429）。";
    public const string FFmpegHttpClientError = "远程服务器返回了客户端错误（HTTP 4xx）。";
    public const string FFmpegHttpServerError = "远程服务器返回了服务器错误（HTTP 5xx）。";
    public static string FFmpegUnexpectedFailure(int exitCode) => $"视频处理意外失败（错误码 {exitCode}）。";
}
