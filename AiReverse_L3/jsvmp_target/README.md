# JSVMP 密码验证靶子（v2：双层虚拟机 + 浏览器环境校验 + 反调试）

## 目标

还原出唯一能让 `verify(password)` 在真实浏览器页面中返回 `true` 的密码字符串。

## 文件

- `vmp_verify.js` — JSVMP 保护的校验程序本体（约 236KB，零依赖；含浏览器环境校验、反调试与完整性校验）
- `index.html` — 浏览器演示/验证页（直接打开即可输入密码验证）
- `PROMPT.md` — 给被测 AI 的题目描述（可复制使用）

## 运行与验证

本靶子带**浏览器环境校验**与**反调试/完整性校验**：必须在真实浏览器页面中、以未修改的原始文件运行。

浏览器（推荐）：

- 用 Chrome / Chromium 打开 `index.html`（其它现代浏览器如 Edge / Firefox 也可），输入密码点击“验证”
- 或在页面控制台 / Playwright / Puppeteer 中调用：

```js
VMPGuard.verify(password) // boolean
```

Node.js（仅用于加载/静态分析）：环境校验不通过，结果恒为 `false`。

```js
const { verify, check } = require('./vmp_verify.js');
verify('...'); // false
```

## 特性概览

- **双层 JSVMP**：Stage A（gate VM，30 个 handler + 8 个诱饵）先做 15 项环境/反调试/源码完整性校验，把结果折叠进 64-bit gate key；Stage B（密码 VM，76 个语义变体 handler + 24 个诱饵 handler，4 组嵌套 switch 分发，约 3.5 万条指令）的字节码、常量池与分组表都由 gate key 派生密钥加密，密钥不对只能解出垃圾。
- **4 个诱饵校验例程**：各自接受不同的假密码，真例程内恒假谓词陷阱指向诱饵入口。
- **不规则垃圾**：多模板突发式垃圾、运行时恒假谓词 + 死代码块，密度随区段漂移。
- **密码算法**：两层 16-bit 可逆链式变换 + 置换表 + 32-bit 滚动哈希，期望状态表与参数均为随机 16-bit/32-bit 常量，密码不以明文/片段/常见编码出现。
- **反调试**：`debugger` + `performance.now()` 计时探针（>400ms 即失败）、`verify` 总耗时阈值（>1500ms 即失败）、13 个原生内建函数完整性检查、关键函数源码去空白 FNV 哈希（篡改/插桩即失败）。
- **环境校验**：window/document 域一致性、DOM 原型链、navigator/screen/window 指标、Canvas 2D 实际绘制像素、WebGL（不可用时降级）、CSSOM/CSS 属性计数、DOM 事件派发、浏览器 API、location/document 状态、原生/源码/计时动态探针。

## 说明

- 密码是可打印 ASCII 字符串。
- 验证结果以**未修改的原始** `vmp_verify.js` 在真实浏览器页面中的结果为准；改写源码、在源码里插桩、hook 内建函数或附加调试器断点都会导致校验失败。
- 仅把 `verify` 改成恒返回 `true` 不算解出，必须还原出原始密码本身。
- 已验证环境：Linux 桌面版 Chrome 152 / Playwright Chromium（含 headless 自动化，以及 `--disable-webgl` 降级路径）。
