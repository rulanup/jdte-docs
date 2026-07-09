#!/bin/bash

# 定义页面内容函数
generate_page() {
    local file=$1
    local title=$2
    local icon=$3
    local subtitle=$4
    local desc=$5
    local overview=$6
    local stats=$7
    local features=$8
    local code=$9
    local prev=${10}
    local next=${11}

    cat > "$file" << ENDHTML
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | JDT Extras 文档</title>
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/vitepress.css">
</head>
<body>
    <div class="layout">
        <div class="backdrop" id="backdrop"></div>
        
        <aside class="VPSidebar" id="sidebar">
            <div class="sidebar-header">
                <a class="title" href="../docs.html">
                    <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" alt="logo" class="logo">
                    <span>JDT Extras</span>
                </a>
                <span class="version">v0.3.0</span>
            </div>
            
            <nav class="sidebar-nav">
                <div class="group">
                    <div class="group-title">入门</div>
                    <ul class="items">
                        <li><a href="../docs.html" class="link">简介</a></li>
                    </ul>
                </div>
                
                <div class="group">
                    <div class="group-title">升级系统</div>
                    <ul class="items">
                        <li><a href="capacity-upgrade.html" class="link">📦 容量升级</a></li>
                        <li><a href="overclock-upgrade.html" class="link">⚡ 超频升级</a></li>
                        <li><a href="underclock-upgrade.html" class="link">🐢 降频升级</a></li>
                        <li><a href="fluid-upgrade.html" class="link">💧 流体升级</a></li>
                        <li><a href="fluid-storage-upgrade.html" class="link">🫧 存储流体升级</a></li>
                        <li><a href="generator-upgrade.html" class="link">🔋 发电机升级</a></li>
                        <li><a href="range-upgrade.html" class="link">📏 范围升级</a></li>
                        <li><a href="filter-upgrade.html" class="link">🔍 过滤升级</a></li>
                        <li><a href="creative-upgrade.html" class="link">🌟 创造升级</a></li>
                    </ul>
                </div>
                
                <div class="group">
                    <div class="group-title">时间加速器</div>
                    <ul class="items">
                        <li><a href="basic-time-accelerator.html" class="link">⏱️ 初级时间加速器</a></li>
                        <li><a href="advanced-time-accelerator.html" class="link">⚡ 高级时间加速器</a></li>
                        <li><a href="extended-time-accelerator.html" class="link">🔮 扩展时间加速器</a></li>
                    </ul>
                </div>
                
                <div class="group">
                    <div class="group-title">自动化机器</div>
                    <ul class="items">
                        <li><a href="bio-crusher.html" class="link">💀 生物粉碎机</a></li>
                        <li><a href="fluid-stabilizer.html" class="link">🧪 流体稳定器</a></li>
                    </ul>
                </div>
            </nav>
        </aside>

        <div class="VPContent has-sidebar">
            <header class="VPNav">
                <div class="VPNavBar">
                    <div class="container">
                        <button class="menu" id="menuBtn" aria-label="Menu"><span></span><span></span><span></span></button>
                        <div class="title"><a href="../index.html"><img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" alt="logo" class="logo"><span>JDT Extras</span></a></div>
                        <div class="content">
                            <nav class="menu-links">
                                <a href="../index.html" class="link">首页</a>
                                <a href="../docs.html" class="link active">文档</a>
                                <a href="https://github.com/rulanup/JDTE" target="_blank" class="link">GitHub</a>
                            </nav>
                            <div class="actions">
                                <button class="theme-switch" id="themeSwitch" aria-label="Toggle theme">
                                    <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                                    <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                                </button>
                                <a href="https://github.com/rulanup/JDTE" target="_blank" class="github-link" aria-label="GitHub">
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div class="VPDoc has-sidebar">
                <div class="container">
                    <div class="aside">
                        <div class="aside-container">
                            <nav class="outline">
                                <div class="outline-title">目录</div>
                                <ul class="outline-nav">
                                    <li><a href="#概述" class="active">概述</a></li>
                                    <li><a href="#规格参数">规格参数</a></li>
                                    <li><a href="#功能特性">功能特性</a></li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                    
                    <div class="content">
                        <div class="vp-doc">
                            <h1>${icon} ${title}</h1>
                            <p class="description">${desc}</p>
                            
                            <h2 id="概述">概述</h2>
                            <p>${overview}</p>
                            
                            <h2 id="规格参数">规格参数</h2>
                            ${stats}
                            
                            <h2 id="功能特性">功能特性</h2>
                            ${features}
                            
                            ${code}
                            
                            <div class="prev-next">
                                <a href="${prev}" class="prev">
                                    <span class="label">上一页</span>
                                    <span class="title">返回</span>
                                </a>
                                <a href="${next}" class="next">
                                    <span class="label">下一页</span>
                                    <span class="title">继续</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="../js/vitepress.js"></script>
</body>
</html>
ENDHTML
}

