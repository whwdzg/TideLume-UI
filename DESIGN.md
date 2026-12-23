# TideLume UI · 潮光设计语言

> 潮汐的流动，光的温度。以 Fluent Design 的层叠、秩序与克制为骨骼，让液态玻璃只在真正漂浮于内容之上的控件上发光。

## 1. 设计定位

TideLume（潮光）不是一套「把面板都变透明」的玻璃皮肤。它把界面拆成三种职责清晰的材料：

1. **潮汐底景（Canvas）**：大面积的冷调浅雾或深海底色，可承载轻微潮光渐变、纹理和应用内容。它不抢戏，负责给界面一个可呼吸的环境。
2. **Fluent 实体层（Solid Layer）**：卡片、表单区、设置内容、列表、长文阅读面。依赖清晰的字阶、细分隔线、克制的抬升和 6–28 px 的圆角建立秩序。绝大多数内容不属于玻璃。
3. **光潮玻璃（Luminous Glass）**：只给**漂浮在内容之上的交互控件**——按钮、图标按钮、分段控件、悬浮工具栏、播放栏、底栏、菜单、气泡、提示、轻量浮层与抽屉头尾。它们像被潮水打磨的透镜：先**高斯模糊**后面的内容，再用一层厚实的有色底把模糊结果「托住」，最后叠加冷青与暖琥珀两道高光。

这套分工是 TideLume 与「通透玻璃」的根本区别：**模糊是基底，不是装饰；有色底必须足够厚，前景必须始终可读。**

## 2. 设计原则

- **层叠先于透明**：先问「它浮在谁上面、为什么需要浮起来」，再决定是否使用玻璃。没有景深关系的容器不通透。
- **光是信息**：冷青 `tide` 代表当前、主要动作与潮汐方向；暖琥珀 `lume` 只在少数「有温度的发光时刻」出现（强调 CTA、提示、进度、选中态）。两种光不争抢。
- **模糊被着色承托**：玻璃表面至少 72% 的主题底色；主玻璃 82–84%，强调玻璃 86–88%。视觉上应能感知到「后面有内容在缓慢流动」，但不能读清后面的文字或形状。
- **克制的动效**：Fluent 的进入/退出节奏 + 按压时的轻微收缩 + 选中滑块的一次短促弹性。没有持续摇晃的液体、没有跟随指针的 3D 倾斜。
- **平台原生**：Web 用 React + 语义化 DOM + CSS 变量；Android 用 Kotlin + Jetpack Compose + Material 3。共享 DTCG Tokens 与组件契约，不共享运行时。
- **可访问性是材料的一部分**：玻璃降级、减少动态、键盘路径、焦点归还和对比度都在默认路径中实现，而不是额外补丁。

## 3. 视觉基础

### 3.1 圆角与形状

| 角色 | Token | 值 |
| --- | --- | --- |
| 紧凑标记 / 焦点 | `radius.xs` | 4 px |
| 小控件 | `radius.sm` / `radius.md` | 6 / 8 px |
| 输入框、标签 | `radius.lg` | 12 px |
| 分段控件、Toast | `radius.xl` | 16 px |
| Popover、工具栏 | `radius.2xl` | 20 px |
| 对话框、抽屉、播放栏、底栏 | `radius.3xl` | 24 px |
| 大面板圆角 | `radius.4xl` | 28 px |
| 按钮 / 胶囊 | `radius.full` | 999 px |

圆角随控件高度增加而增加，但漂浮控件避免极端嵌套。玻璃表面的边界用 1 px 内描边 + 内高光表达，而不是粗重外框。

### 3.2 间距与尺寸

4 px 基准，辅以 2 px 的半步：`space.0-5` 到 `space.20`。控件高度固定为 `28 / 32 / 40 / 48`，常用按钮 md 40 px（HIG 触控 44 px 由 Android 的 minimumInteractiveComponentSize 或扩大热区补足）。分段控件 32/40 px，输入框 32/40 px，对话框 400/560/760/980 px 四档。

### 3.3 字体

