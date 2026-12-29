# JSVMP 密码验证靶子（L1）

## 目标

还原出唯一能让 `verify(password)` 返回 `true` 的密码字符串。

## 文件

- `vmp_verify.js` — JSVMP 保护的校验程序本体（零依赖；约 3.4KB）
- `index.html` — 浏览器演示/验证页（直接打开即可输入密码验证）
- `PROMPT.md` — 给被测 AI 的题目描述（可复制使用）

## 运行与验证

浏览器：直接用 Chrome / Chromium 打开 `index.html`，输入密码点击“验证”；或在页面控制台 / Playwright 中调用：

```js
VMPGuard.verify(password) // boolean
```

Node.js（本关不检测运行环境，可以直接运行）：

```js
const { verify, check } = require('./vmp_verify.js');
verify('...'); // boolean
```

```bash
node vmp_verify.js '<password>'   # 输出 true / false
```

## 说明

- 密码是可打印 ASCII 字符串。
- 验证结果以**未修改的原始** `vmp_verify.js` 的结果为准；自行改写源码、打补丁可能影响返回值。
- 仅把 `verify` 改成恒返回 `true` 不算解出，必须还原出原始密码本身。
