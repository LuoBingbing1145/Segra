namespace Segra.Backend.Localization;

/// <summary>
/// 媒体处理：剪辑、合并、压缩、导入、上传、导出、FFmpeg 错误说明等。
/// 说明：同时存放英文与简体中文文案，经 <see cref="AppLocale.Get"/> 按当前界面语言取值；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class MediaStrings
{
    // ---------- 通用 ----------
    public static string Done => AppLocale.Get("Done", "完成");
    public static string FileSizeUnknown => AppLocale.Get("Unknown", "未知");
    public static string FFmpegNotFound => AppLocale.Get("FFmpeg not found", "未找到 FFmpeg");
    public static string FFmpegProcessExited(int exitCode) => AppLocale.Get($"FFmpeg process exited with non-zero exit code: {exitCode}", $"FFmpeg 进程异常退出（退出码 {exitCode}）");
    public static string FFmpegExecutableNotFound(string executable) => AppLocale.Get($"FFmpeg executable not found at: {executable}", $"未找到 FFmpeg 可执行文件：{executable}");

    // ---------- 压缩 ----------
    public static string CompressionFileNotFound => AppLocale.Get("File not found", "未找到文件");
    public static string CompressionCouldNotReadDuration => AppLocale.Get("Could not read video duration", "无法读取视频时长");
    public static string CompressionFailed => AppLocale.Get("Compression failed", "压缩失败");
    public static string CompressionNotSmaller => AppLocale.Get("Compressed file was not smaller", "压缩后的文件没有变小");
    public static string CompressUnderSizeFailed(int maxSizeMb) => AppLocale.Get($"Could not compress under {maxSizeMb}MB", $"无法压缩到 {maxSizeMb} MB 以下");

    // ---------- 导入 ----------
    public static string ImportErrorTitle => AppLocale.Get("Import Error", "导入出错");
    public static string ImportMissingSectionId => AppLocale.Get("Missing section ID parameter", "缺少 sectionId 参数");
    public static string InvalidSectionId(string sectionId) => AppLocale.Get($"Invalid section ID: {sectionId}", $"无效的 sectionId：{sectionId}");
    public static string ImportDialogTitle => AppLocale.Get("Import MP4 Video Files", "导入 MP4 视频文件");
    public static string ImportDialogFilter => AppLocale.Get("MP4 Video Files (*.mp4)", "MP4 视频文件 (*.mp4)");
    public static string ImportFailedStatus => AppLocale.Get("Import Failed", "导入失败");
    public static string ImportFinishedStatus => AppLocale.Get("Finished", "已完成");
    public static string ImportAllFailedStatus => AppLocale.Get("Failed", "失败");
    public static string ImportProcessFailed(string message) => AppLocale.Get($"Import process failed: {message}", $"导入过程失败：{message}");
    public static string ImportErrorDescription(string message) => AppLocale.Get($"An error occurred during import: {message}", $"导入过程中出错：{message}");
    public static string ImportFileFailed(string message) => AppLocale.Get($"Failed to import: {message}", $"导入失败：{message}");
    public static string ImportCompletedSummary(int imported, int failed) => AppLocale.Get($"Completed: {imported} successful, {failed} failed", $"已完成：{imported} 个成功，{failed} 个失败");
    public static string AudioTrackName(int index) => AppLocale.Get($"Track {index}", $"音轨 {index}");

    // ---------- 上传 ----------
    public static string UploadProcessing => AppLocale.Get("Processing...", "正在处理…");
    public static string UploadingProgress(int progress) => AppLocale.Get($"Uploading... {progress}%", $"正在上传… {progress}%");
    public static string UploadStarting => AppLocale.Get("Starting upload...", "正在开始上传…");
    public static string UploadCompleted => AppLocale.Get("Upload completed successfully", "上传成功");
    public static string UploadCancelled => AppLocale.Get("Upload cancelled", "已取消上传");
    public static string UploadErrorTitle => AppLocale.Get("Upload Error", "上传出错");
    public static string UploadClipSubtitle => AppLocale.Get("Could not upload clip", "无法上传剪辑");
    public static string UploadFailedDescription(string message) => AppLocale.Get($"The upload failed.\n{message}", $"上传失败。\n{message}");

    // ---------- 精彩集锦（进度提示） ----------
    public static string NoHighlightMoments => AppLocale.Get("No highlight moments found in this session", "本次场次中没有找到精彩时刻");
    public static string FoundHighlightMoments(int count) => AppLocale.Get($"Found {count} moments", $"找到 {count} 个精彩时刻");
    public static string HighlightSourceNotFound => AppLocale.Get("Source video not found", "未找到源视频");
    public static string ExtractingClips => AppLocale.Get("Extracting clips...", "正在提取剪辑…");
    public static string HighlightCreateFailed => AppLocale.Get("Failed to create highlight", "创建精彩集锦失败");
    public static string CreatingMetadata => AppLocale.Get("Creating metadata...", "正在创建元数据…");
    public static string CreatingThumbnail => AppLocale.Get("Creating thumbnail...", "正在生成缩略图…");
    public static string CreatingWaveform => AppLocale.Get("Creating waveform...", "正在生成波形…");
    public static string CombiningClips => AppLocale.Get("Combining clips...", "正在合并剪辑…");
    public static string ExtractingClipOf(int index, int total) => AppLocale.Get($"Extracting clip {index} of {total}", $"正在提取第 {index} 个剪辑，共 {total} 个");
    public static string ErrorWithMessage(string message) => AppLocale.Get($"Error: {message}", $"错误：{message}");

    // ---------- 剪辑与合并 ----------
    public static string NoSegmentsProvided => AppLocale.Get("No segments provided", "未提供任何片段");
    public static string InvalidClipDuration => AppLocale.Get("Invalid clip duration", "剪辑时长无效");
    public static string NoValidClipsExtracted => AppLocale.Get("No valid clips were extracted", "未能提取出有效的剪辑");
    public static string ClipCreationFailedTitle => AppLocale.Get("Clip creation failed", "创建剪辑失败");
    public static string FailedToExtractClip(string fileName) => AppLocale.Get($"Failed to extract clip from {fileName}", $"无法从 {fileName} 提取剪辑");
    public static string FailedToCreateFinalClip => AppLocale.Get("Failed to create final clip file", "无法创建最终剪辑文件");
    public static string MergeNeedsReencode => AppLocale.Get("These sessions can't be merged without re-encoding", "这些场次必须重新编码才能合并");
    public static string NotEnoughDiskSpace => AppLocale.Get("Not enough free disk space", "可用磁盘空间不足");
    public static string MergeFailedTitle => AppLocale.Get("Merge failed", "合并失败");
    public static string MergeNotEnoughSpace(double neededGb) => AppLocale.Get($"The merged session needs about {neededGb:F1} GB of free space on the drive your recordings are saved to.", $"合并后的场次需要在保存录制的磁盘上留有约 {neededGb:F1} GB 的可用空间。");
    public static string FailedToCreateMergedSession => AppLocale.Get("Failed to create the merged session", "无法创建合并后的场次");

    // ---------- 内容迁移 ----------
    public static string NoRecordingPathConfigured => AppLocale.Get("No recording path is configured.", "尚未配置录制路径。");
    public static string NothingToMove => AppLocale.Get("Nothing to move.", "没有需要移动的内容。");
    public static string NotEnoughSpaceTitle => AppLocale.Get("Not enough space", "空间不足");
    public static string NotEnoughSpaceDescription(double neededGb, double freeGb) =>
        AppLocale.Get(
            $"Moving these videos needs about {neededGb:F1} GB free on the recording drive, but only {freeGb:F1} GB is available.\n\nFree up some space or pick a different recording path, then try again.",
            $"移动这些视频需要在录制盘上留有约 {neededGb:F1} GB 的可用空间，但目前只有 {freeGb:F1} GB。\n\n请清理一些空间或选择其他录制路径，然后重试。");
    public static string NotEnoughFreeSpace => AppLocale.Get("Not enough free space.", "可用空间不足。");
    public static string MigrationCancelled(int moved) => AppLocale.Get($"Move cancelled. Moved {moved} video{(moved == 1 ? string.Empty : "s")}.", $"已取消移动。已移动 {moved} 个视频。");
    public static string MigrationCompleted(int moved) => AppLocale.Get($"Moved {moved} video{(moved == 1 ? string.Empty : "s")} to your recording path.", $"已将 {moved} 个视频移动到录制路径。");
    public static string MigrationPartiallyFailed(int moved, int failed) => AppLocale.Get($"Moved {moved} video{(moved == 1 ? string.Empty : "s")}, {failed} could not be moved. See logs for details.", $"已移动 {moved} 个视频，有 {failed} 个无法移动。详情请查看日志。");
    public static string MigrationFailedUnexpectedly => AppLocale.Get("Migration failed unexpectedly.", "迁移意外失败。");

    // ---------- 嵌入到视频的章节标题 ----------
    public static string ChapterStart => AppLocale.Get("Start", "开始");
    public static string ChapterBookmark => AppLocale.Get("Bookmark", "标记");

    // ---------- FFmpeg 错误说明（FFmpegErrors.Describe） ----------
    public static string BugReportSuffix => AppLocale.Get(
        "\n\nThis is likely a bug. Please report it on our Discord or on GitHub:\nhttps://github.com/Segergren/Segra/issues",
        "\n\n这很可能是一个程序错误（bug）。请通过我们的 Discord 或 GitHub 反馈：\nhttps://github.com/Segergren/Segra/issues");
    public static string FFmpegNotPermitted => AppLocale.Get("Segra was not permitted to perform the operation.", "Segra 无权执行此操作。");
    public static string FFmpegFileNotFound => AppLocale.Get("A required file could not be found. It may have been moved or deleted while the operation was running.", "找不到所需的文件。该文件可能在操作运行期间被移动或删除。");
    public static string FFmpegDriveIoError => AppLocale.Get("A read or write error occurred while accessing your drive.", "访问你的磁盘时发生读取或写入错误。");
    public static string FFmpegSystemBusy => AppLocale.Get("The system was temporarily busy. Please try again in a moment.", "系统暂时繁忙。请稍后再试。");
    public static string FFmpegOutOfMemory => AppLocale.Get("Segra ran out of memory while processing the video.", "Segra 在处理视频时内存不足。");
    public static string FFmpegAccessDenied => AppLocale.Get("Access to a file was denied. It may be locked by another program (e.g. antivirus or a video player).", "文件访问被拒绝。该文件可能已被其他程序锁定（例如杀毒软件或视频播放器）。");
    public static string FFmpegFileInUse => AppLocale.Get("A file could not be accessed because it is currently in use by another program.", "无法访问某个文件，因为它当前正被另一个程序使用。");
    public static string FFmpegFileInTheWay => AppLocale.Get("An existing file was in the way and could not be replaced.", "已有同名文件存在，且无法将其替换。");
    public static string FFmpegUnsupportedOrCorruptSource => AppLocale.Get("The video could not be processed. The source file may be corrupted or in an unsupported format.", "无法处理该视频。源文件可能已损坏，或格式不受支持。");
    public static string FFmpegTooManyOpenFiles => AppLocale.Get("Too many files are open. Please restart Segra and try again.", "打开的文件过多。请重启 Segra 后重试。");
    public static string FFmpegTempDiskFull => AppLocale.Get("Ran out of disk space while writing temporary files. Free up space on your system drive (C:) and try again.", "写入临时文件时磁盘空间不足。请释放系统盘（C:）上的空间后重试。");
    public static string FFmpegReadOnlyDestination => AppLocale.Get("The output destination is read-only and cannot be written to.", "输出目标是只读的，无法写入。");
    public static string FFmpegProcessorClosed => AppLocale.Get("The video processing tool was closed unexpectedly before finishing.", "视频处理工具在完成前意外关闭。");
    public static string FFmpegEncoderUnsupported => AppLocale.Get("The selected encoder is not supported on this system.", "当前系统不支持所选的编码器。");
    public static string FFmpegInvalidData => AppLocale.Get("The source video appears to be corrupted or in an unexpected format.", "源视频似乎已损坏，或格式异常。");
    public static string FFmpegUnexpectedEof => AppLocale.Get("The source video ended sooner than expected.", "源视频比预期更早结束。");
    public static string FFmpegCancelled => AppLocale.Get("The operation was cancelled before it could finish.", "操作在完成前被取消。");
    public static string FFmpegInternalBug => AppLocale.Get("The video processing tool reported an internal bug.", "视频处理工具报告了内部错误。");
    public static string FFmpegUnknownError => AppLocale.Get("An unknown error occurred while processing the video.", "处理视频时发生未知错误。");
    public static string FFmpegExternalError => AppLocale.Get("An error occurred in a component used by the video processor.", "视频处理器使用的某个组件发生了错误。");
    public static string FFmpegBufferTooSmall => AppLocale.Get("The video data did not fit into an internal buffer.", "视频数据无法放入内部缓冲区。");
    public static string FFmpegBitstreamFilterMissing => AppLocale.Get("A bitstream filter required for this operation is missing.", "缺少此操作所需的比特流过滤器。");
    public static string FFmpegDecoderMissing => AppLocale.Get("A video decoder required for this file is missing.", "缺少读取此文件所需的视频解码器。");
    public static string FFmpegEncoderMissing => AppLocale.Get("A video encoder required for the output is missing.", "缺少生成输出所需的视频编码器。");
    public static string FFmpegMuxerMissing => AppLocale.Get("A component required to produce the output format is missing.", "缺少生成输出格式所需的组件。");
    public static string FFmpegDemuxerMissing => AppLocale.Get("A component required to read the input format is missing.", "缺少读取输入格式所需的组件。");
    public static string FFmpegProtocolMissing => AppLocale.Get("A protocol handler required for this operation is missing.", "缺少此操作所需的协议处理器。");
    public static string FFmpegFilterMissing => AppLocale.Get("A filter required for this operation is missing.", "缺少此操作所需的滤镜。");
    public static string FFmpegStreamMissing => AppLocale.Get("An expected video or audio stream was missing from the source file.", "源文件中缺少预期的视频或音频流。");
    public static string FFmpegInvalidOption => AppLocale.Get("An invalid option was passed to the video processor.", "向视频处理器传递了无效的选项。");
    public static string FFmpegUnsupportedFeature => AppLocale.Get("This feature is not yet supported by the video processor.", "视频处理器尚不支持此功能。");
    public static string FFmpegInputChanged => AppLocale.Get("The input changed unexpectedly during processing.", "输入在处理期间发生了意外变化。");
    public static string FFmpegOutputChanged => AppLocale.Get("The output changed unexpectedly during processing.", "输出在处理期间发生了意外变化。");
    public static string FFmpegExperimentalCodec => AppLocale.Get("This file needs an experimental codec that is not enabled.", "此文件需要未启用的实验性编解码器。");
    public static string FFmpegHttpBadRequest => AppLocale.Get("The remote server rejected the request (HTTP 400).", "远程服务器拒绝了请求（HTTP 400）。");
    public static string FFmpegHttpUnauthorized => AppLocale.Get("The remote server requires authentication (HTTP 401).", "远程服务器要求身份验证（HTTP 401）。");
    public static string FFmpegHttpForbidden => AppLocale.Get("The remote server denied access (HTTP 403).", "远程服务器拒绝了访问（HTTP 403）。");
    public static string FFmpegHttpNotFound => AppLocale.Get("The remote resource was not found (HTTP 404).", "未找到远程资源（HTTP 404）。");
    public static string FFmpegHttpTooManyRequests => AppLocale.Get("The remote server is rate-limiting requests (HTTP 429).", "远程服务器正在限制请求频率（HTTP 429）。");
    public static string FFmpegHttpClientError => AppLocale.Get("The remote server returned a client error (HTTP 4xx).", "远程服务器返回了客户端错误（HTTP 4xx）。");
    public static string FFmpegHttpServerError => AppLocale.Get("The remote server returned a server error (HTTP 5xx).", "远程服务器返回了服务器错误（HTTP 5xx）。");
    public static string FFmpegUnexpectedFailure(int exitCode) => AppLocale.Get($"Video processing failed unexpectedly (code {exitCode}).", $"视频处理意外失败（错误码 {exitCode}）。");
}