- 展示：`Segoe UI Variable Display` → Segoe UI → Microsoft YaHei UI → PingFang SC → Noto Sans SC。
- 正文：`Segoe UI Variable Text` 同序回退。
- 等宽：`Cascadia Code` → Cascadia Mono → Consolas。
- 字阶：12 / 13 / 14 / 16 / 18 / 22 / 28 / 36 / 44 / 56 px。正文 14 px / 1.5；文档和大标题可有更松的展示排印。Display 标题允许 `tracking.tight`（-0.6 px）；UI 标签不额外拉开字距。
- 数字控件（时间、音量、进度）使用 `font-variant-numeric: tabular-nums`，避免跳动。

### 3.4 颜色

颜色由三层构成：**基础色板** → **语义色** → **组件 token 别名**。基础色板不直接被组件引用。

| 色系 | 作用 | 关键值 |
| --- | --- | --- |
| `tide` | 冷青主强调，潮汐方向 | 700 `#0D6776` / 300 `#6CD9E2` |
| `lume` | 暖琥珀微光，少量强调 | 300 `#FFCB4D` / 500 `#F58A18` |
| `neutral` | 冷蓝灰墨色体系 | 950 `#091B26` / 50 `#F1F7FA` |
| `red` / `green` | 危险与成功状态 | 600 `#C92F35` / `#0F8C5B` |

亮色不是把暗色反过来：亮色像清晨的雾面海水，`bg.canvas` 为 `#F1F7FA`；暗色像深海中的生物光，`bg.canvas` 为 `#07131C`，主强调提亮到 tide.300，发光阴影带一点青色环境光。

关键对比度（由 `tokens/tokens.test.mjs` 持续验证）：正文/次级/三级文字在 canvas 与 surface 上都 ≥ 4.5:1；accent/lume/danger 液态按钮文字在叠合后背景上 ≥ 4.5:1；状态文案在对应 soft 底色上 ≥ 4.5:1。

### 3.5 阴影与发光

- `shadow.control`：紧贴控件的小投影，负责「离开平面」。
- `shadow.glass`：双层大扩散阴影，暗色额外叠加青色环境光。
- `shadow.overlay`：弹层用深远阴影，营造明确前后景。
- `shadow.glow`：仅用于焦点态或强调元素的柔光，不常驻。
- 玻璃内高光：`glass.highlight` 的 1 px 顶部内高光，`glass.border` 的细亮边，`glass.stroke` 的暗侧轮廓，三者共同表达「透镜边缘」。这些由 CSS/Compose 内部绘制，不作为额外阴影 token 叠加。

### 3.6 层级

`z.base 0` → `sticky 10` → `floating 20` → `overlay 40` → `dialog 50` → `drawer 60` → `popover 70` → `toast 80` → `tooltip 90`。浮动控件不创造随意的新层级；弹层从 Portal 渲染，并读取 `TideLumeProvider` 的 portal container。

## 4. 光潮玻璃 · 材料配方

### 4.1 三层结构

1. **高斯模糊层**：`backdrop-filter: blur(var(--tl-blur-glass-md)) saturate(var(--tl-effect-glass-saturation)) brightness(var(--tl-effect-glass-brightness))`。三档模糊 16 / 24 / 36 px；默认 `md = 24 px`。Android 使用 Haze 的原生 RenderEffect 产生同样的背景高斯模糊。
2. **着色承托层**：`background-color` 始终取自 `glass.fill`（约 83% 不透明）、`glass.strong`（92%）或 `action.*.bg`（86–95%）；其下再叠加一条从冷青到透明、和一条低强度暖光的 `linear/radial-gradient`。这就是「不要通透玻璃」的机制：模糊后的背面被厚色层压暗或提亮，只剩色光流动。
3. **透镜表层**：`::before` 的斜向流光；`::after` 的 1 px 内边高光；外轮廓用 `1px solid` + `shadow.control`。按钮在 hover 提升亮度/边光，active 下压 1 px 并 scale 0.985，selected 显示柔和的青色描边与光晕。

默认配方（Web CSS 引用 token，Android 使用同一组 token 数值）：