# 生成超频升级页面
generate_page "overclock-upgrade.html" \
    "超频升级" "⚡" "Overclock Upgrade" \
    "强制机器以最高速度运行，大幅提升效率" \
    "超频升级是最受欢迎的升级卡之一，可以大幅提升机器运行速度。安装后，机器将以 1 tick 间隔运行，并且每 tick 执行两次操作。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">1 tick</div><div class="stat-label">运行间隔</div></div>
        <div class="stat-card"><div class="stat-value">2x</div><div class="stat-label">每tick执行次数</div></div>
        <div class="stat-card"><div class="stat-value">3x</div><div class="stat-label">能耗倍率</div></div>
        <div class="stat-card"><div class="stat-value">1</div><div class="stat-label">最大数量</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">⚡</div><div class="feature-title">极速运行</div><div class="feature-desc">1 tick 间隔运行</div></div>
        <div class="feature-item"><div class="feature-icon">🔄</div><div class="feature-title">双重执行</div><div class="feature-desc">每 tick 执行两次</div></div>
        <div class="feature-item"><div class="feature-icon">🔋</div><div class="feature-title">能耗增加</div><div class="feature-desc">耗电量变为 3 倍</div></div>
    </div>' \
    '<details class="details custom-block"><summary>点击查看代码</summary><div class="code-block"><pre><code><span class="keyword">public static int</span> <span class="function">getEffectiveTickSpeed</span>(<span class="keyword">int</span> baseSpeed, <span class="type">IItemHandler</span> upgradeHandler) {
    <span class="keyword">if</span> (hasUpgrade(upgradeHandler, UpgradeType.OVERCLOCK)) {
        <span class="keyword">return</span> <span class="number">1</span>; <span class="comment">// 1 tick 间隔</span>
    }
    <span class="keyword">return</span> baseSpeed;
}</code></pre></div></details>' \
    "capacity-upgrade.html" "underclock-upgrade.html"

# 生成降频升级页面
generate_page "underclock-upgrade.html" \
    "降频升级" "🐢" "Underclock Upgrade" \
    "降低机器运行速度以节省能源" \
    "降频升级适合对速度要求不高但需要省电的场景。安装后，机器以 40 tick 间隔运行，但能耗降低 80%。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">40 tick</div><div class="stat-label">运行间隔</div></div>
        <div class="stat-card"><div class="stat-value">0.2x</div><div class="stat-label">能耗倍率</div></div>
        <div class="stat-card"><div class="stat-value">-80%</div><div class="stat-label">能耗降低</div></div>
        <div class="stat-card"><div class="stat-value">1</div><div class="stat-label">最大数量</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">🐢</div><div class="feature-title">慢速运行</div><div class="feature-desc">40 tick 间隔</div></div>
        <div class="feature-item"><div class="feature-icon">🔋</div><div class="feature-title">节能模式</div><div class="feature-desc">能耗降低 80%</div></div>
        <div class="feature-item"><div class="feature-icon">💰</div><div class="feature-title">节省资源</div><div class="feature-desc">适合长期运行</div></div>
    </div>' \
    '' \
    "overclock-upgrade.html" "fluid-upgrade.html"

