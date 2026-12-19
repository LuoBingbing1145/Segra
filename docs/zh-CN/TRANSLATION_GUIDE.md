# Segra 2.0.3 简体中文本地化规范（贡献者/翻译代理必读）

本项目在 `v2.0.3` 基线上做**源码级**简体中文本地化。界面默认显示简体中文，但不改变任何内部逻辑、协议或用户数据。

## 1. 机制

### 前端（React + TypeScript）
- 入口：`Frontend/src/i18n/index.ts`，导出 `t(key, params?)` 与类型 `TranslationKey`。
- 词典：`Frontend/src/i18n/locales/zh-CN/*.ts`，按功能域分片；总表 `locales/zh-CN/index.ts` 负责合并。**只能编辑分配给你的分片文件**，不要动 `index.ts`。
- 用法：
  ```tsx
  import { t } from '../i18n'; // 相对路径按文件位置调整
  …
  <h2>{t('settingsRecording.video.title')}</h2>
  <p>{t('library.itemCount', { count: items.length })}</p> // 模板：'共 {count} 项'
  ```
- 分片格式：`export const <分片名> = { 'namespace.key': '中文文案', … } as const;`
- key 必须带分配给你的命名空间前缀（如 `settingsRecording.`），防止和其他分片冲突。
- 模板占位符统一用 `{name}`（只含字母数字下划线），调用时用 `t(key, { name: value })`。不要用字符串相加拼句子；把整句做成带占位符的模板。
- 动态映射（如按枚举取文案）：`const LABEL_KEYS: Record<SomeType, TranslationKey> = { … }`，渲染时 `t(LABEL_KEYS[value])`。
- `t()` 的第一个参数受类型约束；如果 key 拼错，`tsc` 会报错。不要用 `as any` 绕过。
- 不要改动 `t()` 或词典类型定义；如确有机制层问题，在最终报告里说明，不要自行修改共享文件。

### 后端（C# / .NET）
- 目录：`Backend/Localization/`，每个领域一个 `internal static class`，集中存放中文文案（常量与返回插值字符串的小方法）。
- 在源码中 `using Segra.Backend.Localization;`，把字面量替换为 `XxxStrings.Member`。
- 带参数的句子用静态方法封装，例如：
  ```csharp
  internal static class MediaStrings
  {
      public static string ClipFailedNoSegments => "未选择任何片段";
      public static string MergeNotEnoughSpace(double neededGb) => $"合并后的场次需要约 {neededGb:F1} GB 可用空间，请清理录制盘后重试。";
  }
  ```
- 成员名使用 PascalCase；不要改公共 API 名称、枚举、JSON 字段。可以新增私有/内部辅助成员。
- 只编辑分配给你的源码文件与文案类文件；**不要编辑其他人负责的文案类**。

## 2. 必须翻译（用户可见）
- JSX 文本节点、按钮、标题、标签、说明、占位符（placeholder）、title/aria-label（当作工具提示给用户看的）、空状态、加载/错误提示、tooltip。
- `alert()/confirm()` 文本、`throw new Error()` 中如果其 message 会被界面展示给用户（例如被 toast/错误框显示），要翻译；仅用于日志/开发的异常文本保持原样。
- 发给前端直接展示的后端字段：`ShowModal` 的 title/subtitle/description、`StorageWarning` 的 title/description/confirmText/cancelText、`ClipProgress/ImportProgress/UploadProgress/CompressionProgress/ContentMigration` 等里名为 `error`、`message`、`fileName`（当它是状态文案如 "Finished"/"Failed" 时）的展示文本、`RecoveryFileData.typeLabel`、`DiscordLoginResult` 中展示的错误说明、`SelectedGameExecutable` 的对话框标题/筛选器说明等。
- 原生界面：WinForms 托盘菜单项、FolderBrowserDialog/OpenFileDialog 的 Title/Filter/Description、通知气泡、任务栏提示等。
- 选项的**显示标签**：例如 `<option value="high">High</option>` → 保留 `value`，翻译显示文本。
- 带数字/变量的英文句子整体改为中文模板，保留变量与格式说明符（`{0}`、`{count}`、`:F1` 等）。

## 3. 绝对不能改（保持英文原文）
- 内部标识与存储值：WebSocket 方法名与字段名、对象/JSON key、枚举值、状态值（`'done' | 'error'` 等）、菜单 id（`'Full Sessions'`、`'Replay Buffer'`、`Clips`、`Highlights`、`Settings'`）、Settings 字段名、localStorage key、CSS 类名/Tailwind 工具类、`data-*` 属性、DOM id、查询参数、路由。
- 用于逻辑比较或查找的字符串（`===`、`switch`、`includes`、Map/Record key、资源文件名）。如该值也要显示给用户，保留原值，新增仅用于显示的映射。
- 日志与诊断：`console.log/warn/error/debug`、`Log.Information/Warning/Error/Debug/Verbose/Fatal`、`Console.WriteLine`、`Debug.WriteLine`、诊断快照（`DiagnosticsService` 生成的英文报告是日志用途，不翻译）、注释（可改可不改，保持英文或原样）。
- 异常消息文本（未直接展示给用户时）、堆栈、HTTP 协议响应（如 `ContentServer` 的 `Invalid endpoint.` / `Internal server error`）、API URL、请求头。
- FFmpeg/OBS/命令行参数、滤镜名、编码器/预设标识、注册表键、环境变量、文件名、文件夹名、路径模板。
- 品牌与专有名词：Segra、Segra.tv、Discord、OBS、FFmpeg、NVIDIA、AMD、Intel、Twitch、YouTube、Windows、GitHub、x264、NVENC、AMD AMF/AMF、Intel QSV、H.264、HEVC、HDR、AV1、AAC、Opus、RTX、4K、FPS、Mbps、MB/GB 等。
- 游戏、地图、英雄/特工名称：保留英文原名（它们常同时用于 IGDB 匹配/图标查找/后端识别）。界面里单独出现的游戏官方展示名称也保留英文；在文档译名表中说明。不要改后端用于匹配的字符串。
- 用户内容：录像标题、文件名、用户名、服务器返回的内容、游戏数据。

