namespace Segra.Backend.Localization;

/// <summary>
/// 后端发往前端的弹窗与通用消息（MessageService）。
/// 说明：每个成员同时提供英文与简体中文，经 <see cref="AppLocale.Get"/> 按当前界面语言取值。
/// 日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class MessageStrings
{
    // 正在录制的场次：快照打开失败的提示与弹窗。
    public static string RecordingNotInProgress => AppLocale.Get("No session recording is in progress.", "当前没有正在录制的场次。");
    public static string RecordingOpenFailedMessage => AppLocale.Get("Could not open the recording.", "无法打开该录制。");
    public static string RecordingOpenFailedTitle => AppLocale.Get("Could not open the recording", "无法打开录制");
    public static string RecordingOpenFailedDescription => AppLocale.Get("The session being recorded could not be opened. Check the log for more details.", "无法打开正在录制的场次，请查看日志了解详情。");

    // 选择存储位置时原生文件夹对话框的标题/描述。
    public static string SelectVideoLocationFolderPrompt => AppLocale.Get("Select a folder to set as the video location.", "选择要设为视频保存位置的文件夹。");
    public static string SelectCacheFolderPrompt => AppLocale.Get("Select a folder for metadata, thumbnails, and waveforms.", "选择用于存放元数据、缩略图和波形的文件夹。");

    // 选择游戏可执行文件：对话框标题、筛选器说明与失败弹窗。
    public static string SelectGameExecutableTitle => AppLocale.Get("Select Game Executable", "选择游戏可执行文件");
    public static string ExecutableFilesFilterDescription => AppLocale.Get("Executable Files (*.exe)", "可执行文件 (*.exe)");
    public static string SelectGameExecutableError(string reason) => AppLocale.Get($"Failed to select game executable: {reason}", $"无法选择游戏可执行文件：{reason}");

    // 通用弹窗。
    public static string ErrorModalTitle => AppLocale.Get("Error", "错误");
}
