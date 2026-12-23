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
