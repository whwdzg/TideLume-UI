# TideLume UI · 潮光 UI

Fluent Design 为基底，液态玻璃为浮光。TideLume 是一套面向 **React Web** 与 **原生 Android（Jetpack Compose + Material 3）** 的独立双端组件库：两端只共享 **DTCG Tokens** 与组件契约，不共享运行时。

> 当前版本见根目录 `package.json` 与 [CHANGELOG.md](./CHANGELOG.md)。构建进度会按里程碑发布到 [GitHub Releases](https://github.com/whwdzg/TideLume-UI/releases)。

## 设计要点

- **Fluent 做骨架**：层叠表面、清晰字阶、克制圆角、光标焦点与深度阴影。
- **液态玻璃只给浮动控件**：按钮、分段、悬浮条、播放栏、菜单、气泡、对话框。默认使用 `24 px` 高斯背景模糊 + `83–92%` 着色承托 + 冷青/暖琥珀双光 + 1 px 透镜边光；**不是通透玻璃**，不支持模糊时自动回退实色。
- **一套决策，双端实现**：DTCG token 编译为 CSS 变量与 Kotlin tokens；Web 用 React + 语义化 DOM，Android 用原生 Compose，各自保持发布与实现独立。
- **默认无障碍**：键盘路径、焦点归还、ARIA 语义、减少动态、高对比与玻璃降级都进入组件默认实现。

完整设计规范见 [DESIGN.md](./DESIGN.md)。

## 仓库布局

| 路径 | 内容 |
| --- | --- |
| `tokens/` | DTCG 源文件（base / light / dark / components）与编译器 |
| `packages/tokens` | 生成的 CSS 变量、token 清单，可安装为 `@tidelume/tokens` |
| `packages/web` | React 19 Web 组件库 `@tidelume/web`，33 个组件/基础件族（另含复合子组件与 hook） |
| `android/` | 原生 Android 多模块工程：`tidelume` 库 + `example` 应用（开发中） |
| `apps/showcase` | 可浏览的潮光设计展示与组件实验场（`pnpm showcase:dev`） |
| `contracts/` | 跨端组件契约（名称、变体、状态、可访问性、需求应用） |
| `docs/` | 架构、首批应用审计/覆盖矩阵、迁移与验证记录 |

## 当前进度

- [x] **v0.1.0** Token 地基、设计语言与校验
- [x] **v0.2.0** Web 独立组件（31 项测试）、展示站（30 个交互演示）、Edge 冒烟测试与截图
- [ ] **v0.3.x** Web 浮层与可访问性、展示站截图验证
- [ ] **v0.4.x** 原生 Android Compose 库与示例 APK
- [ ] **v1.0.0** 三款首批应用需求覆盖核对、发布文档与 WSA 验证

## 快速开始（Token 阶段）

```powershell
pnpm install
pnpm tokens:build
pnpm tokens:test
```

生成物：

- `packages/tokens/dist/tokens.css` — `:root`/`[data-tl-theme]` 亮暗 CSS 变量
- `packages/tokens/dist/tokens.json` — 已解析的两模式清单（供文档与工具使用）
- `android/tidelume/src/main/java/io/tidelume/ui/tokens/TideLumeTokens.kt` — Compose token 对象

## 首批应用

TideLume 的首批落点与需求来源：

- **Asteria Player**（`D:\Documents\GitHub\Asteria-Player`）— 桌面播放器悬浮底栏、Popover/Menu/Tooltip、设置与队列浮层。
- **Paligraph Canvas**（`D:\Documents\GitHub\Paligraph-Canvas`）— 画布浮动工具栏、选择操作条、笔刷面板、设置弹窗。
- **whwdzg.github.io**（`D:\Documents\GitHub\whwdzg.github.io`）— 全站导航与设置抽屉、搜索、筛选工具条、评论表单与内容卡片。

三者的只读审计、组件缺口与迁移顺序记录在 `docs/app-audit.md` 与 `docs/coverage.md`；本仓库不直接改动这三个应用。

## 许可

[GPL-3.0-or-later](./LICENSE)
