namespace Segra.Backend.Localization;

/// <summary>
/// OBS 录制、回放缓冲与录制健康检查中的用户可见提示（OBSService、RecoveryService、NvencCapsService 等）。
/// 说明：仅存放界面可见的简体中文文案；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class ObsStrings
{
    // ── 回放保存 ───────────────────────────────────────────────
    public const string ReplaySaveFailedTitle = "回放保存失败";
    public const string ReplaySavePreviousPending = "上一次回放保存仍在写入中。请在它完成后再试。";
    public const string ReplaySaveNotConfirmed = "OBS 未确认回放已写入。详情请查看日志。";
    public const string ReplaySaveMissingPath = "OBS 报告回放已保存，但未返回其路径。";
    public const string ReplaySaveInterrupted = "录制在回放保存完成前已停止。如果文件已完整写入，可在 Segra 重启后恢复。";
    public static string ReplaySaveStillWriting(double minutes) => $"回放写入已超过 {minutes:F0} 分钟，仍未完成。";
    public static string ReplaySaveWriteFailure(string logLine) => $"OBS 报告写入失败：{logLine}";

    // ── 录制器初始化与安装 ─────────────────────────────────────
    public const string RecorderErrorTitle = "录制器错误";
    public const string RecorderUpdateBlockedByGame = "由于仍有游戏在使用旧的捕获钩子，录制器无法更新。请关闭所有游戏，然后重启 Segra。";
    public const string RecorderInstallFailed = "录制器安装失败。请检查网络连接后重试。如果有游戏正在运行，请先关闭它们并重启 Segra。";
    public const string RecorderUpdateCloseGameSubtitle = "请关闭游戏并重启 Segra";
    public const string RecorderInstallFailedSubtitle = "无法安装录制器";
    public const string RecorderInitFailed = "录制器初始化失败。详情请查看日志。";
    public const string RecorderInitFailedSubtitle = "无法初始化录制器";
    public const string RecorderNotFoundTitle = "未找到录制器";
    public const string RecorderLinuxLibobsMissing = "Segra 的 Linux 录制器需要 OBS Studio 的库（libobs）。请使用包管理器安装 OBS，例如：\n\n    sudo apt install obs-studio\n\n然后重启 Segra。";
    public const string ObsStudioNotFoundSubtitle = "未找到 OBS Studio";

    // ── 录制开始 ───────────────────────────────────────────────
    public const string RecordingFailedTitle = "录制失败";
    public const string RecordingStartFailed = "无法开始录制。详情请查看日志。";
    public const string ReplayBufferFailedTitle = "回放缓冲失败";
    public const string ReplayBufferStartFailed = "无法启动回放缓冲。详情请查看日志。";
    public const string DisplayRecordingTitle = "显示器录制";
    public const string SelectedDisplayNotFound = "找不到所选的显示器，将改用主显示器。";

    // ── 磁盘空间检查 ───────────────────────────────────────────
    public const string NotEnoughDiskSpaceTitle = "磁盘空间不足";
    public const string RecordingStoppedLowDiskTitle = "录制已停止：磁盘空间不足";
    public static string DriveFreeSpace(string label, string root, double freeGb) => $"{label}（{root}）仅剩 {freeGb:F1} GB 可用空间";
    public static string RecordingStartBlockedByDrives(string drivesText) => $"无法开始录制，因为{drivesText}。请清理一些空间后重试。";
    public static string RecordingStartDriveTooFull(double freeMb) => $"无法开始录制，因为录制磁盘仅剩 {freeMb:F0} MB 可用空间。请清理一些空间后重试。";
    public static string RecordingStoppedLowDisk(double freeMb) => $"录制磁盘的可用空间不足（仅剩 {freeMb:F0} MB），因此已停止录制以安全地保存文件。请清理一些空间后再开始录制。";

    // ── 输出意外停止（MapOutputStopToMessage） ─────────────────
    public const string RecordingStoppedNoSpaceTitle = "录制已停止：磁盘空间耗尽";
    public const string RecordingStoppedNoSpace = "录制过程中磁盘空间耗尽，因此录制已停止，文件可能不完整。请清理一些空间后重试。";
    public const string RecordingStoppedHelperBlockedTitle = "录制已停止：辅助进程被阻止";
    public const string RecordingStoppedHelperBlocked = "录制辅助进程无法运行，可能被杀毒软件或安全软件阻止或删除。请将 Segra 添加到杀毒软件的排除列表中，然后重试。";
    public const string RecordingStoppedCannotWriteTitle = "录制已停止：无法写入文件夹";
    public const string RecordingStoppedCannotWrite = "Segra 无法将录制写入所选文件夹。请确认该文件夹仍然存在，并且你的账号有写入权限。";
    public const string RecordingStoppedEncoderErrorTitle = "录制已停止：编码器错误";
    public const string RecordingStoppedEncoderError = "录制过程中视频编码器出错，因此录制已停止。请更新显卡驱动，或在设置中尝试其他编码器，然后重新开始。";
    public const string RecordingStoppedHdrUnsupportedTitle = "录制已停止：编码器不支持 HDR";
    public const string RecordingStoppedHdrUnsupported = "所选编码器无法录制 HDR，因此录制已停止。请更新显卡驱动，或切换到支持 HDR 的编码器（例如 HEVC 或 AV1），然后重新开始。";
    public const string RecordingStoppedUnsupportedSettingsTitle = "录制已停止：不支持的设置";
    public const string RecordingStoppedUnsupportedSettings = "当前输出设置不受支持，因此录制已停止。请在设置中尝试其他编码器或格式，然后重新开始。";
    public const string RecordingStoppedWriteErrorTitle = "录制已停止：写入错误";
    public const string RecordingStoppedWriteError = "写入录制时发生错误，因此录制已停止，文件可能不完整。详情请查看日志。";
    public const string RecordingStoppedUnexpectedlyTitle = "录制意外停止";
    public const string RecordingStoppedUnexpectedly = "录制意外停止，文件可能不完整。详情请查看日志。";

    // ── OBS 更新 ───────────────────────────────────────────────
    public const string ObsUpdateTitle = "OBS 更新";
    public const string ObsUpdateRestartToApply = "请重启 Segra 以应用更新。";
    public const string ObsUpdateApplyFailed = "应用 OBS 更新失败。请重试。";
    public static string ObsUpdateApplied(string version) => $"OBS 已成功更新到 {version}。";

    // ── 编解码器回退 ───────────────────────────────────────────
    public const string CodecChangedTitle = "编解码器已更改";
    // friendlyName 是持久化/比较用的英文数据，仅在用户可见文本中映射软件编码器名称。
    public static string EncoderDisplayName(string? name) => name switch
    {
        "Software x264" => "软件编码 x264",
        "Software OpenH264" => "软件编码 OpenH264",
        _ => name ?? string.Empty,
    };

    public static string CodecChanged(string previousName, string? replacementName) =>
        $"编解码器 {EncoderDisplayName(previousName)} 在此系统上已不可用，可能是因为显卡被更换或禁用了。在它恢复可用之前，Segra 将使用 {EncoderDisplayName(replacementName)}。";

    // ── 文件恢复（RecoveryService） ────────────────────────────
    public const string RecoveryTypeSession = "场次录制";
    public const string RecoveryTypeClip = "剪辑";
    public const string RecoveryTypeHighlight = "精彩集锦";
    public const string RecoveryTypeReplayBuffer = "回放缓冲";
    public const string RecoveryFailed = "恢复失败";
}
