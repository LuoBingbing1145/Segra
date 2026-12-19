#Requires -Version 5.1
<#
.SYNOPSIS
  恢复 Segra 2.0.3 官方英文版安装。
.DESCRIPTION
  从完整备份镜像还原官方安装目录（默认 %LOCALAPPDATA%\Segra\current）。
  脚本会先校验备份的 SHA256 清单，并确认 Segra 未运行。
  默认只还原程序安装目录，不改动用户数据；加 -RestoreUserData 可同时还原
  %APPDATA%\Segra 与 %LOCALAPPDATA%\Photino 的原始备份。
  还原完成后，桌面/开始菜单/开机启动的 Segra 快捷方式即重新指向官方英文版。
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\restore-official-en.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\restore-official-en.ps1 -RestoreUserData
#>
[CmdletBinding()]
param(
    [string]$BackupRoot = (Join-Path $PSScriptRoot 'backup'),
    [string]$OfficialDir = (Join-Path $env:LOCALAPPDATA 'Segra\current'),
    [switch]$RestoreUserData,
    [string]$RoamingDir = (Join-Path $env:APPDATA 'Segra'),
    [string]$PhotinoDir = (Join-Path $env:LOCALAPPDATA 'Photino')
)
$ErrorActionPreference = 'Stop'

function Assert-NoSegraRunning {
    $p = Get-Process -Name Segra -ErrorAction SilentlyContinue
    if ($p) { throw "检测到 Segra 正在运行（PID: $($p.Id -join ', ')）。请先完全退出 Segra（包括托盘图标）后再运行本脚本。" }
}

function Invoke-RobocopyMirror([string]$Source, [string]$Dest) {
    if (-not (Test-Path -LiteralPath $Source)) { throw "备份目录不存在：$Source" }
    $null = New-Item -ItemType Directory -Force -Path $Dest
    & robocopy $Source $Dest /MIR /COPY:DAT /R:1 /W:1 /NFL /NDL /NP /NJH /NJS
    if ($LASTEXITCODE -ge 8) { throw "robocopy 复制失败（退出码 $LASTEXITCODE）：$Source -> $Dest" }
    $global:LASTEXITCODE = 0
}

function Test-Manifest([string]$Root, [string]$ManifestPath) {
    if (-not (Test-Path -LiteralPath $ManifestPath)) { throw "缺少备份清单：$ManifestPath" }
    $rows = Import-Csv -LiteralPath $ManifestPath
    $bad = 0
    foreach ($row in $rows) {
        $file = Join-Path $Root $row.Path
        if (-not (Test-Path -LiteralPath $file)) { Write-Warning "备份缺少文件：$($row.Path)"; $bad++; continue }
        $hash = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
        if ($hash -ne $row.Hash) { Write-Warning "备份文件哈希不一致：$($row.Path)"; $bad++ }
    }
    if ($bad -gt 0) { throw "备份校验失败（$bad 项异常），已中止恢复。" }
    Write-Host "备份校验通过：$($rows.Count) 个文件。"
}

Assert-NoSegraRunning
Write-Host "备份根目录：$BackupRoot"
$officialBackup = Join-Path $BackupRoot 'official-current-2.0.3'
Test-Manifest $officialBackup (Join-Path $BackupRoot 'manifest-official-current-2.0.3.csv')
Invoke-RobocopyMirror $officialBackup $OfficialDir
Write-Host "官方英文版 2.0.3 已恢复到：$OfficialDir"

if ($RestoreUserData) {
    $roamingBackup = Join-Path $BackupRoot 'roaming-Segra-original'
    Test-Manifest $roamingBackup (Join-Path $BackupRoot 'manifest-roaming-Segra-original.csv')
    Invoke-RobocopyMirror $roamingBackup $RoamingDir
    Write-Host "用户数据已还原到：$RoamingDir"
    $photinoBackup = Join-Path $BackupRoot 'photino-original'
    if (Test-Path -LiteralPath $photinoBackup) {
        Invoke-RobocopyMirror $photinoBackup $PhotinoDir
        Write-Host "WebView2 配置已还原到：$PhotinoDir"
    }
} else {
    Write-Host '未指定 -RestoreUserData：%APPDATA%\Segra 用户数据保持不变。'
}
Write-Host '完成。现在双击 Segra（桌面/开始菜单）启动的就是官方英文版。'
