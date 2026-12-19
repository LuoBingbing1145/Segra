namespace Segra.Backend.Localization;

/// <summary>
/// 核心服务与其它：设置、账号/Discord 登录、内容迁移、存储警告、通用工具等。
/// 说明：同时存放英文与简体中文文案，经 AppLocale.Get 按当前界面语言取值；日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数保持原样。
/// </summary>
internal static class CoreStrings
{
    // Discord Rich Presence：显示在用户的 Discord 个人资料中，措辞与前端预览保持一致
    public static string DiscordPresenceActivityName(string game) => AppLocale.Get($"{game} with Segra", $"{game} 搭配 Segra");
    public static string DiscordPresenceRecording(string game) => AppLocale.Get($"Recording {game}", $"正在录制 {game}");
    public static string DiscordPresenceClipping(string game) => AppLocale.Get($"Clipping {game}", $"正在剪辑 {game}");

    // Discord 登录：浏览器回调页显示的标题与说明
    public static string DiscordSignInLinkExpiredTitle => AppLocale.Get("Sign-in link expired", "登录链接已过期");
    public static string DiscordSignInLinkExpiredMessage => AppLocale.Get("Head back to Segra and start the Discord sign-in again.", "请返回 Segra，重新发起 Discord 登录。");
    public static string DiscordSignInCancelledTitle => AppLocale.Get("Sign-in cancelled", "登录已取消");
    public static string DiscordSignInCancelledMessage => AppLocale.Get("Nothing was changed. You can close this tab.", "未做任何更改。你可以关闭此标签页。");
    public static string DiscordSignedInTitle => AppLocale.Get("You're signed in", "登录成功");
    public static string DiscordSignedInMessage => AppLocale.Get("You can close this tab and return to Segra.", "你可以关闭此标签页并返回 Segra。");

    // 内容迁移：前端迁移浮层中的进度单位（模板：已处理 {current} / {total} {unit}）
    public static string MigrationProgressUnitVideos => AppLocale.Get("videos", "个视频");
}
