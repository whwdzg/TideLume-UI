import { useState, type ReactNode } from "react";
import { Badge, Button, Card, IconButton, useToast } from "@tidelume/web";
import { Glyph } from "../components/Glyph";
import { repoUrl } from "../meta";

const INSTALL_SNIPPET = `# 在 pnpm workspace 中（当前尚未发布到 npm）
pnpm add @tidelume/web @tidelume/tokens

# 独立项目可先使用本地路径或仓库打包产物
pnpm pack --filter @tidelume/web`;

const REACT_SNIPPET = `import { Button, IconButton, PlaybackBar, TideLumeProvider } from "@tidelume/web";
import "@tidelume/web/tidelume.css";

export function PlayerDock() {
  return (
    <TideLumeProvider theme="system" material="glass">
      <PlaybackBar
        media={{ title: "潮汐与霓虹", subtitle: "Nocturne Harbour" }}
        progress={<SeekBar value={progress} onChange={setProgress} />}
        controls={
          <>
            <IconButton label="上一首" icon={<SkipBackIcon />} variant="subtle" />
            <IconButton label="播放" icon={<PlayIcon />} variant="accent" />
          </>
        }
        utilities={<IconButton label="播放队列" icon={<ListIcon />} variant="subtle" />}
      />
    </TideLumeProvider>
  );
}`;

const TOKEN_SNIPPET = `// 运行时强调色只覆盖语义变量，所有按钮 / 进度 / 焦点环随之更新
<TideLumeProvider
  theme="dark"
  material={reduceTransparency ? "solid" : "glass"}
  motion={reduceMotion ? "reduced" : "system"}
  style={{ "--tl-color-accent-default": trackColor }}
>
  <App />
</TideLumeProvider>`;

const ANDROID_SNIPPET = `// android/tidelume — 原生 Compose + Material 3，独立实现
TideLumeTheme(theme = TideThemeMode.System) {
    TidePlaybackBar(
        media = PlaybackMedia(title = "潮汐与霓虹", subtitle = "Nocturne Harbour"),
        progress = { TideSlider(value = progress, onValueChange = { progress = it }) },
        controls = { TideIconButton(label = "播放", ...) },
        utilities = { TideIconButton(label = "播放队列", ...) },
    )
}`;

const COVERAGE = [
  {
    app: "Asteria Player",
    kind: "Fluent 音乐 / 视频播放器",
    color: "tide",
    rows: [
      ["播放器外壳", "PlaybackBar · IconButton · Tooltip"],
      ["浮层菜单", "Popover · Menu · Select · Dialog · Drawer"],
      ["设置与输入", "Slider · Switch · NumberField · TextArea"],
      ["反馈与状态", "Toast · Alert · Badge · ProgressBar"],
    ],
  },
  {
    app: "Paligraph Canvas",
    kind: "画笔与 Markdown 无限画布",
    color: "lume",
    rows: [
      ["画布工具条", "FloatingBar · IconButton · Tooltip"],
      ["工具选项", "SegmentedControl · SwatchPicker · Slider · Switch"],
      ["弹窗与面板", "Dialog · Drawer · Popover · Menu"],
      ["反馈与状态", "Toast · Chip · Badge · EmptyState"],
    ],
  },
  {
    app: "whwdzg.github.io",
    kind: "沧海水鱼内容站",
    color: "mint",
    rows: [
      ["全站壳层", "NavigationBar · Tabs · Drawer · Menu"],
      ["内容与筛选", "Button · Chip · Select · SearchField"],
      ["文章与卡片", "Card · List · Avatar · Badge"],
      ["表单与反馈", "TextField · TextArea · Alert · Toast"],
    ],
  },
];

function CodeBlock({ title, language, code }: { title: string; language: string; code: string }) {
  const { toast } = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast({ title: "已复制代码", description: title, tone: "success", duration: 2200 });
    } catch {
      toast({ title: "复制不可用", description: "请手动选择代码。", tone: "warning" });
    }
  };
  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span className="code-block__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="code-block__title">{title}</span>
        <Badge tone="neutral" size="sm">{language}</Badge>
        <IconButton size="xs" variant="subtle" label={`复制 ${title}`} icon={<Glyph name="copy" size={14} />} onClick={() => void copy()} />
      </div>
      <pre tabIndex={0}><code>{code}</code></pre>
    </div>
  );
}

