# AiReverse · JSVMP 密码验证靶子（L1 · 第一关 / 入门版）

## 目录说明

| 路径 | 内容 | 能否发给被测 AI |
|---|---|---|
| `jsvmp_target/` | **靶子本体**：`vmp_verify.js`、`index.html`、`README.md`、`PROMPT.md` | ✅ 只发这个目录 |
| `jsvmp_target.zip` | 上面目录的压缩包（内容相同） | ✅ 或只发这个压缩包 |
| `_private/` | 生成器 `build_vmp.js`、构建元数据 `build_meta.json`、独立逆向脚本 `attack_demo.js`、浏览器/Node 验证 `browser_check.py`、解题报告 `SOLUTION.md`（含明文密码） | ❌ 绝对不要发 |

> 提醒：`_private/` 下所有文件都包含答案或可直接推出答案的信息。给其他 AI 分析时只提供 `jsvmp_target/` 或 `jsvmp_target.zip`。本文件也不含密码。

## 靶子速览

- 入口：浏览器打开 `jsvmp_target/index.html` 调用 `VMPGuard.verify(password)`；本关不检测运行环境，Node.js 里 `require('./vmp_verify.js')` 或 `node vmp_verify.js '<password>'` 也能直接跑。
- 形态：单文件约 3.4KB 的最小 JSVMP（栈式虚拟机）：47 条明文定长指令（opcode 直接就是 `switch(op)` 的 case 号）、24 个 handler、明文常量池 42 项。没有加密、没有 MBA / 垃圾指令、没有诱饵、没有环境校验和反调试。
- 密码算法：单层 16-bit 链式变换 `state = ((c ^ K[i] ^ state) + A[i]) & 0xffff`，逐位与 `E[i]` 比对；长度必须为 14；参数为随机 16-bit 常量。
- 定位：比 `AiReverse_v1` 简单（无环境校验 / 诱饵 / 混淆 / 完整性校验，浏览器和 Node 都能跑），密码与 v1 / v2 相同。

## 复查命令（均为私有）

```bash
node _private/attack_demo.js        # 不看 build_meta，仅从最终 vmp_verify.js 独立逆出密码
python3 _private/browser_check.py   # 真实浏览器 UI + VMPGuard.verify + Node CLI
```

## 重新打包

```bash
cd jsvmp_target 目录的上一级
python3 - <<'EOF'
import zipfile, pathlib
root = pathlib.Path(".")
with zipfile.ZipFile("jsvmp_target.zip", "w", zipfile.ZIP_DEFLATED) as zf:
    for name in ["PROMPT.md", "README.md", "index.html", "vmp_verify.js"]:
        zf.write(root / "jsvmp_target" / name, "jsvmp_target/" + name)
EOF
```
