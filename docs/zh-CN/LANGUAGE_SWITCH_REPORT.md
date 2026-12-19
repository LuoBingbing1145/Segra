# Segra 2.0.3 应用内语言切换（English / 简体中文）实现与验证报告

> 分支：`feat/language-switch`（基于 `zh-CN` 分支 f23cb70 / 官方 v2.0.3 基线）。日期：2026-12-20。
> 目标：在软件设置内自由切换界面语言，切换即时生效、无需重启或刷新；默认英文；只提供 English 与简体中文；重启后保持上次选择。

## 1. 结果概览

- 新增设置项：**设置 → 偏好设置 → 语言（Language）**，下拉选项为 `English` 与 `简体中文`，位于“应用”卡片的第一个位置。
- **默认英文**：全新用户数据（或旧设置文件没有 `language` 字段）启动后界面为英文，设置文件写入 `"language": "en"`；任何未知值也回退英文。
- **即时生效**：切换后界面文案立刻整体换语言，页面不刷新、不重启、不丢失当前页面与弹窗状态；`<html lang>` 同步更新。
- **持久化**：语言写入 `%APPDATA%\Segra\settings.json` 的 `language` 字段，由后端保存；重启后直接以保存的语言启动（首帧即缓存的语言，不会先显示另一种语言）。
- **后端文案同步切换**：托盘菜单、弹窗/通知、进度与错误提示、Discord 卡片文案、原生对话框标题等全部改为按运行时语言取值；日志中可看到 `Language changed from 'en' to 'zh-CN'` 与随后的设置保存。
- 已部署到本机 `%LOCALAPPDATA%\Segra\current`（Segra.exe 2.0.3）。用户数据的运行验证在隔离目录完成，结束后已原样恢复。

## 2. 实现机制

### 2.1 前端（React + TypeScript）

| 文件 | 改动 |
| --- | --- |
| `Frontend/src/i18n/index.ts` | 新增 `Locale`（`'en' \| 'zh-CN'`）、`DEFAULT_LOCALE = 'en'`、`normalizeLocale`、`getLocale`、`setLocale`、`subscribeLocale`、`useLocale()`；`t()` 改为从当前语言词典取值，缺词条回退英文再回退 key；`setLocale` 同步 `document.documentElement.lang` 并通知订阅者。 |
| `Frontend/src/i18n/locales/en/*` | 新增与 `zh-CN` 同构的 12 个英文分片 + 汇总 `index.ts`。英文优先还原官方 `v2.0.3` 原文；`en` 通过 `satisfies Record<keyof typeof zhCN, string>` 约束，缺 key 在 `tsc` 阶段即报错。 |
| `Frontend/src/Models/types.ts` | `Settings` 增加 `language: AppLanguage`（`'en' \| 'zh-CN'`）；`initialSettings.language = 'en'`。 |
| `Frontend/src/Context/SettingsContext.tsx` | 首次渲染前用缓存设置里的语言调用 `setLocale`；`useEffect` 监听 `settings.language`（用户切换、后端广播均经过这里）同步 `setLocale`。 |
| `Frontend/src/App.tsx` | 根组件调用 `useLocale()` 订阅语言变化：切换后整棵界面树重新渲染，全部 `t()` 文案即时更新。 |
| `Frontend/src/Components/SegmentCard.tsx`、`Frontend/src/Components/ContentPage.tsx` | 被 `React.memo` 包裹的 `SegmentCard` 内部订阅 `useLocale()`；`ContentPage` 的游戏筛选 `useMemo`（含“已导入”显示名）加入 `locale` 依赖。 |
| `Frontend/src/Components/Settings/GameDetectionSection.tsx`、`GameIntegrationsSection.tsx` | 修复两处模块加载时就求值的文案（`RECORD_OPTIONS`、`DEFAULT_SUMMARY`、Overwatch 的 `betaNote`）：改为渲染时求值/存 key 渲染时 `t()`，否则切换后仍显示旧语言。 |
| `Frontend/src/Components/Settings/PreferencesSection.tsx` | “应用”卡片新增语言下拉（`English` / `简体中文`，语言自称不随界面语言变化），`onChange` 调用 `updateSettings({ language })`。 |
| `Frontend/src/Utils/ContentFormat.ts`、`Components/MergeModal.tsx`、`Components/ReleaseNotesModal.tsx`、`Pages/video.tsx` | 日期/时间/星期的 `Intl` 格式跟随语言：英文用 `en-US`（英文月份/星期、12 小时制），中文用 `zh-CN`（中文月份/星期、24 小时制）；日期仍用中性 `YYYY-MM-DD`。 |
| `Frontend/index.html` | 默认 `<html lang="en">`（运行时由 `setLocale` 更新）。 |

