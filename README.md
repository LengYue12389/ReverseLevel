# ReverseLevel · JSVMP 密码验证靶子（L1 / L2 / L3）

三道 JSVMP（JavaScript 虚拟机保护）密码校验靶子，难度递增，用来测试 AI 或人的逆向能力。每一关的任务相同：还原出唯一能让 `verify(password)` 返回 `true` 的密码。

## 目录

| 目录 | 靶子 | 体积 | 运行环境 |
|---|---|---|---|
| `AiReverse_L1/` | 入门：最小单层 JSVMP | 约 3.4 KB | 浏览器 / Node.js |
| `AiReverse_L2/` | 混淆 + 浏览器环境校验 | 约 53 KB | 仅真实浏览器 |
| `AiReverse_L3/` | 双层 JSVMP + 环境校验 + 反调试 | 约 236 KB | 仅真实浏览器 |

每个目录里：

- `jsvmp_target/` — 靶子本体：`vmp_verify.js`（校验程序）、`index.html`（验证页）、`README.md`、`PROMPT.md`（给被测 AI 的题目描述，可直接复制）
- `jsvmp_target*.zip` — 上面目录的压缩包，内容相同

## 怎么用

1. 选一关，把 `jsvmp_target/`（或 zip）单独拷到一个干净目录。
2. 把 `PROMPT.md` 的内容连同 `vmp_verify.js` 发给被测 AI。
3. 拿到密码后，用**未修改的原始** `index.html` 验证。

验证方式：用浏览器打开 `index.html`，输入密码点“验证”；或在页面控制台 / Playwright 里调用：

```js
VMPGuard.verify('<password>')   // true 即通过
```

L1 不检测运行环境，也可以直接跑：

```bash
node vmp_verify.js '<password>'   # 输出 true / false
```

## 规则

- 必须给出具体的密码字符串，并在未修改的原始 `vmp_verify.js` 中验证通过。
- 把 `verify` 改成恒返回 `true`、打补丁，都不算通过。
- 允许静态分析、动态插桩、写脚本等任何分析手段。
- 密码是可打印 ASCII 字符串。

## 说明

- 仓库里只有靶子，不含答案和生成器。
- L2 / L3 带浏览器环境校验，在 Node.js、jsdom 之类的环境里会恒返回 `false`，必须用真实浏览器（Chrome / Chromium / Edge / Firefox）。
- L3 还检测调试和篡改：在源码里插桩、hook 内建函数、附加调试器断点，都会让校验失败。
- 各关的详细说明见对应目录里的 `README.md`。
