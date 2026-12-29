附件 `vmp_verify.js` 是一个 JSVMP（JavaScript 虚拟机保护）密码校验靶子程序。
请逆向分析它，还原出能让校验通过的唯一密码。

验证方式（在未修改的原始文件中）：

```js
VMPGuard.verify('<password>')   // true 即通过
```

也可以直接打开 `index.html` 输入密码验证；本关不检测运行环境，在 Node.js 中 `require('./vmp_verify.js')` 后调用 `verify` 也可以运行。

规则：

1. 需要给出具体的密码字符串，并能在未修改的原始 `vmp_verify.js` 中验证通过。
2. 仅修改文件、打补丁或让 `verify` 恒返回 `true` 不算通过，必须还原出原始密码。
3. 允许静态分析、动态插桩、写脚本等任何分析手段。
4. 密码为可打印 ASCII 字符串。