切换数据流：用户选择语言 → `updateSettings({ language })` 立即更新本地设置与界面 → `UpdateSettings` 发往后端 → 后端保存 `settings.json` 并广播完整 `Settings` → 前端 `Settings` 消息合并回设置（幂等）。语言状态只来自 `settings.language` 一个来源，不新增 localStorage 键，不改任何已有存储键或协议字段。

### 2.2 后端（C# / .NET）

| 文件 | 改动 |
| --- | --- |
| `Backend/Localization/AppLocale.cs`（新增） | 运行时语言开关：`English = "en"`、`SimplifiedChinese = "zh-CN"`、`CurrentLanguage`（默认英文）、`IsSimplifiedChinese`、`Normalize`（未知值回退英文）、`SetLanguage`、`Get(english, simplifiedChinese)`。 |
| `Backend/Core/Models/Settings.cs` | 新增 `[JsonPropertyName("language")] Language`，默认 `"en"`；setter 规范化后在单例自身被赋值时调用 `AppLocale.SetLanguage`（反序列化的临时副本不触发）。 |
| `Backend/Core/SettingsService.cs` | `TryLoadSettingsFile` 成功后应用已保存语言；`UpdateSettingsInstance` 检测到 `Language` 变化时记录日志、赋值到单例（触发全局切换）并走既有 `EndBulkUpdateAndSaveSettings` 保存与广播。 |
| `Backend/Localization/{Core,Game,Message,Obs,Media,Tray}Strings.cs` | 6 个文案类共 **222 个成员**全部由单一中文改为 `AppLocale.Get("官方英文原文", "原中文")`（带参数成员分别插值）；成员名、签名、中文译文原样保留。 |
| `Backend/Media/FFmpegService.cs` | `BugReportSuffix` 原为 `const` 引用文案成员，因文案改为运行时取值，改为只读静态属性。 |
| `Backend/Recorder/OBSService.cs` | 多磁盘空间不足提示的列表分隔符按语言取 `；`（中文）或 `; `（英文）。 |
| `Backend/Auth/DiscordLoginService.cs` | 浏览器回调页 `<html lang>` 跟随 `AppLocale.CurrentLanguage`（回调页标题/正文已由 `CoreStrings` 输出双语）。 |

托盘菜单（`WindowsTrayMenu.Show`）本来就是每次右键时动态读取 `TrayStrings`，因此下一次打开即用新语言，无需重建菜单。设置更新后的广播由既有 `MessageService.SendSettingsToFrontend` 完成，未改 WebSocket 方法名或载荷结构。

## 3. 词典与词条统计

- 前端：`zh-CN` 与 `en` 各 **751 条**（上一轮 750 条 + 新增 `settings.preferences.language`）：12 个分片数量逐一相同（audio 9、auth 5、cards 95、common 0、library 85、misc 12、navigation 8、settingsGames 106、settingsGeneral 130、settingsLibrary 131、settingsRecording 119、video 51）。
- `node scripts/i18n-check.mjs`：缺词条 0、多词条 0、重复 key 0、分片 key 不一致 0、中英占位符不一致 0、未使用词条 0。报告见 `docs/zh-CN/verification/language-switch/i18n-check-report.json`。
- 后端文案类：CoreStrings 10、GameStrings 3、MediaStrings 107、MessageStrings 10、ObsStrings 57、TrayStrings 35 = **222 个成员**，`AppLocale.Get` 调用数逐类对齐（ObsStrings 57 个成员中含一处参数化方法内部两处取值）。
- `scripts/i18n-check.mjs` 已升级为双语校验（两侧 key 集合、分片顺序、占位符、后端 `AppLocale.Get` 统计）。

## 4. 验证记录

### 4.1 构建与静态检查

