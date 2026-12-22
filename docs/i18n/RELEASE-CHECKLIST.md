# 发布检查点

## 已完成

- [x] 在本地 main 和版本匹配的源码归档上独立核对，未覆盖模组工作树。原始文档树归档在 D:/mc-mod/audit-1222/before.tar。
- [x] node tools/build.mjs、node --test --test-concurrency=1 tools/test/*.test.mjs、node tools/validate.mjs。89 项通过。二轮测试日志 last-tests.log、last-validate.log。
- [x] node tools/build.mjs --production 与 node tools/i18n/artifacts.mjs。候选在 .i18n/production。不要直接部署工作树或 .i18n 父目录。
- [x] PLAYWRIGHT_EXECUTABLE_PATH 指向 Edge，TEMP 与 TMP 指向 D 盘审查目录。node tools/i18n-browser-check.mjs、node tools/i18n-routing.mjs、node tools/i18n-screens.mjs。协商实测通过后，旧地址首次批量超时，使用 --legacy-only 在导航请求模式复测 240 个地址。原 browser-check 的交互部分单独补跑，显式 en-US 避免浏览器系统语言影响英文基准。没有重复跑其重叠的全页布局。日志 browser3.log、routes.log、legacy.log、interact2.log、screens.log。截图见 D:/mc-mod/audit-1222/gallery.html。
- [x] 隔离注入测试覆盖数值、单位、重复、额外数、已知否定句、占位符、配置默认值、中文残留、键增删、链接、锚点、索引语言、英语入口自跳和俄语复数。见 discovery.test.mjs、mechanics.test.mjs、catalog.test.mjs。特定句式与固定配置断言仅保护相应案例。

## 二轮结论与后续维护

- [x] REVIEW-QUEUE.md 已归档。原始 306 个英文告警、23 个严格数量页面和 1 条新增 TPS 告警均有 EN-REVIEW.md 裁决。node tools/i18n/review.mjs 与 node tools/i18n/counts.mjs 均无待审项。仍输出原始差异，按 en-decisions.json 的精确证据复核。
- [x] 英文改动涉及 62 个页面对象。对 68 个英文、9 个非英文高级 AE 输出和巴葡顶级精华页执行七档浏览器回归，详见 eng-browser.log。修正时间定格器断言回归后补跑其七档检查。
- [x] 已核对版本匹配的外部材料资源，详见 OFFICIAL-TERMS.md。无官方译名条目保留项目用语，后续跟踪。
- [ ] 本地 workerd 已验证静态资源和语言路由。实际发布时再验证根路径、扩展名、目录首页、CSP、缓存、搜索引擎访问和自定义 404。未做线上发布。
- [x] 三引擎交互和移动端 axe 检查通过，详见 COMPATIBILITY.md。后续安排真机与读屏复核。

## 增量维护

修改中文页面、配置、名称或模板后运行 node tools/i18n/review.mjs 自动准备 --audit 源包。review 用 source-hashes.json 标出新增、删改的源键。逐个处理对应语言，按 terms.json 校对专名，确认所有语言都更新后才使用 review.mjs --snapshot 更新基线。此基线记录文本状态，不表示翻译已批准。UI 源键来自英文 ui.json，模板新增字符串须同步登记。旧的 .i18n/out 是前轮草稿，未随正式修复同步，禁止不经差异检查直接重新组装覆盖正式包。

新增语言先改 content/locales/index.json，保持 default=en、source=zh-CN。补齐 names、materials、pages、config、ui、summaries、releases、terms 和自动选项标签。补充地区与脚本测试，核对复数形式，重新跑上述检查。自动识别不需要增设地理定位或在线服务。