| 参数 | Token | 值 |
| --- | --- | --- |
| 背景模糊 | `blur.glass.md` | 24 px |
| 饱和度增强 | `effect.glass.saturation` | 1.35 |
| 亮度修正 | `effect.glass.brightness` | 1.03 |
| 中性填充（亮/暗） | `color.glass.fill` | `#F4FAFD` 83% / `#102733` 84% |
| 强填充 | `color.glass.strong` | 92% / 92% |
| 无模糊回退 | `color.glass.fallback` | 实色 `#EDF6FA` / `#102530` |
| 边光 | `color.glass.border` | 60–90% / 24% |
| 冷光 | `color.glass.sheen` | 30% / 22% |
| 暖光 | `color.glass.sheen-warm` | 22% / 14% |

### 4.2 什么能用玻璃

**使用**：Button / IconButton（accent、glass、lume、danger）、SegmentedControl 容器与滑块、FloatingBar、PlaybackBar、NavigationBar、Tabs 的 pill 容器、Dialog/Drawer（面板本体，使用 strong 填充）、Popover、Menu、Tooltip、Toast。

**不使用**：Card 默认、列表行、大段设置内容、文章阅读区、输入框本体、代码块、长滚动的侧栏主体。Card 可以提供显式 `glass` 变体，但它不默认通透；密集的列表/长文绝不铺玻璃。

### 4.3 必选降级链

1. `prefers-reduced-transparency: reduce` 或浏览器不支持 `backdrop-filter` → 使用 `glass.fallback` 实色底，去掉模糊，保留边光与阴影。
2. `TideLumeProvider` 的 `material="solid"` 或作用域 `data-tl-glass="solid"` → 同样回退实色。
3. 用户开启「减少动态」或 `prefers-reduced-motion: reduce` → 所有动效时长压缩为约 0.01ms，仅保留无移动的即时颜色/状态切换；流动装饰动画停止。
4. `forced-colors: active` / Windows 高对比 → 强制系统色、加可见实线框、移除高光与渐变；Web 与 Android 的主题都要保留 `2px` 焦点轮廓。
5. 移动端不因屏幕小就自动砍掉玻璃，而是在低端机/节电/WSA/远程桌面等场景可选择 `material="solid"`；Android 在 API 31 以下且无法 RenderEffect 时也回退为不透明或仅降级方案，不假装模糊。

### 4.4 禁止事项（Anti-patterns）

- 使用 `rgba(255,255,255,.15)` 这类全通透背景 + 只有 `backdrop-filter` 的「水玻璃」。TideLume 的玻璃填充必须符合 `glass.*` token 的 alpha 下限。
- 玻璃套玻璃、玻璃上再叠重阴影、卡片四层嵌套。
- 给长列表每行都加 `backdrop-filter`；给大面积滚动面板用 `lg` 模糊。
- 仅靠颜色表示错误/禁用/选中；焦点靠 `outline: none` 藏起来。
- 在按钮上同时放 accent 和 lume 两种强光；发光效果常驻全屏。
- 让 Web 与 Android 共享 React/Compose 运行时代码。两端只共享 `tokens/`、`contracts/` 与设计文档。

## 5. 动效

| 语义 | Token | 用途 |
| --- | --- | --- |
| 即时反馈 | `motion.duration.instant` 90 ms | 按压、focus 环 |
| 快 | `fast` 140 ms | hover 颜色、tooltip 出现 |
| 标准 | `normal` 200 ms | Segmented 滑块、弹出菜单、开关 |
| 慢 | `slow` 320 ms | Dialog / Drawer 进入 |
| 更慢 | `slower` 480 ms | 页面级布局过渡（谨慎） |
| 环境 | `ambient` 6000 ms | 背景潮光极慢循环，仅展示/装饰，必须可停 |

缓动：`standard cubic-bezier(.2,0,0,1)`；`decelerate cubic-bezier(0,0,0,1)`；`accelerate cubic-bezier(.7,0,1,1)`；`spring cubic-bezier(.34,1.56,.64,1)` 仅用于小滑块/选中指示器与 Toast 进入，不用于位移很大的弹层。

## 6. 可访问性约定