## 4. 翻译风格与术语表
- 简体中文、自然简洁、面向普通玩家；按钮用动词短语（“保存”“开始录制”），说明用陈述句；避免机器翻译腔。
- 标点：中文句子用全角标点（，。：；！？、），省略号用 `…`；数字、单位、品牌名与英文缩写周围可用半角空格保持可读（如 `1080p 60 FPS`、`OBS`、`Segra`）。
- 标题不加句号；说明句以句号结尾。
- 常用译名：

| 英文 | 简体中文 |
| --- | --- |
| Settings | 设置 |
| Full Sessions | 完整录制（菜单/页面） / 完整场次（Session 作为文件概念时可译“场次”） |
| Replay Buffer | 回放缓冲（OBS 官方称“回放缓冲区”，界面空间允许时两者均可，同一分片内保持一致） |
| Clip / Clips | 剪辑 |
| Highlight / Highlights | 精彩集锦 |
| Recording | 录制 |
| Session | 场次（一次完整录制） |
| Segment | 片段 |
| Bookmark | 标记 |
| Capture | 捕获 |
| Display Capture / Record Display | 显示器捕获 / 录制显示器 |
| Window / Game Capture | 窗口捕获 / 游戏捕获 |
| Encoder | 编码器 |
| Bitrate | 码率 |
| Quality | 画质 |
| Preset | 预设 |
| Codec | 编解码器 |
| Resolution | 分辨率 |
| Frame rate / FPS | 帧率 / FPS |
| Audio track | 音轨 |
| Input device / Microphone | 输入设备 / 麦克风 |
| Output device / Desktop audio | 输出设备 / 桌面音频 |
| Volume | 音量 |
| Mute / Unmute | 静音 / 取消静音 |
| Noise suppression | 噪声抑制 |
| Storage | 存储 |
| Storage limit | 存储上限 |
| Auto delete | 自动删除 |
| Export | 导出 |
| Import | 导入 |
| Upload | 上传 |
| Download | 下载 |
| Compress / Compression | 压缩 |
| Merge | 合并 |
| Account | 账号 |
| Sign in / Log in | 登录 |
| Sign out / Log out | 退出登录 |
| Profile | 个人资料 |
| Username | 用户名 |
| Preferences | 偏好设置 |
| Advanced | 高级 |
| General | 常规 |
| Update | 更新 |
| Release notes | 更新日志 |
| Hotkey | 快捷键 |
| Keybind | 按键绑定 |
| Game detection | 游戏检测 |
| Game integration | 游戏集成 |
| Executable | 可执行文件 |
| Match | 对局 |
| Kill / Death / Assist | 击杀 / 死亡 / 助攻 |
| Timeline | 时间线 |
| Webcam | 摄像头 |
| Overlay | 叠加层 |
| Airplane mode | 飞行模式（离线模式，不登录云端功能） |

- 常见游戏名（界面中保留英文；注释/说明中如出现可用通行译名）：Counter-Strike 2（CS2）、League of Legends（英雄联盟）、Dota 2、PUBG（绝地求生）、Rocket League（火箭联盟）、Rust（腐蚀）、Minecraft（我的世界）、War Thunder（战争雷霆）、Grand Theft Auto V / GTA V（侠盗猎车手 V）、Fortnite（堡垒之夜）、Overwatch（守望先锋）、Valorant（无畏契约）、Rainbow Six Siege（彩虹六号：围攻）、The Finals、Battlefield 6（战地 6）、Deadlock、Modern Warfare 4、Wardogs、RuneScape: Dragonwilds。地图/英雄名同样保留英文原名，避免影响匹配逻辑。

## 5. 对照示例（已完成的示范）
- `Frontend/src/menu.tsx` + `Frontend/src/i18n/locales/zh-CN/navigation.ts`：菜单 id 保留英文只用于逻辑，显示用 `t(MENU_LABEL_KEYS[id])`。
- 规则：**存英文值，显示中文**。

## 6. 验收与报告
- 不要运行 `git commit`、`npm install`、`npm run build`、`dotnet build`（主代理统一执行）。
- 仅修改分配给你的文件；不要改 `package.json`、锁文件、i18n 机制文件、他人文件。
- 完成后自查：没有把内部标识/协议字段/类名误译；每个 `t('…')` 都能在词典中找到；插值占位符与调用参数一一对应；保留了原有空格与换行。
- 返回报告：改动文件清单、新增词条数、逐文件处理的用户可见文案概览、明确保留英文的可疑项及理由、任何未处理项。
