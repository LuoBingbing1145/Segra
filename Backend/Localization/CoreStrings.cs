namespace Segra.Backend.Localization;

/// <summary>
/// 核心服务与其它：设置、账号/Discord 登录、内容迁移、存储警告、通用工具等。
/// 说明：仅存放界面可见的简体中文文案；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class CoreStrings
{
    // Discord Rich Presence：显示在用户的 Discord 个人资料中，措辞与前端预览保持一致
    public static string DiscordPresenceActivityName(string game) => $"{game} 搭配 Segra";
    public static string DiscordPresenceRecording(string game) => $"正在录制 {game}";
    public static string DiscordPresenceClipping(string game) => $"正在剪辑 {game}";

    // Discord 登录：浏览器回调页显示的标题与说明
    public const string DiscordSignInLinkExpiredTitle = "登录链接已过期";
    public const string DiscordSignInLinkExpiredMessage = "请返回 Segra，重新发起 Discord 登录。";
    public const string DiscordSignInCancelledTitle = "登录已取消";
    public const string DiscordSignInCancelledMessage = "未做任何更改。你可以关闭此标签页。";
    public const string DiscordSignedInTitle = "登录成功";
    public const string DiscordSignedInMessage = "你可以关闭此标签页并返回 Segra。";

    // 内容迁移：前端迁移浮层中的进度单位（模板：已处理 {current} / {total} {unit}）
    public const string MigrationProgressUnitVideos = "个视频";
}