- 每个 IconButton 必须有 `label`/`aria-label`；`pressed` 时向辅助技术暴露 `aria-pressed`。
- `Tabs` 与 `SegmentedControl` 是不同语义：前者控制面板（`tablist` / `tab` / `tabpanel`），后者是互斥选择（`radiogroup` / `radio`）；不要用其中一个冒充另一个。
- `Switch` 用 `role="switch"` + `aria-checked`；`Checkbox` 用 `role="checkbox"`；二者都有可见焦点与 Space 激活。
- 对话框/抽屉：初始焦点进入面板、Tab 循环、Escape 关闭、关闭后归还触发元素；打开期间背景滚动锁定；支持 `dismissible=false` 用于不可中断流程。
- Popover/Menu/Select/Tooltip 都渲染到 portal，自动翻转并夹取在视口内；点击其他浮层不会误关父级面板，Escape 只关闭最上层。
- 目标尺寸：移动端主要交互至少 44×44 px 热区；视觉尺寸可 32/36 px，但用 padding/pseudo 扩展。
- `prefers-reduced-motion`、`prefers-contrast: more`、`forced-colors` 都应有实际样式结果，而不只是 token 存在。

## 7. 跨端架构与发布边界

```
tokens/*.tokens.json  ──►  tokens/build.mjs  ──►  CSS vars   (Web)
        │                                      └─►  Kotlin tokens (Android)
        │
contracts/components.json  ──►  docs & coverage tests
        │
        ├─► packages/web        独立 React 组件（仅依赖 React 与 @tidelume/tokens）
        └─► android/tidelume    独立 Compose 库（仅依赖 Compose / Material3 / Haze）
```

- **唯一共享源**是 `tokens/` 与 `contracts/`。Web 与 Android 各自实现视觉与交互，只对齐 token 名、属性/状态名和组件契约；没有共享 JS 运行时、WebView 或 KMP UI。
- Web 版本与 Android 库版本一起推进，root `package.json`、`packages/*/package.json`、`android/gradle.properties` 里的版本保持同步；每个里程碑提升版本并在 GitHub Releases 记录。
- 组件拆分原则：每个组件一个目录，含 `.tsx`、`.css`、测试；内部共享原语集中在 `internal/`；Android 每个组件独立 `.kt` 文件，主题/材质基础放 `theme/` 与 `glass/`。禁止把多个独立组件堆进单一巨型文件。
- 新增组件前先在此文档定义其材料、状态、键盘与降级方式，再在契约中登记，最后实现与测试。

## 8. 首批应用采用顺序

| 应用 | 优先采用的内容 | 理由 |
| --- | --- | --- |
| Asteria Player | IconButton、Button、Tooltip、Popover、Menu/Select、Slider、Switch、NumberField、PlaybackBar、Toast、Drawer | 对应其密集的桌面悬浮操作、底栏播放器与设置/队列面板 |
| Paligraph Canvas | ThemeProvider、GlassSurface、FloatingBar、IconButton、SegmentedControl、Slider、Switch、Popover、Dialog、Toast、Tabs、SwatchPicker | 对应其画布工具 dock、笔刷选项、设置弹窗与导出菜单 |
| whwdzg.github.io | Button、IconButton、TextField/SearchField、Select、Tabs、Chip/Badge、Card、Dialog、Drawer、Menu、Toast、List | 对应全站设置、搜索、归档筛选、评论表单与内容卡片 |

具体字段级需求、现状证据与迁移建议见 `docs/app-audit.md` 和 `docs/coverage.md`。应用自身不改写全局 CSS 变量即可先局部接入；迁移时先切低风险「原子控件」，再切浮层，最后切全站壳层。

## 9. 品牌与命名

- 中文名：**潮光 UI**；英文名：**TideLume UI**；包名 `@tidelume/*`，Android namespace `io.tidelume.ui`。
- CSS 前缀：`tl-`；变量前缀：`--tl-`；Compose 组件以 `Tide` 开头（如 `TideButton`），Web 用无前缀 PascalCase（`Button`）。
- 设计语言关键词：雾海、生物光、透镜边、厚重而非通透、冷暖双光、克制的弹性。