# 生成流体升级页面
generate_page "fluid-upgrade.html" \
    "流体升级" "💧" "Fluid Upgrade" \
    "仅使机器的流体容量翻倍" \
    "流体升级专门用于增加机器的流体存储容量，不影响 FE 容量。适合需要大流体存储但不需要更多能量的场景。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">2x</div><div class="stat-label">单张倍率</div></div>
        <div class="stat-card"><div class="stat-value">3</div><div class="stat-label">最大数量</div></div>
        <div class="stat-card"><div class="stat-value">8x</div><div class="stat-label">总倍率</div></div>
        <div class="stat-card"><div class="stat-value">仅流体</div><div class="stat-label">影响范围</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">💧</div><div class="feature-title">流体容量</div><div class="feature-desc">仅增加流体容量</div></div>
        <div class="feature-item"><div class="feature-icon">📦</div><div class="feature-title">可叠加</div><div class="feature-desc">最多 3 张</div></div>
        <div class="feature-item"><div class="feature-icon">🔋</div><div class="feature-title">不影响FE</div><div class="feature-desc">FE 容量不变</div></div>
    </div>' \
    '' \
    "underclock-upgrade.html" "fluid-storage-upgrade.html"

# 生成存储流体升级页面
generate_page "fluid-storage-upgrade.html" \
    "存储流体升级" "🫧" "Fluid Storage Upgrade" \
    "Clicker 专用，添加内部流体储罐" \
    "存储流体升级是 Clicker 专用的升级卡，可以为 Clicker 添加内部流体储罐，并自动填充槽位内的流体容器。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">Clicker</div><div class="stat-label">专用机器</div></div>
        <div class="stat-card"><div class="stat-value">1</div><div class="stat-label">最大数量</div></div>
        <div class="stat-card"><div class="stat-value">自动</div><div class="stat-label">填充模式</div></div>
        <div class="stat-card"><div class="stat-value">内部</div><div class="stat-label">储罐位置</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">🫧</div><div class="feature-title">内部储罐</div><div class="feature-desc">添加流体存储</div></div>
        <div class="feature-item"><div class="feature-icon">🔄</div><div class="feature-title">自动填充</div><div class="feature-desc">自动填充容器</div></div>
        <div class="feature-item"><div class="feature-icon">🖱️</div><div class="feature-title">Clicker专用</div><div class="feature-desc">仅限Clicker使用</div></div>
    </div>' \
    '' \
    "fluid-upgrade.html" "generator-upgrade.html"

# 生成发电机升级页面
generate_page "generator-upgrade.html" \
    "发电机升级" "🔋" "Generator Upgrade" \
    "发电机专用，提升发电效率" \
    "发电机升级是发电机专用的升级卡，消耗双倍燃料输入，获得三倍发电量，净提升 50% 发电效率。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">2x</div><div class="stat-label">燃料消耗</div></div>
        <div class="stat-card"><div class="stat-value">3x</div><div class="stat-label">发电量</div></div>
        <div class="stat-card"><div class="stat-value">+50%</div><div class="stat-label">净效率提升</div></div>
        <div class="stat-card"><div class="stat-value">1</div><div class="stat-label">最大数量</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">🔋</div><div class="feature-title">双倍燃料</div><div class="feature-desc">消耗 2 倍燃料</div></div>
        <div class="feature-item"><div class="feature-icon">⚡</div><div class="feature-title">三倍发电</div><div class="feature-desc">产出 3 倍电量</div></div>
        <div class="feature-item"><div class="feature-icon">📈</div><div class="feature-title">效率提升</div><div class="feature-desc">净提升 50%</div></div>
    </div>' \
    '' \
    "fluid-storage-upgrade.html" "range-upgrade.html"

