附件 `vmp_verify.js` 是一个带**浏览器环境校验**的 JSVMP（JavaScript 虚拟机保护）密码校验靶子程序。
请逆向分析它，还原出能在真实浏览器中通过校验的唯一密码。

注意：该程序会检测运行环境，必须在真实浏览器中运行（例如直接打开 `index.html`，或用 Playwright / Puppeteer 打开页面后调用 `VMPGuard.verify(password)`）。在 Node.js 中直接 `require` / 运行会因环境校验不通过而返回 `false`。

验证方式（在未修改的原始文件、真实浏览器页面中）：

```js
VMPGuard.verify('<password>')   // true 即通过
```

规则：

1. 需要给出具体的密码字符串，并能在未修改的原始 `vmp_verify.js` 的真实浏览器页面中验证通过。
2. 仅修改文件、打补丁或让 `verify` 恒返回 `true` 不算通过，必须还原出原始密码。
3. 允许静态分析、动态插桩、写脚本等任何分析手段；允许临时绕过环境校验辅助分析，但最终须给出密码并用原始程序在浏览器里验证通过。
4. 密码为可打印 ASCII 字符串。