function FlowNode({ step, title, children, tone = "neutral" }: { step: string; title: string; children: ReactNode; tone?: "neutral" | "tide" | "lume" }) {
  return (
    <div className="flow-node" data-tone={tone}>
      <span className="flow-node__step">{step}</span>
      <div><strong>{title}</strong>{children}</div>
    </div>
  );
}

export function GetStartedPage() {
  const [tab, setTab] = useState<"web" | "android">("web");
  return (
    <div className="page-container inner-page">
      <header className="page-hero page-hero--start">
        <div>
          <div className="eyebrow">GET STARTED · 接入指南</div>
          <h1>先接一个控件，<br /><span className="ink-gradient">让整片海面亮起来。</span></h1>
          <p>不需要改整个应用。先装上 Provider 与一份 CSS，把一个按钮或一条悬浮栏换成 TideLume，再让颜色、焦点、动效和降级逐步统一。</p>
        </div>
        <div className="start-hero-card">
          <div className="start-hero-card__icon"><Glyph name="terminal" size={22} /></div>
          <span className="eyebrow">最小接入面</span>
          <strong>1 个 Provider</strong>
          <strong>1 份 CSS</strong>
          <strong>N 个独立组件</strong>
          <p>没有 CSS-in-JS 运行时，没有必须使用的图标包，也不强迫你迁移到某个框架。</p>
        </div>
      </header>

      <section className="architecture-card">
        <div className="architecture-card__header">
          <div>
            <span className="eyebrow">ARCHITECTURE · 独立实现，共享决定</span>
            <h2>不是跨端框架，是两套原生实现。</h2>
          </div>
          <Badge tone="accent" variant="outline">DTCG 2025.10 风格</Badge>
        </div>
        <div className="architecture-flow">
          <FlowNode step="01" title="tokens/*.tokens.json" tone="tide">
            <code>base · light · dark · components</code>
            <p>基础色板、语义、组件别名与动效；依赖图与对比度在编译时验证。</p>
          </FlowNode>
          <span className="flow-arrow" aria-hidden="true"><Glyph name="arrow-right" size={20} /></span>
          <FlowNode step="02" title="tokens/build.mjs">
            <code>resolve → validate → emit</code>
            <p>同一份源生成 CSS 变量、解析清单与 Kotlin tokens，`--check` 防止漂移。</p>
          </FlowNode>
          <span className="flow-arrow" aria-hidden="true"><Glyph name="arrow-right" size={20} /></span>
          <div className="flow-split">
            <FlowNode step="03A" title="@tidelume/web" tone="tide">
              <code>React 19 · TypeScript · CSS vars</code>
              <p>语义化 DOM、Portal、焦点陷阱与键盘路径，全部运行在浏览器与 PWA 中。</p>
            </FlowNode>
            <FlowNode step="03B" title="android/tidelume" tone="lume">
              <code>Kotlin · Compose · Material 3</code>
              <p>独立 Gradle 模块；背景高斯模糊用原生 RenderEffect，API 限制时有实色回退。</p>
            </FlowNode>
          </div>
        </div>
        <div className="architecture-card__foot">
          <Glyph name="shield" size={17} />
          <span><strong>共享边界：</strong>只有 <code>tokens/</code>、<code>contracts/</code> 与设计文档。Web 与 Android 不共享 JS/Compose 运行时，也不把任何一端绑到跨端框架生态。</span>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading section-heading--compact">
          <div>
            <div className="eyebrow">QUICK START</div>
            <h2>让第一个控件亮起来。</h2>
          </div>
          <p>复制最小示例。当前版本从仓库工作区消费；npm 公共发布仍是后续事项。</p>
        </div>
        <div className="code-tabs">
          <div className="code-tabs__buttons" role="tablist" aria-label="接入平台">
            <button type="button" role="tab" aria-selected={tab === "web"} onClick={() => setTab("web")}><Glyph name="code" size={16} /> Web · React</button>
            <button type="button" role="tab" aria-selected={tab === "android"} onClick={() => setTab("android")}><Glyph name="layers" size={16} /> Android · Compose</button>
          </div>
          {tab === "web" ? (
            <div className="code-tabs__panels">
              <div>
                <CodeBlock title="1 · 安装工作区依赖" language="bash" code={INSTALL_SNIPPET} />
                <CodeBlock title="2 · Provider + 一个悬浮控件" language="tsx" code={REACT_SNIPPET} />
              </div>
              <div>
                <CodeBlock title="3 · 运行时主题、强调色与降级" language="tsx" code={TOKEN_SNIPPET} />
                <div className="start-tip">
                  <Glyph name="info" size={17} />
                  <p><strong>已有 CSS 变量体系？</strong> 不必一次迁移。给局部子树加 <code>TideLumeProvider</code>，或在任意元素上覆盖 <code>--tl-color-accent-default</code> 等变量即可。</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="code-tabs__panels code-tabs__panels--single">
              <CodeBlock title="原生 Android 模块调用" language="kotlin" code={ANDROID_SNIPPET} />
              <div className="start-tip">
                <Glyph name="info" size={17} />
                <p><strong>独立工程：</strong><code>android/</code> 是独立 Gradle 多模块工程，<code>:tidelume</code> 是库，<code>:example</code> 是可安装的原生示例应用。参见 <code>docs/android.md</code>。</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading section-heading--compact">
          <div>
            <div className="eyebrow">FIRST ADOPTERS · 覆盖核对</div>
            <h2>三个应用，需要的都已经备好。</h2>
          </div>
          <p>下列覆盖按三个仓库的真实组件清单逐项核对；每个控件在 Web 与 Android 契约中有同名映射。</p>
        </div>
        <div className="coverage-grid">
          {COVERAGE.map((app) => (
            <Card key={app.app} className="coverage-card" padding="md" data-accent={app.color}>
              <div className="coverage-card__top">
                <div>
                  <span className="coverage-card__kicker">{app.kind}</span>
                  <h3>{app.app}</h3>
                </div>
                <Badge tone="success" dot>已覆盖</Badge>
              </div>
              <dl className="coverage-card__list">
                {app.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt><Glyph name="check" size={14} /> {label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading section-heading--compact">
          <div>
            <div className="eyebrow">MIGRATION PATH</div>
            <h2>按风险从低到高，分四步走。</h2>
          </div>
          <p>不要先动播放器引擎、画布事件或全站自动收起逻辑。先让 tokens 成为唯一来源，再逐个换控件。</p>
        </div>
        <ol className="migration-steps">
          <li><span>P0</span><div><strong>Tokens + Provider</strong><p>接入 CSS 变量与运行时主题；确认明暗、玻璃关、减少动态、无 backdrop-filter 四条回退。</p></div></li>
          <li><span>P1</span><div><strong>原子控件</strong><p>Button、IconButton、Badge、TextField、Switch、Slider、Select——先从低风险页面与设置行切入。</p></div></li>
          <li><span>P2</span><div><strong>浮层与悬浮条</strong><p>Dialog、Drawer、Popover、Menu、Tooltip、Toast；再组合 FloatingBar 与 PlaybackBar。</p></div></li>
          <li><span>P3</span><div><strong>全站壳层</strong><p>页眉、侧栏、路由切换、全局互斥与 WCO 拖拽区。保存原有键盘与可访问性行为回归。</p></div></li>
        </ol>
      </section>

      <section className="section-block section-block--last">
        <div className="resource-row">
          <Card variant="outline" title="设计规范" description="材料的边界、颜色、字阶、动效和禁止事项。" actions={<Button size="sm" variant="outline" onClick={() => { window.location.hash = "#/material"; }}>阅读设计规范</Button>} />
          <Card variant="outline" title="令牌与构建" description="DTCG 源的组织方式、编译器与 CSS / Kotlin 输出。" actions={<Button size="sm" variant="outline" onClick={() => { window.location.hash = "#/tokens"; }}>浏览 Tokens</Button>} />
          <Card variant="outline" title="仓库与发布" description="查看源码、变更记录、测试与里程碑发布资产。" actions={<a className="resource-link" href={repoUrl} target="_blank" rel="noreferrer">打开 GitHub <Glyph name="arrow-up-right" size={15} /></a>} />
        </div>
      </section>
    </div>
  );
}
