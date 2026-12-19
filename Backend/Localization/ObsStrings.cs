namespace Segra.Backend.Localization;

/// <summary>
/// OBS 录制、回放缓冲与录制健康检查中的用户可见提示（OBSService、RecoveryService、NvencCapsService 等）。
/// 说明：同时存放英文与简体中文文案，经 <see cref="AppLocale.Get"/> 按当前界面语言取值；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class ObsStrings
{
    // ── 回放保存 ───────────────────────────────────────────────
    public static string ReplaySaveFailedTitle => AppLocale.Get("Replay Save Failed", "回放保存失败");
    public static string ReplaySavePreviousPending => AppLocale.Get("A previous replay save is still being written. Try again once it finishes.", "上一次回放保存仍在写入中。请在它完成后再试。");
    public static string ReplaySaveNotConfirmed => AppLocale.Get("OBS did not confirm the replay was written. See the logs for details.", "OBS 未确认回放已写入。详情请查看日志。");
    public static string ReplaySaveMissingPath => AppLocale.Get("OBS reported the replay as saved but did not return its path.", "OBS 报告回放已保存，但未返回其路径。");
    public static string ReplaySaveInterrupted => AppLocale.Get("The recording stopped before the replay finished saving. If the file completed, it can be recovered when Segra restarts.", "录制在回放保存完成前已停止。如果文件已完整写入，可在 Segra 重启后恢复。");
    public static string ReplaySaveStillWriting(double minutes) => AppLocale.Get($"The replay was still being written after {minutes:F0} minutes.", $"回放写入已超过 {minutes:F0} 分钟，仍未完成。");
    public static string ReplaySaveWriteFailure(string logLine) => AppLocale.Get($"OBS reported a write failure: {logLine}", $"OBS 报告写入失败：{logLine}");

    // ── 录制器初始化与安装 ─────────────────────────────────────
    public static string RecorderErrorTitle => AppLocale.Get("Recorder Error", "录制器错误");
    public static string RecorderUpdateBlockedByGame => AppLocale.Get("The recorder could not be updated because a game is still using the old capture hook. Please close all games, then restart Segra.", "由于仍有游戏在使用旧的捕获钩子，录制器无法更新。请关闭所有游戏，然后重启 Segra。");
    public static string RecorderInstallFailed => AppLocale.Get("The recorder installation failed. Please check your internet connection and try again. If you have any games running, please close them and restart Segra.", "录制器安装失败。请检查网络连接后重试。如果有游戏正在运行，请先关闭它们并重启 Segra。");
    public static string RecorderUpdateCloseGameSubtitle => AppLocale.Get("Close your game and restart Segra", "请关闭游戏并重启 Segra");
    public static string RecorderInstallFailedSubtitle => AppLocale.Get("Could not install recorder", "无法安装录制器");
    public static string RecorderInitFailed => AppLocale.Get("Failed to initialize the recorder. Please check the logs for more details.", "录制器初始化失败。详情请查看日志。");
    public static string RecorderInitFailedSubtitle => AppLocale.Get("Could not initialize recorder", "无法初始化录制器");
    public static string RecorderNotFoundTitle => AppLocale.Get("Recorder not found", "未找到录制器");
    public static string RecorderLinuxLibobsMissing => AppLocale.Get("Segra's Linux recorder needs OBS Studio's libraries (libobs). Install OBS with your package manager, for example:\n\n    sudo apt install obs-studio\n\nThen restart Segra.", "Segra 的 Linux 录制器需要 OBS Studio 的库（libobs）。请使用包管理器安装 OBS，例如：\n\n    sudo apt install obs-studio\n\n然后重启 Segra。");
    public static string ObsStudioNotFoundSubtitle => AppLocale.Get("OBS Studio not found", "未找到 OBS Studio");

    // ── 录制开始 ───────────────────────────────────────────────
    public static string RecordingFailedTitle => AppLocale.Get("Recording failed", "录制失败");
    public static string RecordingStartFailed => AppLocale.Get("Failed to start recording. Check the log for more details.", "无法开始录制。详情请查看日志。");
    public static string ReplayBufferFailedTitle => AppLocale.Get("Replay buffer failed", "回放缓冲失败");
    public static string ReplayBufferStartFailed => AppLocale.Get("Failed to start replay buffer. Check the log for more details.", "无法启动回放缓冲。详情请查看日志。");
    public static string DisplayRecordingTitle => AppLocale.Get("Display recording", "显示器录制");
    public static string SelectedDisplayNotFound => AppLocale.Get("Could not find selected display. Defaulting to the primary display.", "找不到所选的显示器，将改用主显示器。");

    // ── 磁盘空间检查 ───────────────────────────────────────────
    public static string NotEnoughDiskSpaceTitle => AppLocale.Get("Not enough disk space", "磁盘空间不足");
    public static string RecordingStoppedLowDiskTitle => AppLocale.Get("Recording stopped: running low on disk space", "录制已停止：磁盘空间不足");
    public static string DriveFreeSpace(string label, string root, double freeGb) => AppLocale.Get($"{label} ({root}) only has {freeGb:F1} GB free", $"{label}（{root}）仅剩 {freeGb:F1} GB 可用空间");
    public static string RecordingStartBlockedByDrives(string drivesText) => AppLocale.Get($"Recording cannot start because {drivesText}. Free up some space and try again.", $"无法开始录制，因为{drivesText}。请清理一些空间后重试。");
    public static string RecordingStartDriveTooFull(double freeMb) => AppLocale.Get($"Recording cannot start because the recording drive only has {freeMb:F0} MB free. Free up some space and try again.", $"无法开始录制，因为录制磁盘仅剩 {freeMb:F0} MB 可用空间。请清理一些空间后重试。");
    public static string RecordingStoppedLowDisk(double freeMb) => AppLocale.Get($"The recording drive is running low on space ({freeMb:F0} MB free), so recording was stopped to save the file safely. Free up some space before recording again.", $"录制磁盘的可用空间不足（仅剩 {freeMb:F0} MB），因此已停止录制以安全地保存文件。请清理一些空间后再开始录制。");

    // ── 输出意外停止（MapOutputStopToMessage） ─────────────────
    public static string RecordingStoppedNoSpaceTitle => AppLocale.Get("Recording stopped: out of disk space", "录制已停止：磁盘空间耗尽");
    public static string RecordingStoppedNoSpace => AppLocale.Get("The drive ran out of space while recording, so the recording was stopped and may be incomplete. Free up some space and try again.", "录制过程中磁盘空间耗尽，因此录制已停止，文件可能不完整。请清理一些空间后重试。");
    public static string RecordingStoppedHelperBlockedTitle => AppLocale.Get("Recording stopped: helper process blocked", "录制已停止：辅助进程被阻止");
    public static string RecordingStoppedHelperBlocked => AppLocale.Get("The recording helper process could not run. It may have been blocked or removed by antivirus or security software. Add Segra to your antivirus exclusions and try again.", "录制辅助进程无法运行，可能被杀毒软件或安全软件阻止或删除。请将 Segra 添加到杀毒软件的排除列表中，然后重试。");
    public static string RecordingStoppedCannotWriteTitle => AppLocale.Get("Recording stopped: cannot write to folder", "录制已停止：无法写入文件夹");
    public static string RecordingStoppedCannotWrite => AppLocale.Get("Segra could not write the recording to your selected folder. Make sure the folder still exists and that your account is allowed to write to it.", "Segra 无法将录制写入所选文件夹。请确认该文件夹仍然存在，并且你的账号有写入权限。");
    public static string RecordingStoppedEncoderErrorTitle => AppLocale.Get("Recording stopped: encoder error", "录制已停止：编码器错误");
    public static string RecordingStoppedEncoderError => AppLocale.Get("The video encoder failed while recording, so the recording was stopped. Update your graphics drivers or try a different encoder in settings, then start again.", "录制过程中视频编码器出错，因此录制已停止。请更新显卡驱动，或在设置中尝试其他编码器，然后重新开始。");
    public static string RecordingStoppedHdrUnsupportedTitle => AppLocale.Get("Recording stopped: HDR not supported by encoder", "录制已停止：编码器不支持 HDR");
    public static string RecordingStoppedHdrUnsupported => AppLocale.Get("The recording stopped because the selected encoder cannot record HDR. Update your graphics drivers, or switch to an encoder that supports HDR (such as HEVC or AV1), then start again.", "所选编码器无法录制 HDR，因此录制已停止。请更新显卡驱动，或切换到支持 HDR 的编码器（例如 HEVC 或 AV1），然后重新开始。");
    public static string RecordingStoppedUnsupportedSettingsTitle => AppLocale.Get("Recording stopped: unsupported settings", "录制已停止：不支持的设置");
    public static string RecordingStoppedUnsupportedSettings => AppLocale.Get("The recording stopped because the current output settings are not supported. Try a different encoder or format in settings, then start again.", "当前输出设置不受支持，因此录制已停止。请在设置中尝试其他编码器或格式，然后重新开始。");
    public static string RecordingStoppedWriteErrorTitle => AppLocale.Get("Recording stopped: write error", "录制已停止：写入错误");
    public static string RecordingStoppedWriteError => AppLocale.Get("An error occurred while writing the recording, so it was stopped and may be incomplete. Check the log for more details.", "写入录制时发生错误，因此录制已停止，文件可能不完整。详情请查看日志。");
    public static string RecordingStoppedUnexpectedlyTitle => AppLocale.Get("Recording stopped unexpectedly", "录制意外停止");
    public static string RecordingStoppedUnexpectedly => AppLocale.Get("Recording was stopped unexpectedly and the file may be incomplete. Check the log for more details.", "录制意外停止，文件可能不完整。详情请查看日志。");

    // ── OBS 更新 ───────────────────────────────────────────────
    public static string ObsUpdateTitle => AppLocale.Get("OBS Update", "OBS 更新");
    public static string ObsUpdateRestartToApply => AppLocale.Get("Please restart Segra to apply the update.", "请重启 Segra 以应用更新。");
    public static string ObsUpdateApplyFailed => AppLocale.Get("Failed to apply OBS update. Please try again.", "应用 OBS 更新失败。请重试。");
    public static string ObsUpdateApplied(string version) => AppLocale.Get($"OBS update to {version} applied successfully.", $"OBS 已成功更新到 {version}。");

    // ── 编解码器回退 ───────────────────────────────────────────
    public static string CodecChangedTitle => AppLocale.Get("Codec changed", "编解码器已更改");
    // friendlyName 是持久化/比较用的英文数据，仅在用户可见文本中映射软件编码器名称。
    public static string EncoderDisplayName(string? name) => name switch
    {
        "Software x264" => AppLocale.Get("Software x264", "软件编码 x264"),
        "Software OpenH264" => AppLocale.Get("Software OpenH264", "软件编码 OpenH264"),
        _ => name ?? string.Empty,
    };

    public static string CodecChanged(string previousName, string? replacementName) =>
        AppLocale.Get(
            $"The codec {EncoderDisplayName(previousName)} is no longer available on this system, likely because the GPU was changed or disabled. Segra will use {EncoderDisplayName(replacementName)} until it is available again.",
            $"编解码器 {EncoderDisplayName(previousName)} 在此系统上已不可用，可能是因为显卡被更换或禁用了。在它恢复可用之前，Segra 将使用 {EncoderDisplayName(replacementName)}。");

    // ── 文件恢复（RecoveryService） ────────────────────────────
    public static string RecoveryTypeSession => AppLocale.Get("Session Recording", "场次录制");
    public static string RecoveryTypeClip => AppLocale.Get("Clip", "剪辑");
    public static string RecoveryTypeHighlight => AppLocale.Get("Highlight", "精彩集锦");
    public static string RecoveryTypeReplayBuffer => AppLocale.Get("Replay Buffer", "回放缓冲");
    public static string RecoveryFailed => AppLocale.Get("Recovery failed", "恢复失败");
}
