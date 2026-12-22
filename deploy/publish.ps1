#Requires -Version 7.2
[CmdletBinding()]
param([switch]$Initial, [switch]$CheckOnly)

$ErrorActionPreference = 'Stop'
$siteName = 'jdte-docs'
$zoneName = 'xingyea.xyz'
$hostname = 'jdte.xingyea.xyz'

function Read-CloudflareJson {
    # Never echo the auth response, account identifiers or raw diagnostics.
    $raw = @(& cf @args 2>$null)
    if ($LASTEXITCODE -ne 0) { throw "cf 查询失败。请检查 cf auth whoami 和权限。" }
    try {
        $value = ConvertFrom-Json -InputObject ($raw -join [Environment]::NewLine) -Depth 100 -NoEnumerate
    } catch { throw "cf 未返回可校验的 JSON，已停止部署。" }
    if ($null -eq $value) { throw "cf 查询结果为空，已停止部署。" }
    return ,$value
}

function Test-DocTarget {
    $identity = Read-CloudflareJson auth whoami
    if (!$identity.authenticated -or $identity.accounts.Count -ne 1) {
        throw '需要一个已登录且唯一的 Cloudflare 账户。'
    }
    $zones = Read-CloudflareJson zones list --name $zoneName
    if ($zones.Count -ne 1 -or $zones[0].name -ne $zoneName -or $zones[0].status -ne 'active' -or
        !$zones[0].account.id -or $zones[0].account.id -ne $identity.accounts[0].id) {
        throw '域名未启用或与登录账户不符。'
    }
    $workers = Read-CloudflareJson workers list --per-page 100
    $matchesByName = Read-CloudflareJson workers scripts search --name $siteName
    $dns = Read-CloudflareJson dns records list -z $zoneName --per-page 1000
    if ($workers -isnot [array] -or $dns -isnot [array] -or $matchesByName -isnot [array] -or
        $workers.Count -ge 100 -or $dns.Count -ge 1000) {
        throw '资源清单无法确认完整性，已停止部署。'
    }
    $target = @($workers | Where-Object name -eq $siteName)
    $owners = @($workers | Where-Object { $_.references.domains.hostname -contains $hostname })
    $records = @($dns | Where-Object { $_.name -eq $hostname })
    if ($Initial) {
        $conflicts = @($dns | Where-Object {
            $_.name -eq "*.$zoneName" -or $_.name -like "*.$hostname"
        })
        if ($target.Count -or $owners.Count -or $matchesByName.Count -or $records.Count -or $conflicts.Count) {
            throw 'Worker 名称、子域名或覆盖范围已有资源。不会接管或覆盖。'
        }
        Write-Host "已核实 $siteName 与 $hostname 均未占用。"
    } else {
        if ($target.Count -ne 1 -or $owners.Count -ne 1 -or $owners[0].name -ne $siteName -or
            $target[0].references.domains.Count -ne 1 -or $target[0].references.domains[0].zone_id -ne $zones[0].id) {
            throw '未找到唯一且仅绑定预期域名的 jdte-docs，拒绝更新。'
        }
        # The managed DNS record references the custom-domain binding, not the script ID.
        if ($records.Count -ne 1 -or !$records[0].proxied -or !$records[0].meta.read_only -or
            !$records[0].meta.origin_worker_id -or
            $records[0].meta.origin_worker_id -ne $target[0].references.domains[0].id) {
            throw 'DNS 记录已发生变化，无法确认仍由 jdte-docs 独占，拒绝更新。'
        }
        Write-Host "已核实 $hostname 只绑定 $siteName。"
    }
}

Push-Location (Join-Path $PSScriptRoot '..')
try {
    if (!$CheckOnly -and ([Console]::IsOutputRedirected -or [Console]::IsInputRedirected)) {
        throw 'cf 必须在交互终端中运行，以保留域名冲突确认。请勿重定向标准输入或输出。'
    }
    node --test tools/test/worker.test.mjs
    if ($LASTEXITCODE) { throw '根路径站点测试失败。' }
    $build = @(node tools/build-worker.mjs)
    if ($LASTEXITCODE) { throw 'Workers 构建失败。' }
    $dir = $build[-1]
    if ((Split-Path $dir -Leaf) -notmatch '^jdte-docs-cf-[a-zA-Z0-9]+$' -or
        !(Test-Path -LiteralPath "$dir/.cloudflare/output/v0/workers/default/worker.config.json")) {
        throw '未找到独立部署目录。'
    }
    Set-Location -LiteralPath $dir
    & cf deploy --prebuilt --dry-run
    if ($LASTEXITCODE) { throw 'cf 部署预检查失败。' }
    Test-DocTarget
    if (!$CheckOnly) {
        # Never pipe, auto-confirm, or force this operation. Abort on any conflict prompt.
        & cf deploy --prebuilt
        if ($LASTEXITCODE) { throw 'cf 部署未完成，请检查 Worker 与域名状态后再试。' }
    }
} finally {
    Pop-Location
}
