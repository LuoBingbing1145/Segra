namespace Segra.Backend.Localization;

/// <summary>
/// 托盘菜单、原生对话框与系统集成（WindowsTrayMenu、Program、Platform、UpdateService、StartupService、HotkeyBroker、StorageWarningService 等）。
/// 说明：同时存放英文与简体中文文案，经 AppLocale.Get 按当前界面语言取值；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class TrayStrings
{
    // 托盘菜单（WindowsTrayMenu）
    public static string TrayOpen => AppLocale.Get("Open Segra", "打开 Segra");
    public static string TrayStopRecording => AppLocale.Get("Stop recording", "停止录制");
    public static string TrayStartDisplayRecording => AppLocale.Get("Start display recording", "开始录制显示器");
    public static string TraySaveReplay => AppLocale.Get("Save replay", "保存回放");
    public static string TrayRecordGamesAutomatically => AppLocale.Get("Record games automatically", "自动录制游戏");
    public static string TrayResetWindowSize => AppLocale.Get("Reset window size", "重置窗口大小");
    public static string TrayQuit => AppLocale.Get("Quit Segra", "退出 Segra");

    // 启动时内容/缓存文件夹不可访问的回退提示（Program）
    public static string RecordingFolderUnavailableTitle => AppLocale.Get("Recording folder unavailable", "录制文件夹不可用");

    public static string RecordingFolderUnavailableDescription(string unreachableFolder, string fallbackFolder) =>
        AppLocale.Get($"The recording folder '{unreachableFolder}' could not be accessed. Segra will use '{fallbackFolder}' instead. You can change it in Settings.", $"无法访问录制文件夹“{unreachableFolder}”。Segra 将改用“{fallbackFolder}”。你可以在设置中更改此文件夹。");

    public static string CacheFolderUnavailableTitle => AppLocale.Get("Cache folder unavailable", "缓存文件夹不可用");

    public static string CacheFolderUnavailableDescription(string unreachableFolder, string fallbackFolder) =>
        AppLocale.Get($"The cache folder '{unreachableFolder}' could not be accessed. Segra will use '{fallbackFolder}' instead. You can change it in Settings.", $"无法访问缓存文件夹“{unreachableFolder}”。Segra 将改用“{fallbackFolder}”。你可以在设置中更改此文件夹。");

    // 更新进度消息（UpdateService 发送给前端的 UpdateProgress.message）与更新日志占位文案
    public static string UpdateDownloadStarting(string version) => AppLocale.Get($"Starting download of update to version {version}...", $"开始下载版本 {version} 的更新…");

    public static string UpdateReadyToInstall(string version) => AppLocale.Get($"Update to version {version} is ready to install", $"版本 {version} 的更新已准备好安装");

    public static string UpdateDownloadingProgress(int progress) => AppLocale.Get($"Downloading update: {progress}% complete", $"正在下载更新：已完成 {progress}%");

    public static string UpdateDownloadCompletePreparingInstall => AppLocale.Get("Download complete, preparing to install", "下载完成，正在准备安装");

    public static string NoReleaseNotesAvailable(string version) => AppLocale.Get($"No release notes available for version {version}", $"版本 {version} 暂无更新日志");

    // Linux 无法枚举显示器时回退显示的设备名称（LinuxPlatform）
    public static string FallbackDisplayName => AppLocale.Get("Display", "显示器");

    // 录制器健康检查弹窗（RecorderHealthService）
    public static string RecorderNeedsRestartTitle => AppLocale.Get("Recorder needs a restart", "录制器需要重启");
    public static string RecorderNeedsRestartDescription => AppLocale.Get("The recorder stopped working, usually because the graphics driver was reset. Segra will restart now to recover.", "录制器已停止工作，通常是由于显卡驱动被重置。Segra 现在将重启以恢复录制。");

    // 存储上限确认弹窗（StorageWarningService，发送给前端的 StorageWarning）
    public static string StorageLimitWarningTitle => AppLocale.Get("Storage Limit Warning", "存储上限警告");

    public static string StorageLimitContentFolderDescription(double folderSizeGb, int storageLimitGb) =>
        AppLocale.Get($"The selected folder contains {folderSizeGb:F2} GB of content, which exceeds your storage limit of {storageLimitGb} GB.\n\nOlder recordings may be automatically deleted to stay within the limit.\n\nDo you want to use this folder anyway?", $"所选文件夹包含 {folderSizeGb:F2} GB 的内容，超出了你 {storageLimitGb} GB 的存储上限。\n\n较早的录制可能会被自动删除，以保持在存储上限以内。\n\n仍要使用此文件夹吗？");

    public static string StorageLimitUseFolder => AppLocale.Get("Use Folder", "使用此文件夹");
    public static string StorageLimitCancel => AppLocale.Get("Cancel", "取消");

    public static string StorageLimitImportDescription(double importSizeGb, double currentFolderSizeGb, double projectedSizeGb, int storageLimitGb) =>
        AppLocale.Get($"Importing these files ({importSizeGb:F2} GB) will exceed your storage limit.\n\nCurrent folder size: {currentFolderSizeGb:F2} GB\nFiles to import: {importSizeGb:F2} GB\nProjected total: {projectedSizeGb:F2} GB\nStorage limit: {storageLimitGb} GB\n\nOlder recordings may be automatically deleted to make room.\n\nDo you want to continue with the import?", $"导入这些文件（{importSizeGb:F2} GB）将超出你的存储上限。\n\n当前文件夹大小：{currentFolderSizeGb:F2} GB\n待导入文件：{importSizeGb:F2} GB\n预计总计：{projectedSizeGb:F2} GB\n存储上限：{storageLimitGb} GB\n\n较早的录制可能会被自动删除以腾出空间。\n\n仍要继续导入吗？");

    public static string StorageLimitImportAnyway => AppLocale.Get("Import Anyway", "仍然导入");

    // 磁盘空间不足弹窗中的磁盘标签（StorageService 提供给 OBSService 拼接提示）
    public static string SystemDriveLabel => AppLocale.Get("System drive", "系统盘");
    public static string TempDriveLabel => AppLocale.Get("Temp drive", "临时文件夹所在磁盘");

    // 快捷键辅助程序（HotkeyBrokerInstaller 的退出说明与异常、HotkeyBrokerSetup 的弹窗标题）
    public static string HelperMissingFromInstall => AppLocale.Get("The helper is missing from this Segra install. Reinstalling Segra restores it.", "此 Segra 安装中缺少辅助程序。重新安装 Segra 即可恢复。");
    public static string HelperSignatureRejected => AppLocale.Get("The helper failed the signature check, so it was not installed.", "辅助程序未通过签名校验，因此未安装。");
    public static string HelperFileOperationFailed => AppLocale.Get("Windows refused to change the helper in Program Files. Close Segra.Hotkeys.exe and try again.", "Windows 拒绝更改 Program Files 中的辅助程序。请关闭 Segra.Hotkeys.exe 后重试。");

    public static string HelperExitedWithCode(int exitCode) => AppLocale.Get($"The helper exited with code {exitCode}.", $"辅助程序已退出，退出代码为 {exitCode}。");

    public static string HelperExecutablePathUnresolved => AppLocale.Get("Could not resolve the Segra executable path.", "无法解析 Segra 可执行文件的路径。");
    public static string ElevatedHelperDidNotStart => AppLocale.Get("The elevated helper did not start.", "无法启动以管理员权限运行的辅助程序。");
    public static string HotkeyHelperFailedTitle => AppLocale.Get("Hotkey helper failed", "快捷键辅助程序安装失败");

    // HEVC 扩展安装失败弹窗（HevcExtensionInstaller）
    public static string HevcExtensionInstallFailedTitle => AppLocale.Get("HEVC extension install failed", "HEVC 扩展安装失败");
}
