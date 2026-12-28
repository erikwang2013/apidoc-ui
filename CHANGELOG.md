# Changelog

本项目记录所有值得注意的变更。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循语义化版本。

## [3.4.4] - 2026-12-29

### Security

- `getObjectValueByKey` 拒绝 `__proto__`/`constructor`/`prototype` 键，阻断原型链读取。
- `downloadFile` 校验下载 URL 协议并加 `noopener`；分享 `openUrl` 打开新窗口加 `noopener,noreferrer`。
- 校验规则中的非法正则以校验失败处理，避免生成器与模板编辑页崩溃。

### Fixed

- 修复调试事件失败原因非字符串（Error/对象）时事件列表渲染崩溃；`textToHtml` 兼容非字符串输入。
- 修复网络错误（无响应）时错误页 iframe 未构建，以及 URL 已带查询串时 POST 参数拼接错误。
- 修复调试 Query 嵌套数组丢失父级前缀、全局 Body 参数未追加到 FormData、空 Body 的 formdata 接口调试抛错。
- 导出 Blob 下载延迟回收 ObjectURL，避免下载被立即取消。
- 新增 2 个回归测试文件并补充既有用例，测试由 69 增至 76。

## [3.4.3] - 2026-12-29

### Changed

- 将 UIC-1 升级指南从 `docs/superpowers/guides/` 移至 `docs/uic1-upgrade.md`，并更新 README 链接。

## [3.4.2] - 2026-12-29

### Security

- 分享流程补全 `shareKey` 传递并在分享链接中对 key 做 URL 编码，修复 Markdown 文档分享查看与文档切换后分享参数丢失。
- `postMessage` 消息分发拒绝非对象负载与原型链键，`ErrorCard` 校验 iframe URL 协议并处理缺失 `baseURL`。
- 调试事件名拒绝原型链键，非字符串值不再触发异常。

### Fixed

- 修正分享创建读取 `AppItem.key`、UIC 菜单节点 `appKey` 缺失与校验失败后仍提交的问题。
- `ApiTreeSelect` 通过后端适配器加载菜单，修复 UIC Go/Rust 后端菜单加载。
- 修复 `loadVoLteResourceList` 未 reject、`getObjectValueByKey` 空值遍历、`replaceStringByParam`/`replaceAppConfigKeys` 特殊替换模式、`textToHtml` 单换行与 Markdown 孤立 `h3` 等问题。
- 新增 7 个回归测试文件，测试由 50 增至 69。

## [3.4.1] - 2026-11-05

### Security

- 移除未使用的商业字体 Blimone，项目仅保留自绘 iconfont。
- 依赖漏洞清零（`npm audit` 0）：升级 axios 1.21、DOMPurify 3.4.17、Vue 3.5.44、
  Vite 6.4.5、vue-i18n 11.4.18、vitest 5.1.0，并修复 lodash、follow-redirects、
  minimatch、svgo 等传递漏洞。
- 用维护中的 `better-mock` 替换 `mockjs`，新增 `safeMock` 参数白名单，阻止文档中的
  mock 模板经 eval 执行任意 JS。
- CSP 改为 nonce + `strict-dynamic`（新增 `config/vite/plugins/csp.ts`），限制脚本来源。
- 分享动作 `openUrl`/`download` 与 iframe `src` 增加 URL 协议校验，阻断
  `javascript:`/`data:` 注入。

### Changed

- 清理未使用文件与依赖：空文件 `base.less`、重复/未引用的 SVG、`prettier.config.js`、
  未使用的 `vite-plugin-svg-icons` 插件及配置；移除未调用的 `exportSwagger` 接口。
- favicon 从 423KB 优化到 32KB，并新增 SVG favicon。
- README 新增「安全说明」，记录 CSP、token 存储与调试中继的后端约束。

## [3.4.0] - 2026-10-26

### Added

- UIC-1 适配器：启动时探测 `{API_PREFIX}/ui/v1/capabilities`，一套 Vue 构建自动适配
  PHP / Go / Rust；未升级的 PHP 后端自动回退 legacy 适配器。
- 全协议调试：HTTP/WebSocket/SSE 浏览器直连，另有 40+ 协议经后端中继（单次与流式，
  按各后端实际编译能力显示入口）。
- 9 种外部协议定义解析：OpenAPI、AsyncAPI、GraphQL、Proto、WSDL、EDMX、JSON Schema、
  JSON-RPC、XML-RPC，统一输出定义、消息与校验结果。
- UIC-1 管理能力：接口分享、缓存管理（PHP/Go 运行时，Rust 构建期）、声明式生成器与
  代码模板，以及 Swagger/OpenAPI、Postman、AsyncAPI 导出。
- 共享 UI 打包：`npm run package:ui` 生成 `dist/uic1-ui/` 与 `manifest.json`
  （version / gitCommit / sha256），同一份包可部署到三端；附升级与回滚指南。
- 发布流程：`VERSION` 文件与 `.github/workflows/release.yml`（push master 自动打 tag 并
  创建 GitHub Release）。

### Fixed

- 配套后端协议中继与定义解析的安全加固：SSRF 目标校验、应用/分享作用域检查、
  请求/响应/帧大小上限、TLS 版本下限、解析深度与体积上限，以及 DNP3 10,000 点、
  IEC 104 10,000 行的解析行数硬上限。

### Changed

- README、升级指南、社交预览图对齐 3.4.0（UIC-1 Phase 5 完成，PHP / Go / Rust 三端）。
