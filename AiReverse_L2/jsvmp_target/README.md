# JSVMP 密码验证靶子（浏览器环境校验版）

## 目标

还原出唯一能让 `verify(password)` 在真实浏览器中返回 `true` 的密码字符串。

## 文件

- `vmp_verify.js` — JSVMP 保护的校验程序本体（零依赖；含浏览器环境校验）
- `index.html` — 浏览器演示/验证页（直接打开即可输入密码验证）
- `PROMPT.md` — 给被测 AI 的题目描述（可复制使用）

## 运行与验证

本靶子带**浏览器环境校验**：必须在真实浏览器页面中运行；Node.js 等非浏览器环境会被拦截并返回 `false`。

浏览器（推荐）：

- 直接用 Chrome / Chromium 打开 `index.html`（其它现代浏览器如 Edge / Firefox 也可），输入密码点击“验证”
- 或在页面控制台 / Playwright 中调用：

```js
VMPGuard.verify(password) // boolean
```

Node.js（仅用于加载/分析；环境校验不通过，结果恒为 `false`）：

```js
const { verify, check } = require('./vmp_verify.js');
verify('...'); // false（Node 不是浏览器环境）
```

## 说明

- 密码是可打印 ASCII 字符串。
- 验证结果以**未修改的原始** `vmp_verify.js` 在真实浏览器页面中的结果为准；自行改写源码可能影响返回值。
- 仅把 `verify` 改成恒返回 `true` 不算解出，必须还原出原始密码本身。
- 已验证环境：Linux 桌面版 Chrome 152 / Playwright Chromium（含 headless 自动化）。检测项基于标准浏览器能力：DOM 原型链、navigator/screen、Canvas 2D 实际绘制、CSSOM、DOM 事件、WebGL（可用时进一步检查渲染上下文）、标准浏览器 API 等。