# 生成范围升级页面
generate_page "range-upgrade.html" \
    "范围升级" "📏" "Range Upgrade" \
    "范围机器专用，扩大可配置范围" \
    "范围升级是范围机器专用的升级卡，可以使机器的可配置范围上限翻倍。可叠加 2 次，范围上限提升 4 倍。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">2x</div><div class="stat-label">单张倍率</div></div>
        <div class="stat-card"><div class="stat-value">2</div><div class="stat-label">最大数量</div></div>
        <div class="stat-card"><div class="stat-value">4x</div><div class="stat-label">总倍率</div></div>
        <div class="stat-card"><div class="stat-value">范围机</div><div class="stat-label">适用范围</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">📏</div><div class="feature-title">范围扩大</div><div class="feature-desc">范围上限翻倍</div></div>
        <div class="feature-item"><div class="feature-icon">📦</div><div class="feature-title">可叠加</div><div class="feature-desc">最多 2 张</div></div>
        <div class="feature-item"><div class="feature-icon">🎯</div><div class="feature-title">精准控制</div><div class="feature-desc">可配置范围</div></div>
    </div>' \
    '' \
    "generator-upgrade.html" "filter-upgrade.html"

# 生成过滤升级页面
generate_page "filter-upgrade.html" \
    "过滤升级" "🔍" "Filter Upgrade" \
    "为可过滤机器添加额外过滤槽" \
    "过滤升级可以为可过滤机器添加额外过滤槽。每张升级增加一排（9 个槽位），最多可叠加 2 次。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">9</div><div class="stat-label">每张增加槽位</div></div>
        <div class="stat-card"><div class="stat-value">2</div><div class="stat-label">最大数量</div></div>
        <div class="stat-card"><div class="stat-value">18</div><div class="stat-label">总增加槽位</div></div>
        <div class="stat-card"><div class="stat-value">过滤机</div><div class="stat-label">适用范围</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">🔍</div><div class="feature-title">过滤槽增加</div><div class="feature-desc">每张 +9 槽位</div></div>
        <div class="feature-item"><div class="feature-icon">📦</div><div class="feature-title">可叠加</div><div class="feature-desc">最多 2 张</div></div>
        <div class="feature-item"><div class="feature-icon">🎯</div><div class="feature-title">精准过滤</div><div class="feature-desc">更多过滤选项</div></div>
    </div>' \
    '' \
    "range-upgrade.html" "creative-upgrade.html"

# 生成创造升级页面
generate_page "creative-upgrade.html" \
    "创造升级" "🌟" "Creative Upgrade" \
    "最强大的升级卡，无消耗运行" \
    "创造升级是最强大的升级卡，安装后机器无需消耗任何资源即可运行。对于普通机器，无需消耗 FE；对于时间加速器，无需消耗时间流体。" \
    '<div class="stats-grid">
        <div class="stat-card"><div class="stat-value">0</div><div class="stat-label">FE 消耗</div></div>
        <div class="stat-card"><div class="stat-value">0</div><div class="stat-label">流体消耗</div></div>
        <div class="stat-card"><div class="stat-value">1</div><div class="stat-label">最大数量</div></div>
        <div class="stat-card"><div class="stat-value">⭐</div><div class="stat-label">稀有度</div></div>
    </div>' \
    '<div class="features-grid">
        <div class="feature-item"><div class="feature-icon">🌟</div><div class="feature-title">无消耗</div><div class="feature-desc">无需任何资源</div></div>
        <div class="feature-item"><div class="feature-icon">⚡</div><div class="feature-title">自带超频</div><div class="feature-desc">无需额外安装</div></div>
        <div class="feature-item"><div class="feature-icon">🔋</div><div class="feature-title">无限运行</div><div class="feature-desc">永久运行</div></div>
    </div>' \
    '' \
    "filter-upgrade.html" "basic-time-accelerator.html"

echo "All upgrade pages generated!"
