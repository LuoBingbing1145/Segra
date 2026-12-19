namespace Segra.Backend.Localization;

/// <summary>
/// 运行时界面语言（英文 / 简体中文）。
/// 说明：这是后端文案的唯一语言开关。默认英文；设置加载或用户在设置页切换语言时更新。
/// 所有日志、内部标识、协议字段、命令行参数与 OBS/FFmpeg 参数不经过这里。
/// </summary>
internal static class AppLocale
{
    public const string English = "en";
    public const string SimplifiedChinese = "zh-CN";

    /// <summary>当前界面语言，值为 <see cref="English"/> 或 <see cref="SimplifiedChinese"/>。</summary>
    public static string CurrentLanguage { get; private set; } = English;

    public static bool IsSimplifiedChinese => CurrentLanguage == SimplifiedChinese;

    /// <summary>把外部传入（settings.json 或前端）的语言值规范为受支持的值，未知值一律回退英文。</summary>
    public static string Normalize(string? language)
    {
        if (string.IsNullOrWhiteSpace(language)) return English;
        return language.Trim().Equals(SimplifiedChinese, StringComparison.OrdinalIgnoreCase)
            || language.Trim().Equals("zh", StringComparison.OrdinalIgnoreCase)
            ? SimplifiedChinese
            : English;
    }

    public static void SetLanguage(string? language)
    {
        CurrentLanguage = Normalize(language);
    }

    /// <summary>
    /// 按当前语言取文案。每个用户可见文案同时提供英文（官方原文）与简体中文两种写法。
    /// 参数化的句子在调用处分别插值，例如：AppLocale.Get($"Failed to save {name}", $"无法保存 {name}")。
    /// </summary>
    public static string Get(string english, string simplifiedChinese) =>
        IsSimplifiedChinese ? simplifiedChinese : english;
}
