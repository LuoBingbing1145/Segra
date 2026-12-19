namespace Segra.Backend.Localization;

/// <summary>
/// 游戏检测与游戏集成中的用户可见文案（游戏名、事件名、地图名等按译名表处理）。
/// 说明：仅存放界面可见的简体中文文案；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class GameStrings
{
    /// <summary>游戏集成配置更新、需要重启游戏时的弹窗标题。</summary>
    public const string GameIntegrationTitle = "游戏集成";

    /// <summary>游戏集成配置更新、需要重启游戏时的弹窗正文。</summary>
    public static string IntegrationUpdated(string gameName) => $"{gameName} 集成已更新。请重启游戏以应用更改。";

    /// <summary>游戏已启动、等待开始录制时显示的状态。</summary>
    public const string WaitingToStart = "等待开始";
}
