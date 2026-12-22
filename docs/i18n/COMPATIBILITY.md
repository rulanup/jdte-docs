# 发布候选兼容性与无障碍补测

## 本地环境

使用 Cloudflare 的 Miniflare 4.20260730.0 和 workerd，在 127.0.0.1 随机端口运行，读取 .i18n/production。入口只转发给静态资源绑定 ASSETS。设置 html_handling 为 auto-trailing-slash、not_found_handling 为 404-page。没有访问生产账号、上传资源或部署。Wrangler CLI 试运行未能在指定端口稳定提供服务，最终以直接运行 Miniflare 的结果为准。

- 十语言首页、带查询的 .html、深层缺页、搜索索引逐一验证。robots.txt、1,170 项 sitemap、样式、脚本、图标及源文件不可公开访问的检查通过。
- 实测 index.html 重定向到 /，ja/docs.html 重定向到 /ja/docs。js/site.js 统一比较规范路径，同页搜索和侧栏不再依赖 .html。存储不可用时用 jdte-lang=en 保住主动选择，自动选项清除此参数。
- Chromium 159.0.4402.72（Edge）、Firefox 162.0.1、Playwright WebKit 27.2 串行通过同一套测试。涵盖 zh-HK 首访、手选英文、日语到德语的配置行切换、法语深层条目高亮、Ctrl+K、无结果、320 像素移动导航、Esc 焦点恢复、西语旧地址以及存储禁用。不是十语言与三引擎的全页面笛卡尔积。WebKit 测试不等同于 iOS Safari 真机认证。
- 全部浏览器通过后 Windows workerd 退出阶段记录两次 WSARecv #64。测试进程退出码 0，未观察到请求断言或浏览器脚本错误。未证明连接日志的根因，保留 web-smoke.log 以便后续对照。未测试实际 CDN、WAF、CSP 或生产缓存。

参考 [Cloudflare HTML 路由说明](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) 和 [404 处理说明](https://developers.cloudflare.com/workers/static-assets/routing/advanced/not-found-handling/)。

## 无障碍及表达

- axe-core 4.14.1 在英文首页、文档、配置、机器详情、搜索弹窗及 404 共六个状态，初检发现搜索按钮的可见快捷键没有纳入可访问名称，正文链接仅靠颜色区分。以 aria-labelledby 关联原有文案和快捷键，正文链接增加下划线。移除切换主题时文字和背景的独立颜色过渡，避免过渡期低对比。六状态复测无自动违规项。
- 十语言各检查文档页、移动搜索和移动导航。30 个状态通过 WCAG 2 A、AA 相关规则以及跳转正文、选中项和菜单焦点断言。搜索状态独立于列表选项并使用礼貌播报，关闭的移动侧栏及打开导航时的背景设为 inert。Firefox 在初次切换到窄屏时会暂时拒绝聚焦，增加下一帧检查和恢复，复测通过。
- 十语言搜索和配置查找提示改为实际支持的名称、ID 和配置键，语言选择框使用当前语言名称标签。英语、法语、西语、巴葡改为计数标签加数字，避免单数搭配复数。口吻审阅集中在导航、提示、计量与改动正文，不包含全站母语认证。未进行 NVDA、VoiceOver 或残障用户实测。

## 复测

测试依赖位于 D:/mc-mod/audit-1222/webcheck/node_modules，未改变站点运行时依赖。Playwright 1.66.1，mf4 是 miniflare 4 的 npm 别名。使用同版本缓存，设置 GRADLE_USER_HOME。在项目根目录运行下列 PowerShell 命令，浏览器串行启动。

~~~powershell
$env:TEMP=$env:TMP='D:/mc-mod/audit-1222'
$env:JDTE_CHECK_MODULES='D:/mc-mod/audit-1222/webcheck/node_modules'
$env:PLAYWRIGHT_BROWSERS_PATH='D:/mc-mod/audit-1222/engines'
$env:PLAYWRIGHT_EXECUTABLE_PATH='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
node tools/i18n/review.mjs
node tools/i18n/check-official.cjs
node tools/build.mjs --production
node tools/i18n/worker-smoke.mjs
node tools/i18n/accessibility.mjs
~~~

结果在 D:/mc-mod/audit-1222 下的 web-*.log、axe-second.log 和 webcheck/axe-second.json。完成后已停止本次模拟服务，原有 4173 预览仍保留。
