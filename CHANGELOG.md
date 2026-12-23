# Changelog

All notable changes to TideLume UI are documented here. Versions follow the root
`package.json` and `android/gradle.properties`; milestone releases are published on
[GitHub Releases](https://github.com/whwdzg/TideLume-UI/releases).

## [0.1.0] — 2026-12-23

### Added

- TideLume（潮光）设计语言 v0.1：Fluent 基底与「高斯模糊 + 厚着色 + 透镜边光」液态玻璃材料规范（`DESIGN.md`）。
- DTCG token 源：基础色板/尺度/动效、亮暗语义、组件别名，共 333 个 token（含 2 个模式）。
- `tokens/build.mjs`：别名解析、循环/重复/类型检查、WCAG 关键对对比度校验；生成 Web CSS 变量、解析清单与 Compose Kotlin tokens。
- Tokens 单元测试 7 项：主题路径完整、模式一致性、生成物同步、玻璃 alpha 下限与回退、AA 对比度。
- 包骨架 `@tidelume/tokens` 与 Android `tidelume` 模块生成目录。

[0.1.0]: https://github.com/whwdzg/TideLume-UI/releases/tag/v0.1.0

## [0.2.0] — 2026-12-23

### Added — `@tidelume/web`

- React 19 + TypeScript 独立实现，纯 CSS 变量与 `tl-` 前缀；无运行时 CSS-in-JS 依赖。
- 33 个组件/基础件族（另含 MenuItem 等复合子组件、TideLumeProvider 与 useToast/useTideLume）：Button、IconButton、GlassSurface、FloatingBar、PlaybackBar、SegmentedControl、Tabs、NavigationBar、TextField、TextArea、SearchField、NumberField、Select、Slider、Switch、Checkbox、Badge、Chip、Avatar、SwatchPicker、ProgressBar、Card、List/ListItem、EmptyState、Spinner、Skeleton、Alert、Dialog、Drawer、Popover、Menu/MenuItem、Tooltip、Toast。
- 共享内部原语：Portal、可受控状态、锚定定位/翻转、浮层层级栈、点击外部/Esc 关闭、焦点陷阱与焦点归还、滚动锁、ref 合并与 trigger 克隆。
- 液态玻璃 base `.tl-glass`：模糊 + 饱和/亮度、厚着色三色渐变、内高光、透镜细边、多层阴影；`@supports`、`prefers-reduced-transparency`、`data-tl-glass="solid"` 与 `forced-colors` 四重降级。
- 无障碍：ARIA 角色与关联、键盘方向键、roving focus、Esc 归还、初始聚焦、`aria-live` toast、`prefers-reduced-motion`。

### Added — showcase

- 五个可深链页面：概览、组件、材质实验室、Tokens、接入指南；支持浅/深/跟随系统、玻璃/实色切换与移动端底栏。
- 30 个可交互组件演示，按操作/表单/导航/浮层/展示筛选。
- Token 浏览器读取解析清单，支持当前主题色板、字阶/圆角/间距/动效与变量搜索复制。
- 10 张真实 Edge 截图、18 项浏览器冒烟断言（含 reduced-transparency 强制回退后的 blur 检查）。

### Verifier

- `pnpm tokens:test` 7/7；`pnpm --filter @tidelume/web test` 31/31；showcase manifest 测试 2/2。
- `apps/showcase/scripts/smoke.mjs` 18/18；`capture.mjs` 生成 `docs/screenshots/`。

[0.2.0]: https://github.com/whwdzg/TideLume-UI/releases/tag/v0.2.0
