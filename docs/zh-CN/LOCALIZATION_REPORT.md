# Segra 2.0.3 简体中文本地化报告

> **后续更新（2026-12-20，分支 `feat/language-switch`）**：已新增应用内语言切换（English / 简体中文，默认英文，切换即时生效、重启保持）。本文档记录其前一轮“单语简体中文本地化”的实现与验证；其中“默认固定简体中文”等描述以 [LANGUAGE_SWITCH_REPORT.md](LANGUAGE_SWITCH_REPORT.md) 为准。
>
> 基线：标签 `v2.0.3`（`4f2de496`），分支 `zh-CN`（fork：`LuoBingbing1145/Segra`）。未基于 `main`（2.1 开发内容）。

## 1. 结果概览

- 界面默认显示**简体中文**，所有源码级改动均可在 [fork 的 zh-CN 分支](https://github.com/LuoBingbing1145/Segra/tree/zh-CN) 查看。
- 本机官方安装目录 `%LOCALAPPDATA%\Segra\current` 已部署为中文版；桌面/开始菜单/开机启动的 Segra 快捷方式仍然指向它，直接启动即中文界面。
- 官方英文版完整备份在 `Segra-zh-CN-delivery\backup\official-current-2.0.3`，运行 [restore-official-en.ps1](../scripts/restore-official-en.ps1) 可一键回滚。
- `%APPDATA%\Segra` 的用户设置**未被修改**：运行验证在隔离的临时数据目录中进行，验证后已还原原始数据（103 个文件 SHA256 全部与备份一致）。
- 官方 HotkeyBroker（`Segra.Hotkeys.exe`）与 OBS/FFmpeg 运行库保持官方原文件不动，只替换 Segra 主程序产物。

## 2. 改动概述

| 层 | 改动 | 数量 |
| --- | --- | --- |
| 前端 | 修改 `Frontend/src` 下 TS/TSX 源文件 | 64 个 |
| 前端 | 新增轻量 i18n 入口与中文词典分片（`Frontend/src/i18n/`） | 14 个文件，12 个功能域分片 |
| 前端 | 新增编码器显示映射工具 `Frontend/src/Utils/EncoderDisplay.ts` | 1 个 |
| 前端 | `Frontend/index.html`：`lang="zh-CN"`、中文字体回退栈 | 1 个 |
| 前端词典 | 简体中文词条（0 缺失、0 重复、0 未使用、0 占位符问题） | **750 条** |
| 后端 | 新增 `Backend/Localization/` 文案类（6 个领域类） | **222 个成员** |
| 后端 | 引用文案类的 C# 源文件 | 29 个（另有若干类别经审查确认无需改动） |
| 前端元数据 | `Frontend/package.json` 与 `package-lock.json` 的版本设为 `2.0.3`（官方发布流程同样在发布前设置版本；`SEGRA_VERSION` 覆盖机制保留），界面显示 `Segra v2.0.3` | 2 个 |
| 文档/工具 | `docs/zh-CN/`、`scripts/`（检查、运行冒烟、部署、回滚） | 见第 7 节 |

未改动任何 API 字段、WebSocket 方法名、JSON 键、枚举值、设置存储值、注册表键、命令行参数、OBS/FFmpeg 参数或用户数据格式。

## 3. 本地化机制

### 前端
- 入口：[Frontend/src/i18n/index.ts](../../Frontend/src/i18n/index.ts) 导出 `t(key, params?)` 与 `TranslationKey`；词典位于 [Frontend/src/i18n/locales/zh-CN/](../../Frontend/src/i18n/locales/zh-CN/index.ts)，按功能域分为 12 个分片（`common` 暂为通用保留，其余 11 个有词条）。
- 用法：`t('settingsRecording.video.title')`、`t('library.itemCount', { count })`，模板占位符为 `{name}`。key 受 TypeScript 类型约束，拼错会在 `tsc` 阶段报错。
- 默认语言固定为简体中文；后续增加其他语言时可在 `zhCN` 旁增加词典并扩展 `t()` 选择逻辑，不需要改组件。
- 逻辑与显示分离示例：菜单 id `'Full Sessions'` 仍用于存储与路由，展示时用 `MENU_LABEL_KEYS[id]` 映射；`Win/Loss/Draw`、`Manual Recording`、`Unknown`、`Imported`、`Full Mix`、`Audio Track N`、`Software x264` 等存储值保持英文，仅在显示层映射为中文。

### 后端
- 目录：[Backend/Localization/](../../Backend/Localization/)：

| 文案类 | 成员数 | 范围 |
| --- | ---: | --- |
| `TrayStrings` | 35 | 托盘菜单 7 项、启动文件夹回退弹窗、更新进度、存储上限确认、磁盘标签、热键辅助程序、HEVC 扩展安装提示等 |
| `MessageStrings` | 10 | MessageService 发往前端的弹窗、文件夹/可执行文件选择对话框 |
| `ObsStrings` | 57 | OBS 录制/回放保存失败、磁盘不足、输出意外停止、OBS 更新、编解码器回退、恢复文件类型标签 |
| `MediaStrings` | 107 | 剪辑/合并/压缩/导入/上传/精彩时刻/迁移进度与错误、FFmpeg 用户可读错误 42 类 |
| `GameStrings` | 3 | 游戏集成更新弹窗、预录制状态“等待开始” |
| `CoreStrings` | 10 | Discord 登录回调页面、Discord 活动状态、内容迁移进度单位 |

- 文案集中为 `public const string` / 带参数的静态方法，源码中直接引用（如 `TrayStrings.TrayOpen`）。日志、内部标识、协议字段保持原样。
- 前端直接展示的后端字段（`ShowModal` 的 title/subtitle/description、`ClipProgress.error`、`UploadProgress.message`、`ImportProgress.fileName/message`、`StorageWarning` 的 title/description/confirmText/cancelText、`RecoveryPrompt.files[].typeLabel`、`UpdateProgress.message` 等）均已改为中文文案。

## 4. 覆盖率清单（逐域）

### 前端分片与覆盖文件

| 分片（词条数） | 负责的界面/文件 |
| --- | --- |
| `navigation`（8） | 侧栏菜单（完整录制/回放缓冲/剪辑/精彩集锦/设置）、录制/停止按钮、OBS 下载提示；`menu.tsx`、`Pages/sessions|clips|highlights|replay-buffer` 的页面标题复用 |
| `auth`（5） | `Hooks/useAuth.tsx` 登录/注册/Discord 超时错误 |
| `misc`（12） | 默认删除确认、相对日期、缓冲时长、对局记录、弹窗关闭按钮；`ContentFormat.ts`、`MatchUtils.ts`、`useDeleteConfirmation.tsx`、`ModalContext.tsx` |
| `settingsGeneral`（129） | `Pages/settings.tsx` 导航与标题、`AccountSection`（登录/注册/资料/错误）、`PreferencesSection`（含 Discord 活动状态、新标记）、`MenuCustomizationSection`、`AdvancedSection`、`SetupProfileModal`、`ReleaseNotesModal` |
| `settingsRecording`（119） | `CaptureModeSection`（场次录制/回放缓冲/混合模式）、`HotkeysSection`、`VideoSettingsSection`、`AudioDevicesSection`、`WebcamSection`、`InputGroupWarning`、`HotkeyBrokerWarning`、`PendingRecordingSettingsBanner`、`DropdownSelect`、编码器显示词条 |
| `settingsLibrary`（131） | `ClipSettingsSection`（画质/编码器/音频预设）、`HighlightsSection`、`StorageSettingsSection`、`AutoDeleteSettings`、`StorageUsageMeter`、`HevcExtensionWarning` |
| `settingsGames`（106） | `GameDetectionSection`、`GameIntegrationsSection`、`CustomGameModal`、`DiscordPresencePreview`、`DiscordPresencePromptModal`、`WebcamOverlay`、`WebcamToggle` |
| `library`（85） | `ContentCard`、`ContentPage`、`ContentFilters`、`EmptyLibraryState`（4 类空状态）、`SegmentCard`、`AiContentCard`；`GameFilterDropdown`、`MatchTooltip` 经确认无需改动 |
| `cards`（95） | `RecordingCard`、`ClippingCard`、`UploadCard`/`UploadModal`、`ImportCard`、`LiveSessionCard`、`UpdateCard`、`ContentMigrationCard`、`MigrationFlow`/`MigrationOverlay`、`RecoveryModal`（崩溃恢复弹窗）、`ConfirmationModal`、`MergeModal`、`UnavailableDeviceCard`、`CloudBadge` |
| `video`（51） | `Pages/video.tsx` 播放器：返回、剪辑/上传/复制、片段菜单、播放控制、倍速、音轨、书签筛选、对局结果、删除确认、aria-label/tooltip |
| `audio`（9） | `AudioTrackMixer.tsx` 音轨静音/默认音轨显示映射、`useAudioTracks.ts` 兜底音轨名 |

### 后端
- 已本地化文件（29 个引用 `*Strings` 的源码）：`Backend/App/{Program,MessageService,UpdateService,DiscordPresenceService,MigrationService}.cs`、`Backend/Auth/DiscordLoginService.cs`、`Backend/Platform/Windows/WindowsTrayMenu.cs`、`Backend/Platform/Linux/LinuxPlatform.cs`、`Backend/Recorder/{OBSService,RecoveryService,RecorderHealthService}.cs`、`Backend/Media/{ClipService,FFmpegService,CompressionService,ImportService,UploadService,HighlightService,AiService,ContentService,ContentMigrationService,EmbeddedMetadataService}.cs`、`Backend/Windows/Storage/{StorageWarningService,StorageService}.cs`、`Backend/Windows/Codecs/HevcExtensionInstaller.cs`、`Backend/Windows/Input/HotkeyBroker/{HotkeyBrokerInstaller,HotkeyBrokerSetup}.cs`、`Backend/Games/{GameDetectionService,CounterStrike2/CounterStrike2Integration,Dota2/Dota2Integration}.cs`。
- 经审查确认**无需翻译**（无可展示硬编码文案，或内容为日志/协议/游戏数据）：`Backend/App/{StartupService,DiagnosticsService,NotifyIconService}.cs`、`Backend/Platform/Windows/WindowsPlatform.cs`、`Backend/Core/{SettingsService,PresetsService}.cs`、`Backend/Core/Models/{AppState,Settings}.cs`、`Backend/Shared/{GeneralUtils,FolderNames}.cs`、`Backend/Api/{ContentServer,FrontendServer}.cs`、`Backend/Auth/AuthService.cs`、`Backend/Windows/Display/*`、`Backend/Windows/Input/{HotkeyCaptureService,HotkeyBroker/HotkeyBrokerClient,HotkeyBroker/HotkeyBrokerPaths}.cs`、`Backend/Windows/Audio/*`、`Backend/Windows/Power/*`、`Backend/Windows/Watchers/*`、`Backend/Platform/Linux/*`（除已改的 LinuxPlatform）、`Backend/Games/**` 其余 32 个文件（地图/英雄/日志匹配数据/OCR 关键字等）。
- 自动化一致性检查结果见 [verification/i18n-check-report.json](verification/i18n-check-report.json)：前端 `missing=0`、`duplicates=0`、`unused=0`、`placeholderIssues=0`；启发式“遗留英文候选”6 行，均为误报或合法保留（邮箱占位 `example@example.com`、`Partial`/`Promise`/`s.start` 代码片段）。
- 重跑检查：`node scripts/i18n-check.mjs`。

## 5. 主要译名表

| 英文 | 简体中文 | 说明 |
| --- | --- | --- |
| Full Sessions（菜单/页面） | 完整录制 | 菜单 id 保持 `'Full Sessions'` |
| Session / Session Recording | 场次 / 场次录制 | Recording Mode 选项 |
| Replay Buffer | 回放缓冲 | 全处一致 |
| Hybrid | 混合模式 | |
| Clip / Clips | 剪辑 | |
| Highlight / Highlights | 精彩集锦；Highlight moment | 精彩时刻 |
| Highlight Padding / Before / After | 精彩时刻留白 / 精彩时刻前 / 后 | |
| Segment | 片段 | |
| Bookmark | 标记 | |
| Capture mode / Record Display | 捕获模式 / 录制显示器 | |
| Bitrate / Rate control | 码率 / 码率控制（CBR/VBR/CRF/CQP 保留缩写） | |
| Separate Audio Tracks | 独立音轨 | |
| Full Mix / Game Audio / Voice Chat / Desktop Audio / Microphone / Audio Track N | 完整混音 / 游戏音频 / 语音聊天 / 桌面音频 / 麦克风 / 音轨 N | 原英文名保留在元数据中，显示时映射 |
| Software x264 / Software OpenH264 | 软件编码 x264 / 软件编码 OpenH264 | 仅显示层映射，`friendlyName` 原值不变 |
| Discord Rich Presence | Discord 活动状态 | 前端偏好设置、提示弹窗与后端实际状态文案一致 |
| Device name ` (Default)` 后缀 | 显示为 `（默认）` | 仅显示层替换，存储/重连匹配仍用原后缀 |
| Auto delete / Storage limit | 自动删除 / 存储上限 | |
| Game detection / Game integration | 游戏检测 / 游戏集成 | |
| Recovery prompt | 恢复视频文件？ | 崩溃后遗留录像的恢复弹窗 |

**游戏名称**（界面保留英文官方名，避免破坏 IGDB/图标/进程匹配）：Counter-Strike 2、League of Legends、Dota 2、PUBG、Rocket League、Rust、Minecraft、RuneScape: Dragonwilds、War Thunder、Grand Theft Auto V、Fortnite、Overwatch、VALORANT、Rainbow Six Siege、The Finals、Battlefield 6、Deadlock、Call of Duty: Modern Warfare 4、WARDOGS。地图、英雄/特工名、对局模式同样保留英文原值。

## 6. 刻意保留英文的内容

- **品牌与专有名词**：Segra、Segra.tv、Discord、OBS、FFmpeg、GitHub、NVIDIA、AMD、Intel、Windows、HEVC、H.264/H.265/AV1、x264、NVENC、AMF/QSV/VAAPI、4K、FPS、Mbps、MB/GB 等。
- **逻辑/存储值**：WebSocket 方法名与字段、JSON 键、枚举、菜单 id、设置值、`Manual Recording`、`Unknown`、`Imported`、`Full Mix`、`Audio Track N`、`Game Audio`、`Voice Chat`、`(Default)` 后缀、编码器 friendlyName、磁盘文件夹名、注册表键、命令行参数、环境变量。
- **按键名与单位**：`F1`–`F24`、`Ctrl`/`Alt`/`Shift`/`Backspace`/`Enter`/`Esc` 等键帽名；`720p • 30fps`、`Mbps`、`MB`、`x`（倍速）等。
- **日志与诊断**：`Log.*`、`Console.WriteLine`、`console.log/warn/error`、`DiagnosticsService` 生成的英文诊断快照（支持排查用途）。
- **协议与第三方原文**：`ContentServer` 的 HTTP 纯文本响应（`Invalid endpoint.` 等）、系统/运行时异常原文 `ex.Message`、FFmpeg 原始 stderr（经 `FFmpegErrors` 拼在中文说明中）、服务器返回的登录错误 `data.error`、更新日志正文、游戏/地图/英雄名、用户内容（标题、文件名、用户名、应用名、真实音频设备名）。
- **通用缩写/示例**：`K/D/A`、`K/D`、`REC` 录制角标、`NEW` 已改成“新”徽标（原文 `NEW` 仅在设置说明中同步显示“新”）、`example@example.com`、`CRF`、`CQ`、`GPU`/`CPU`。

## 7. 文件与工具

| 路径 | 用途 |
| --- | --- |
| [TRANSLATION_GUIDE.md](TRANSLATION_GUIDE.md) | 本地化规范、术语表与保留规则 |
| [scripts/i18n-check.mjs](../../scripts/i18n-check.mjs) | 词典/引用/占位符/后端统计/遗留英文启发式检查 |
| [scripts/runtime-smoke.mjs](../../scripts/runtime-smoke.mjs) | 通过 WebView2 远程调试端口驱动中文版检查导航、设置分组与弹窗并截图 |
| [scripts/deploy-zh-cn.ps1](../../scripts/deploy-zh-cn.ps1) | 校验备份后把发布产物叠加到官方安装目录（只读备份、可回滚） |
| [scripts/restore-official-en.ps1](../../scripts/restore-official-en.ps1) | 从备份还原官方英文版；`-RestoreUserData` 可同时还原备份的用户数据 |
| [verification/](verification/) | 实际运行截图、界面文本、`report.json` 与 `i18n-check-report.json` |

## 8. 构建与验证记录

### 工具链
- 前端依赖：`Frontend/` 下 `npm ci`（npm 12.0.2，Node v24.19.0，registry.npmjs.org 官方源）。
- 后端 SDK：官方脚本安装的 **.NET SDK 10.0.405** 到 `C:\Users\a1832\.dotnet`（原本机只有 8.0.415，未改动系统级 dotnet）。

### 前端
- `npm run build`（`tsc -b && vite build`）→ **成功**；`tsc --noEmit --incremental false` → 0 错误。
- `npm run lint`（ESLint 10）→ **0 错误 0 警告**。
- `npm run format:check`（Prettier）→ **全部通过**。

### 后端
- `dotnet build Segra.csproj -c Release -f net10.0-windows10.0.19041.0 -p:Version=2.0.3` → **0 警告 0 错误**（含 BuildFrontendAssets 重新构建并嵌入前端）。
- `dotnet publish Segra.csproj -c Release -f net10.0-windows10.0.19041.0 --self-contained -r win-x64 -o publish\zh-CN -p:Version=2.0.3` → 成功；产物版本 `2.0.3.0` / `2.0.3`，共 246 个文件（约 186 MB，自包含 .NET 运行时）。
- `dotnet format Segra.sln` → 成功。
- 发布目录是“自包含 .NET 运行时 + Segra 程序集”；部署时与官方 current 的 OBS 33 运行库、FFmpeg、`Segra.Hotkeys.exe`、`sq.version` 叠加成完整可运行目录。`Segra.Hotkeys.exe` 属 Native AOT 辅助程序且不含界面文案，保留官方原文件（文件版本与源码一致：1.0.1）。

### 运行验证（隔离用户数据）
- 验证前：完整备份 `%APPDATA%\Segra`、`%LOCALAPPDATA%\Photino`、`%APPDATA%\obs-studio` 及官方安装目录；测试期间将这些目录临时移走并使用空数据启动，未改动用户设置与录像文件。
- 启动：从部署后的 `%LOCALAPPDATA%\Segra\current\Segra.exe`（以及之前的 `publish\zh-CN-runtime\Segra.exe`）启动，设置 `SEGRA_DEVTOOLS_PORT=9223` 供冒烟脚本读取页面。
- 日志确认：`OBS initialized successfully!`、`Skipping update check: local build`（本地构建不会自动更新覆盖中文版）、WebView2 页面加载 `http://localhost:44040/index.html?v=2.0.3`。
- 实际检查的界面（截图 + innerText 均保存在 [verification/](verification/)）：
  - `00-initial-state` 与 `02-nav-full-sessions`：后端触发的“恢复视频文件？”弹窗（标题、计数、字段标签、按钮、类型“场次录制”等均为中文；每次启动的弹出时机略有差异，最新记录见这两个步骤的文本/截图）。测试**未点击**恢复/删除/跳过，只关闭弹窗，不触碰用户录像。
  - `02-nav-full-sessions`、`03-nav-replay-buffer`、`04-nav-clips`、`05-nav-highlights`：侧栏导航切换、四类空状态（“还没有场次/还没有回放缓冲/还没有剪辑/还没有精彩集锦”等中文文案与操作提示）。
  - `06-settings` 至 `13-settings-高级`：设置页 7 个分组（账号/录制/剪辑/存储/游戏/偏好设置/高级）的标题、说明、下拉、工具提示与长文案，截图确认无溢出/截断。
  - `20-modal-add-game`：“添加自定义游戏”弹窗（标题、说明、输入占位符、运行中应用列表、刷新、浏览 .exe 文件、添加游戏按钮）。
  - 文本核对：`Discord 活动状态`、`为过去一小时内尚未打开过的场次和回放添加新标记。`、`XIBERIA K03S（默认）`、`Segra v2.0.3` 等修订项在运行界面中生效；设置页 innerText 中残留英文均为品牌名/设备名/游戏名/快捷键名/单位。
- 验证后已还原：停止 Segra；删除测试产生的数据目录，还原原始 `%APPDATA%\Segra`、`%LOCALAPPDATA%\Photino`、`%APPDATA%\obs-studio`；`manifest-roaming-Segra-original.csv` 中 **103 个文件 SHA256 全部一致**；`hotkey-broker.log` 与测试前一致；`C:\Program Files\Segra\Segra.Hotkeys.exe` 未被改动。
- 回滚脚本验证：把 `restore-official-en.ps1` 指向临时目录还原，**1644 个文件的 SHA256 与官方备份清单 100% 一致**，并验证了“检测到 Segra 正在运行时拒绝恢复”的保护逻辑。

### 未能/未在自动化中实测的范围（如实说明）
- **托盘菜单与原生右键菜单**：7 个菜单项已全部改为 `TrayStrings` 中文常量并在 Release 构建中通过编译；但自动化环境没有非侵入方式弹出 Segra 托盘图标的原生菜单，因此**没有托盘菜单的截图实测**。建议首次使用时右键托盘 Segra 图标核对。
- **真实录制/回放保存/精彩集锦/剪辑/上传/账号登录/Discord 授权/压缩/迁移/自动更新**等依赖真实游戏、硬件编码器、登录态或网络的流程：未做端到端操作；这些路径的中文文案与调用关系经源码审查、类型/编译检查。
- **错误/稀有弹窗**（FFmpeg 失败、磁盘不足、OBS 初始化失败、热键辅助程序安装失败、存储上限警告、更新提示等）：文案已集中在后端文案类并经构建；未逐一制造故障触发。
- **Linux 目标**：顺带本地化了 `LinuxPlatform` 与 OBSService 的 Linux 分支文案，但本次仅在 Windows 构建与运行；未构建/验证 Linux 版本。

## 9. 已知遗漏与风险

1. **运行时异常原文**：用户可见弹窗/卡片以中文主句为框架，但插入的 `ex.Message`、FFmpeg 原始 stderr（`Detail`）、服务器返回的 `data.error`、Windows 系统错误文本保持原文，可能仍为英文（见 `FFmpegErrors` 说明与 `*Strings` 引用）。彻底翻译需做 FFmpeg 输出映射，超出本次范围。
2. **服务器内容**：Segra.tv 服务端返回的登录错误、更新日志正文（Markdown）、游戏名/封面数据为外部内容，不翻译。
3. **历史数据**：旧录制 metadata 中已写入的 `fileSize: "Unknown"`、章节标题与音轨名不会改写；界面显示时对常见默认音轨名做了中文映射，其他历史英文标题仍按原样显示。
4. **游戏/地图/英雄/模式名**保留英文（避免破坏与 IGDB、游戏图标/封面、日志匹配的关联）；阅读时在中文界面中会看到英文游戏数据。
5. **硬件编码器名称**（NVIDIA NVENC H.264 等）保留英文；仅软件编码器显示“软件编码 x264 / OpenH264”。
6. **版本显示**：`Frontend/package.json` 与锁文件的 `version` 已改为 `2.0.3`（与官方发布流程一致，`SEGRA_VERSION` 环境变量覆盖机制保留）；裸 `npm run build` 与 `dotnet build/publish` 均显示 `Segra v2.0.3`。
7. **OBS 自身**：`WithLocale("en-US")` 未改动，libobs 自身的日志/编码器/滤镜名仍为英文，不影响本应用界面。
8. **.NET SDK 10 位置**：安装于用户目录 `C:\Users\a1832\.dotnet`，未改系统 PATH；重新构建时请在命令前加 `$env:PATH='C:\Users\a1832\.dotnet;'+$env:PATH`，或使用 `scripts` 中的记录。
9. **自动更新**：本地构建带 `LOCAL_BUILD` 编译常量，日志为 `Skipping update check: local build`，不会自动下载官方更新覆盖中文版；如需升级到官方新版，请先回滚英文版再走官方更新。
10. **本地发布未签名**：中文版由本机源码构建，不含官方代码签名；没有修改或绕过任何签名校验。只在本机使用，不建议分发。

## 10. 使用、备份与恢复官方英文版

### 直接使用
- 当前 `%LOCALAPPDATA%\Segra\current` 已为中文版；双击桌面 **Segra**、开始菜单 **Segra** 或开机启动项即可。
- 启动时可能看到官方的“恢复视频文件？”中文弹窗：它来自本机已有的孤立录像文件列表（用户数据），按原版逻辑选择恢复/删除/跳过即可；本次验证未替你处理这些文件。

### 恢复官方英文版
- 交付目录：`C:\Users\a1832\Documents\deepseek-harness\Segra-zh-CN-delivery\`。
- 先完全退出 Segra（含托盘图标），然后执行：
  ```powershell
  powershell -ExecutionPolicy Bypass -File "C:\Users\a1832\Documents\deepseek-harness\Segra-zh-CN-delivery\restore-official-en.ps1"
  ```
  该脚本会校验备份 SHA256（1644 个文件），再把 `backup\official-current-2.0.3` 镜像还原到 `%LOCALAPPDATA%\Segra\current`；默认不改用户数据。
- 如需同时还原备份时的用户数据/WebView 配置，可加 `-RestoreUserData`（会把 `%APPDATA%\Segra` 与 `%LOCALAPPDATA%\Photino` 还原到 2026-12-19 的备份状态，请确认后再用）。
- 回滚后桌面/开始菜单快捷方式无需修改，自动重新指向官方英文版 2.0.3。
- 备份内容（`Segra-zh-CN-delivery\backup\`）：`official-current-2.0.3`（官方安装目录完整副本）、`roaming-Segra-original`（用户数据完整副本，含 obs.zip）、`photino-original`、`manifest-*.csv`（SHA256 清单）、`shortcuts-original.txt`，以及 `Update.exe`、`hotkey-broker.log`、官方 2.0.3 安装包副本。

### 重新部署 / 重新构建
```powershell
# 重新构建（需要 .NET SDK 10）
$env:PATH='C:\Users\a1832\.dotnet;'+$env:PATH
cd C:\Users\a1832\Documents\deepseek-harness\Segra
dotnet build Segra.csproj -c Release -f net10.0-windows10.0.19041.0 -p:Version=2.0.3
dotnet publish Segra.csproj -c Release -f net10.0-windows10.0.19041.0 --self-contained -r win-x64 -o publish\zh-CN -p:Version=2.0.3
# 部署到官方安装目录（要求 Segra 未运行；会先校验备份）
.\scripts\deploy-zh-cn.ps1
```
- 构建产物：仓库 `publish\zh-CN\`（自包含发布产物）与 `publish\zh-CN-runtime\`（部署前生成的、与官方 OBS/FFmpeg 合并后的完整可运行目录）。
- 交付目录也会同步一份 `publish-zh-CN\` 副本与说明，便于不打开仓库直接取得程序文件。
