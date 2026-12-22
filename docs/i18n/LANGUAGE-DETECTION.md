# 首次访问语言选择

语言表在 content/locales/index.json。英语占用默认路径，简中提供源文。只有默认语言的目录首页会在 head 中执行协商。带语言目录的地址和默认语言的深层地址保持原样。显式 index.html 可直接打开英文，静态托管若先将其重定向到 /，应使用菜单选择 English 固定偏好。

1. 读取本域 jdte.locale，仅接受已登记的值。
2. 按顺序遍历 navigator.languages，最后尝试 navigator.language。跳过无效或不支持的标签。Intl.Locale 先查精确匹配，再按文字系统匹配，最后选同语种首项。繁体脚本优先于 CN 地区，简体脚本优先于 HK 地区。葡语统一落到 pt-BR。
3. 没有匹配时保持英文。自动切换使用 location.replace，手选用 assign，保留 query 与 hash。选择 Automatic 或其本地名称清除偏好并立即协商当前页面。存储被禁用时只能保证当次导航。此时手选英文首页会附加 jdte-lang=en，防止 Workers 将 index.html 规范到 / 后再次自动切换。恢复自动时移除该参数。
4. 选择框旁提供 noscript 链接。旧地址通过脚本带上查询串和已有片段，无脚本时有 meta refresh 与静态链接。无需定位或网络服务。

本地运行 node tools/serve.mjs。生产候选通过 node tools/build.mjs --production 生成到 .i18n/production，切勿直接发布整个工作树。生产元数据使用 https://jdte.xingyea.xyz/ 的无扩展名路径。已在本地 workerd 验证 HTML 路由、404 和重定向。上线前仍需核实实际部署的路由及 CSP。尚未在生产 Workers 上改动或验证规则。

回归用 node --test tools/test/discovery.test.mjs 与 node tools/i18n-routing.mjs。后者需要本地及生产候选两份构建、Playwright 和 Chromium。不同路径共用一个 origin 时也会共用语言偏好。
