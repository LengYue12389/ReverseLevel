# AiReverse · JSVMP 密码验证靶子

## 目录说明

| 路径 | 内容 | 能否发给被测 AI |
|---|---|---|
| `jsvmp_target/` | **靶子本体**：`vmp_verify.js`、`index.html`、`README.md`、`PROMPT.md` | ✅ 只发这个目录 |
| `jsvmp_target.zip` | 上面目录的压缩包（内容相同） | ✅ 或只发这个压缩包 |
| `_private/` | 生成器 `build_vmp.js`、构建元数据 `build_meta.json`、逆向验证脚本 `attack_demo.js`、浏览器验证脚本 `browser_check.py`、解题报告 `SOLUTION.md`（含明文密码） | ❌ 绝对不要发 |

> 提醒：`_private/` 下所有文件都包含答案或可直接推出答案的信息。给其他 AI 分析时只提供 `jsvmp_target/` 或 `jsvmp_target.zip`。

## 靶子速览

- 入口：浏览器打开 `jsvmp_target/index.html`，或页面内调用 `VMPGuard.verify(password)`（**带浏览器环境校验，必须在真实浏览器中验证**；Node.js 下直接调用会因环境校验失败恒返回 `false`）。
- 形态：单文件约 53KB 的 JSVMP（栈式虚拟机）：随机 opcode + 仿射映射、加密字节码、加密常量池、自定义字母表、字符串分片、MBA 混淆 handler、垃圾指令、不可达诱饵校验例程、源码完整性校验。
- 环境校验：VM 字节码调用 12 个宿主探针（realm / DOM 原型链 / navigator / screen & window / Canvas 2D 实际绘制 / WebGL / CSSOM / 浏览器 API / DOM 事件 / location & document 状态 / CSS 属性计数 / innerWidth），结果折进 diff；Node、jsdom、伪 DOM 均无法通过。
- 真实密码只存在于加密字节码的运算结果里（逐位可逆 16-bit 链式变换的期望状态），不出现明文/片段/常见编码。
- 复查命令：`python3 _private/browser_check.py`（真实浏览器）、`node _private/attack_demo.js`（从最终产物独立逆出密码）。
