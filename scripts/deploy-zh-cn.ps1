#Requires -Version 5.1
<#
.SYNOPSIS
  将 Segra 2.0.3 简体中文版部署到官方安装目录。
.DESCRIPTION
  做三件事：
  1) 校验完整备份与 SHA256 清单存在且未损坏；
  2) 以官方安装目录为底，叠加已发布的程序产物（默认 publish\zh-CN），生成中文版运行目录；
  3) 将运行目录镜像同步到官方安装目录（默认 %LOCALAPPDATA%\Segra\current）。
  只替换 Segra 程序文件；官方 OBS/FFmpeg 运行库、Segra.Hotkeys.exe 与 sq.version 保持原样。
  原本指向 current\Segra.exe 的桌面/开始菜单/开机启动快捷方式会直接启动中文版。
  随时可运行 restore-official-en.ps1 恢复官方英文版。
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\deploy-zh-cn.ps1
#>
[CmdletBinding()]
param(
    [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path,
    [string]$PublishDir = '',
    [string]$OfficialDir = (Join-Path $env:LOCALAPPDATA 'Segra\current'),
    [string]$BackupRoot = ''
)
$ErrorActionPreference = 'Stop'
if ([string]::IsNullOrWhiteSpace($PublishDir)) { $PublishDir = Join-Path $RepoRoot 'publish\zh-CN' }
if ([string]::IsNullOrWhiteSpace($BackupRoot)) { $BackupRoot = Join-Path (Split-Path $RepoRoot -Parent) 'Segra-zh-CN-delivery\backup' }
$staging = Join-Path $RepoRoot 'publish\zh-CN-runtime'

if (Get-Process -Name Segra -ErrorAction SilentlyContinue) { throw '检测到 Segra 正在运行。请先完全退出 Segra（包括托盘图标）后再部署。' }
if (-not (Test-Path -LiteralPath (Join-Path $PublishDir 'Segra.dll'))) { throw "找不到发布产物：$PublishDir\Segra.dll。请先执行 dotnet publish。" }
$officialBackup = Join-Path $BackupRoot 'official-current-2.0.3'
$manifest = Join-Path $BackupRoot 'manifest-official-current-2.0.3.csv'
if (-not (Test-Path -LiteralPath (Join-Path $officialBackup 'Segra.exe')) -or -not (Test-Path -LiteralPath $manifest)) { throw "缺少官方安装备份或清单（$BackupRoot）。拒绝在没有可回滚备份的情况下部署。" }
$rows = Import-Csv -LiteralPath $manifest
$bad = 0
foreach ($row in $rows) {
    $file = Join-Path $officialBackup $row.Path
    if (-not (Test-Path -LiteralPath $file)) { Write-Warning "备份缺少文件：$($row.Path)"; $bad++; continue }
    if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $row.Hash) { Write-Warning "备份文件哈希不一致：$($row.Path)"; $bad++ }
}
if ($bad -gt 0) { throw "官方备份校验失败（$bad 项异常），已中止部署。" }
Write-Host "官方安装备份校验通过：$($rows.Count) 个文件。"

# 1) 以官方安装目录为底 + 叠加发布产物，生成完整运行目录
if (Test-Path -LiteralPath $staging) { Remove-Item -LiteralPath $staging -Recurse -Force }
& robocopy $OfficialDir $staging /MIR /COPY:DAT /R:1 /W:1 /NFL /NDL /NP /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "复制官方安装目录失败（robocopy $LASTEXITCODE）" }
& robocopy $PublishDir $staging /E /COPY:DAT /R:1 /W:1 /NFL /NDL /NP /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "叠加发布产物失败（robocopy $LASTEXITCODE）" }
$global:LASTEXITCODE = 0
foreach ($must in @('core', 'data', 'ffmpeg.exe', 'Segra.Hotkeys.exe', 'sq.version', 'icon.ico')) {
    if (-not (Test-Path -LiteralPath (Join-Path $staging $must))) { throw "运行目录缺少必要文件/目录：$must。无法生成可运行的中文版。" }
}
if ((Get-FileHash -LiteralPath (Join-Path $staging 'Segra.dll')).Hash -ne (Get-FileHash -LiteralPath (Join-Path $PublishDir 'Segra.dll')).Hash) { throw '运行目录中的 Segra.dll 与发布产物不一致。' }
Write-Host "中文版运行目录已生成：$staging"

# 2) 同步到官方安装目录（仅替换差异文件；staging 是官方目录的超集+新程序文件）
& robocopy $staging $OfficialDir /MIR /COPY:DAT /R:1 /W:1 /NFL /NDL /NP /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "同步到官方安装目录失败（robocopy $LASTEXITCODE）" }
$global:LASTEXITCODE = 0
foreach ($must in @('core', 'data', 'ffmpeg.exe', 'Segra.Hotkeys.exe', 'sq.version', 'Segra.dll', 'Segra.exe')) {
    if (-not (Test-Path -LiteralPath (Join-Path $OfficialDir $must))) { throw "部署校验失败：官方安装目录缺少 $must" }
}
$v = (Get-Item -LiteralPath (Join-Path $OfficialDir 'Segra.exe')).VersionInfo
Write-Host "部署完成：$OfficialDir（Segra.exe 版本 $($v.ProductVersion)）"
Write-Host '现在双击桌面/开始菜单的 Segra 即启动简体中文版；运行 restore-official-en.ps1 可还原官方英文版。'