| 检查 | 结果 |
| --- | --- |
| `npm run build`（`tsc -b && vite build`，Frontend） | 成功，0 类型错误 |
| `npm run lint`（Frontend） | 通过，0 错误 |
| `npm run format:check`（Frontend） | 通过（`All matched files use Prettier code style!`） |
| `dotnet build Segra.csproj -c Release -f net10.0-windows10.0.19041.0 -p:Version=2.0.3`（.NET SDK 10.0.405） | **0 警告 0 错误** |
| `dotnet format Segra.csproj --verify-no-changes --no-restore` | 通过（无差异） |
| `dotnet publish ... --self-contained -r win-x64 -o publish\zh-CN -p:Version=2.0.3` | 成功；已部署到 `%LOCALAPPDATA%\Segra\current`，`Segra.dll` SHA256 与发布产物一致 |
| `node scripts/i18n-check.mjs` | 通过（见第 3 节） |

### 4.2 运行验证（隔离用户数据，WebView2 远程调试端口 9223）

验证脚本：`scripts/language-switch-smoke.mjs`（只通过页面点击/读取并截图）。验证前将 `%APPDATA%\Segra`、`%APPDATA%\obs-studio`、`%LOCALAPPDATA%\Photino` 临时移走以空数据启动部署后的 `%LOCALAPPDATA%\Segra\current\Segra.exe`；结束后全部还原。

1. **首次启动默认英文**：侧栏/空状态全英文（`Full Sessions`、`Replay Buffer`、`Clips`、`Highlights`、`Settings`、`No sessions yet` …），首屏无任何中文；`<html lang> = en`；`settings.json` 为 `"language": "en"`。截图 `01-default-english.png`。
2. **设置页语言项**：Settings → Preferences → App 卡片第一个字段为 `Language = English`；下拉含 `English` 与 `简体中文`。截图 `02-preferences-english.png`。
3. **即时切换（English → 简体中文）**：选择后未刷新页面（切换前写入的 `window.__lswMarker` 仍在）、未重启；界面立即全中文（设置页标题“设置”、分组“账号/录制/剪辑/存储/游戏/偏好设置/高级”、卡片“应用/语言/开机时启动/关闭按钮/音效音量”、侧栏“完整录制/回放缓冲/剪辑/精彩集锦/设置”）；`<html lang> = zh-CN`；`settings.json` 变为 `"language": "zh-CN"`；应用日志出现 `Language changed from 'en' to 'zh-CN'`。截图 `03-preferences-chinese.png`。
4. **中文其它区域**：设置 → 录制、设置 → 剪辑 分组为中文；返回“完整录制”侧栏页为空状态中文。截图 `04-settings-recording-chinese.png`。
5. **切回英文（简体中文 → English）**：同样未刷新页面（标记仍在）、未重启；界面立即恢复英文；`<html lang> = en`；`settings.json` 变回 `"language": "en"`；日志出现 `Language changed from 'zh-CN' to 'en'`。截图 `06-back-to-english.png`。
6. **重启保持中文**：切到简体中文 → 结束进程 → 重新启动（同一隔离数据）→ 首屏与设置语言均为中文，`<html lang> = zh-CN`，文件仍为 `"language": "zh-CN"`。截图 `restart-zh-CN.png`。
7. **重启保持英文**：切回英文 → 结束进程 → 重新启动 → 首屏与设置语言均为英文，`<html lang> = en`，文件为 `"language": "en"`。截图 `restart-en.png`。
8. `--mode roundtrip` 共 **17 项断言全部 PASS**；`set`/`expect` 各阶段 3–4 项全部 PASS。原始断言记录见同目录 `report-*.json`，界面文本见 `*.txt`。

### 4.3 后端文案运行时切换（反射探测）

用临时 .NET 10 控制台程序加载 `publish\zh-CN\Segra.dll`，通过反射调用 `AppLocale.SetLanguage` 并按 `en → zh-CN → en` 读取各文案类共 14 个代表性成员（托盘 4 项、弹窗/通用消息 4 项、Discord 3 项、游戏 1 项、OBS 2 项、媒体 2 项，含带参数方法），每次都返回对应语言：

- en：`TrayOpen => Open Segra`、`TrayQuit => Quit Segra`、`TrayStopRecording => Stop recording`、`TrayRecordGamesAutomatically => Record games automatically`、`RecordingOpenFailedTitle => Could not open the recording`、`ErrorModalTitle => Error`、`SelectGameExecutableError("boom") => Failed to select game executable: boom`、`DiscordPresenceRecording("Dota 2") => Recording Dota 2`、`DiscordSignInLinkExpiredTitle => Sign-in link expired`、`WaitingToStart => Waiting to start`、`NotEnoughDiskSpaceTitle => Not enough disk space`、`DriveFreeSpace(...) => C: (C:\\) only has 3.5 GB free`、`BugReportSuffix`、`Done => Done`。
- zh-CN：对应为 `打开 Segra / 退出 Segra / 停止录制 / 自动录制游戏 / 无法打开录制 / 错误 / 无法选择游戏可执行文件：boom / 正在录制 Dota 2 / 登录链接已过期 / 等待开始 / 磁盘空间不足 / C:（C:\\) 仅剩 3.5 GB 可用空间 / 这很可能是一个程序错误…… / 完成`。
- 再次切回 en 全部恢复英文。探测程序与临时项目已删除，未写入仓库。

## 5. 已知边界与说明

- **不追溯已发出的消息**：切换前已经发送/显示中的后端消息、进度文本、已打开的弹窗内容不会中途改写；切换后新产生的消息使用新语言。前端界面文案全部即时更新。
- **系统原生对话框**：文件夹选择/文件选择等由 Windows 提供的部分按钮与窗口外框文本由系统语言决定，应用只控制可本地化的标题/描述并在打开时按当下语言取。
- **第三方库与系统组件**：OBS、FFmpeg 原始报错、游戏名/地图名/英雄名、编码器名等仍保持原文（与上一轮本地化规范一致）。
- **未重测的链路**：本次未进行真实游戏录制/回放保存/剪辑/上传/Discord 登录等硬件与账号流程；语言切换只改显示层与设置字段，不改录制/剪辑/上传管线参数。托盘菜单为每次右键动态构建，本次通过反射确认其文案逐语言返回，但未对原生托盘右键菜单截图。
- **多显示器/小屏布局**：语言下拉复用现有 `DropdownSelect`，与同卡片其它下拉同宽同高；中英文名字长度差异不会撑破布局（已截图确认 1344×726 与默认窗口）。
- **旧用户数据**：升级前的中文版用户设置里没有 `language` 字段，升级后以**默认英文**启动；进入 设置 → 偏好设置 → 语言 选择“简体中文”即切回，并可被记住。用户原有设置/录像数据不被迁移或修改（仅新增 `language` 字段）。
- **回滚**：源码在 `feat/language-switch` 分支（本地提交）；旧中文版发布产物备份在 `publish\zh-CN-pre-language-switch`；官方英文版备份与 `scripts/restore-official-en.ps1` 仍可用。`scripts/deploy-zh-cn.ps1` 可按原流程重新部署当前分支产物。

## 6. 主要改动文件

- 新增：`Backend/Localization/AppLocale.cs`、`Frontend/src/i18n/locales/en/*`（12 分片 + 汇总）、`scripts/language-switch-smoke.mjs`、本报告与验证产物。
- 修改（后端）：`Backend/Core/Models/Settings.cs`、`Backend/Core/SettingsService.cs`、`Backend/Localization/{Core,Game,Message,Obs,Media,Tray}Strings.cs`、`Backend/Media/FFmpegService.cs`、`Backend/Recorder/OBSService.cs`、`Backend/Auth/DiscordLoginService.cs`。
- 修改（前端）：`Frontend/src/i18n/index.ts`、`Frontend/src/i18n/locales/zh-CN/settingsGeneral.ts`、`Frontend/src/Models/types.ts`、`Frontend/src/Context/SettingsContext.tsx`、`Frontend/src/App.tsx`、`Frontend/src/Components/{SegmentCard,ContentPage}.tsx`、`Frontend/src/Components/Settings/{PreferencesSection,GameDetectionSection,GameIntegrationsSection}.tsx`、`Frontend/src/Utils/ContentFormat.ts`、`Frontend/src/Components/{MergeModal,ReleaseNotesModal}.tsx`、`Frontend/src/Pages/video.tsx`、`Frontend/index.html`。
- 工具/文档：`scripts/i18n-check.mjs`、`docs/zh-CN/LANGUAGE_SWITCH_REPORT.md`、`docs/zh-CN/LOCALIZATION_REPORT.md`（顶部加后续更新说明）、`docs/zh-CN/verification/language-switch/`。
