import { useState } from "react";
import {
  Badge,
  Button,
  FloatingBar,
  GlassSurface,
  IconButton,
  PlaybackBar,
  SegmentedControl,
  Slider,
  TideLumeProvider,
  Tooltip,
} from "@tidelume/web";
import { Glyph } from "../components/Glyph";

type Scene = "tide" | "dusk" | "paper";

const RECIPE = [
  {
    index: "01",
    title: "高斯模糊层",
    token: "blur.glass.md = 24px",
    body: "先让后面的内容失焦。Web 用 backdrop-filter，Android 用原生 RenderEffect；三档 16 / 24 / 36 px 只按表面积选择。",
    icon: "blur" as const,
  },
  {
    index: "02",
    title: "厚着色承托层",
    token: "color.glass.fill = 83%",
    body: "模糊后的颜色被一层厚着色底托住。普通玻璃 83%，强调控件 86–92%；默认与强填充都不低于 72%。没有「只有模糊」的玻璃。",
    icon: "droplet" as const,
  },
  {
    index: "03",
    title: "透镜表层",
    token: "glass.sheen · glass.border",
    body: "斜向冷青、角落暖琥珀、1 px 内高光与暗侧细边构成边光。hover 只轻轻移动高光位置；按压下压 1 px 并 scale 0.985。",
    icon: "sparkles" as const,
  },
];

const DEGRADATION = [
  { condition: "玻璃材质（默认）", behavior: "模糊 + 厚着色 + 透镜高光 + 投影", token: "material=\"glass\"" },
  { condition: "用户选择实色 / 低端设备", behavior: "使用每变体的不透明回退色，保留边光与阴影", token: "material=\"solid\"" },
  { condition: "不支持 backdrop-filter", behavior: "CSS @supports 自动回退到 glass.fallback", token: "@supports not (...)" },
  { condition: "减少透明度 / 高对比", behavior: "系统偏好生效：去掉模糊，恢复可见边框", token: "prefers-reduced-transparency" },
  { condition: "减少动态", behavior: "动效压到 0.01ms，不移动、不旋转、不弹跳", token: "motion=\"reduced\"" },
];

function LabStage({ scene }: { scene: Scene }) {
  const [progress, setProgress] = useState(46);
  const [tool, setTool] = useState("pen");
  return (
    <div className="material-stage" data-scene={scene}>
      <div className="material-stage__art" aria-hidden="true">
        <span className="material-stage__orb material-stage__orb--one" />
        <span className="material-stage__orb material-stage__orb--two" />
        <span className="material-stage__orb material-stage__orb--three" />
        <svg viewBox="0 0 900 560" preserveAspectRatio="none">
          <path d="M-20 360C140 260 230 400 410 330S680 260 920 355V560H-20Z" fill="rgba(2,25,40,.3)" />
          <path d="M-20 420C150 330 260 472 450 400S700 330 920 425V560H-20Z" fill="rgba(2,17,31,.5)" />
        </svg>
        <span className="material-stage__word">TIDELUME</span>
      </div>
      <div className="material-stage__copy">
        <span className="material-stage__overline">LIGHT THROUGH WATER</span>
        <h3>把光照进<br />水的形状。</h3>
        <p>试着关注标题与背景之间的浮层：你能看见色彩的流动，却不会看不清字。把右上角切到「实色」再对比一次——层级仍然成立。</p>
        <div className="material-stage__actions">
          <Button variant="accent" leadingIcon={<Glyph name="play" size={17} />}>开始播放</Button>
          <Button variant="glass" leadingIcon={<Glyph name="heart" size={17} />}>收藏</Button>
          <Badge tone="lume" variant="solid">潮光现场</Badge>
        </div>
      </div>
      <div className="material-stage__toolbar">
        <FloatingBar label="材质实验室工具条" tone="neutral">
          {[
            { id: "pen", label: "钢笔", icon: <Glyph name="pen" size={17} /> },
            { id: "eraser", label: "橡皮", icon: <Glyph name="eraser" size={17} /> },
            { id: "palette", label: "颜色", icon: <Glyph name="palette" size={17} /> },
          ].map((item) => (
            <Tooltip key={item.id} content={item.label}>
              <IconButton
                key={item.id}
                size="sm"
                variant={tool === item.id ? "accent" : "subtle"}
                pressed={tool === item.id}
                label={item.label}
                icon={item.icon}
                onClick={() => setTool(item.id)}
              />
            </Tooltip>
          ))}
        </FloatingBar>
      </div>
      <div className="material-stage__player">
        <PlaybackBar
          compact
          media={{
            title: "Deep Water Signal",
            subtitle: "TideLume Radio · Live",
            artwork: <div className="demo-artwork demo-artwork--player" aria-hidden="true"><span /><span /></div>,
          }}
          progress={
            <Slider
              label="播放进度"
              hideLabel
              size="sm"
              showValue
              value={progress}
              onChange={setProgress}
              formatValue={(value) => `${String(Math.floor(value / 100 * 3)).padStart(2, "0")}:${String(Math.floor((value * 4.2) % 60)).padStart(2, "0")}`}
            />
          }
          controls={<IconButton variant="accent" label="播放" icon={<Glyph name="play" size={18} />} />}
          utilities={<IconButton variant="subtle" size="sm" label="播放队列" icon={<Glyph name="list" size={17} />} />}
        />
      </div>
    </div>
  );
}

function ComparePanel({ material }: { material: "glass" | "solid" }) {
  return (
    <TideLumeProvider defaultTheme="light" material={material} className="material-compare__scope">
      <div className="material-compare__panel" data-scene="tide">
        <div className="material-compare__art" aria-hidden="true">
          <span /><span /><span />
          <strong>潮光</strong>
        </div>
        <div className="material-compare__floats">
          <FloatingBar label="对比工具条">
            <IconButton size="sm" variant="subtle" label="钢笔" icon={<Glyph name="pen" size={17} />} />
            <IconButton size="sm" variant="subtle" label="橡皮" icon={<Glyph name="eraser" size={17} />} />
            <IconButton size="sm" variant="accent" label="颜色" icon={<Glyph name="palette" size={17} />} />
          </FloatingBar>
          <div className="material-compare__buttons">
            <Button size="sm" variant="accent">开始</Button>
            <Button size="sm" variant="glass">预览</Button>
          </div>
        </div>
      </div>
    </TideLumeProvider>
  );
}

export function MaterialPage() {
  const [scene, setScene] = useState<Scene>("tide");
  return (
    <div className="page-container inner-page">
      <header className="page-hero page-hero--material">
        <div>
          <div className="eyebrow">MATERIAL LAB · 光潮玻璃</div>
          <h1>光的配方，<br /><span className="ink-gradient">不靠通透。</span></h1>
          <p>液态玻璃不是一层高模糊的透明膜。它由高斯模糊、厚着色承托和透镜高光三层叠成；在 Web 与原生 Compose 里都守住同一条底线：先可读，再流动。</p>
        </div>
        <GlassSurface tone="accent" elevation="md" radius="2xl" className="material-page__spec-card">
          <div className="material-page__spec-title"><Glyph name="droplet" size={18} /> LightTide Glass 1.0</div>
          <dl>
            <div><dt>背板模糊</dt><dd>24 px</dd></div>
            <div><dt>着色下限</dt><dd>72%</dd></div>
            <div><dt>主填充</dt><dd>83%</dd></div>
            <div><dt>透镜边光</dt><dd>1 px</dd></div>
          </dl>
        </GlassSurface>
      </header>

      <section className="material-lab" aria-label="交互式材质实验室">
        <div className="material-lab__stage-wrap">
          <div className="material-lab__bar">
            <div>
              <span className="eyebrow">TRY IT — 改变背景，观察透镜</span>
              <h2>材质实验室</h2>
            </div>
            <SegmentedControl
              ariaLabel="材质实验室背景"
              size="sm"
              value={scene}
              onChange={setScene}
              options={[
                { value: "tide", label: "夜潮", icon: <Glyph name="wave" size={15} /> },
                { value: "dusk", label: "暮光", icon: <Glyph name="sunset" size={15} /> },
                { value: "paper", label: "纸雾", icon: <Glyph name="book" size={15} /> },
              ]}
            />
          </div>
          <LabStage scene={scene} />
          <p className="material-lab__caption"><Glyph name="info" size={15} /> 切换右上角「实色 / 玻璃」按钮，观察同一组件在无模糊环境中的回退。</p>
        </div>

        <aside className="material-lab__notes" aria-label="玻璃配方">
          <span className="eyebrow">THE RECIPE</span>
          {RECIPE.map((item) => (
            <article key={item.index} className="recipe-step">
              <span className="recipe-step__number">{item.index}</span>
              <span className="recipe-step__icon"><Glyph name={item.icon} size={19} /></span>
              <h3>{item.title}</h3>
              <code>{item.token}</code>
              <p>{item.body}</p>
            </article>
          ))}
          <div className="recipe-note">
            <Glyph name="shield" size={17} />
            <p><strong>永不通透原则：</strong>任何玻璃层的主题色底不超过 28% 可见背景；模糊不可用时有实色回退。</p>
          </div>
        </aside>
      </section>

      <section className="section-block">
        <div className="section-heading section-heading--compact">
          <div>
            <div className="eyebrow">GLASS ≠ SOLID</div>
            <h2>同一控件，两种材料的性格。</h2>
          </div>
          <p>左侧是玻璃，右侧是实色。结构、层级、文字对比不因降级而改变——变化的只有光的表达。</p>
        </div>
        <div className="material-compare-grid">
          <div className="material-compare-card">
            <div className="material-compare-card__head"><Badge tone="accent" dot>glass</Badge><span>背景模糊 + 厚着色 + 透镜边光</span></div>
            <ComparePanel material="glass" />
          </div>
          <div className="material-compare-card">
            <div className="material-compare-card__head"><Badge tone="neutral" dot>solid</Badge><span>不透明回退 + 保留阴影与边框</span></div>
            <ComparePanel material="solid" />
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading section-heading--compact">
          <div>
            <div className="eyebrow">DEGRADATION CONTRACT</div>
            <h2>每一种「做不到」，<br />都有准备好的答案。</h2>
          </div>
          <p>这些不是可选增强，而是组件的默认路径：无模糊支持、减少透明度、减少动态或强制高对比都在 CSS 与 Compose 中实现。</p>
        </div>
        <div className="degradation-table" role="table" aria-label="光潮玻璃降级矩阵">
          <div className="degradation-table__row degradation-table__row--head" role="row">
            <span role="columnheader">触发场景</span><span role="columnheader">系统表现</span><span role="columnheader">对应 token / 开关</span>
          </div>
          {DEGRADATION.map((row) => (
            <div className="degradation-table__row" role="row" key={row.condition}>
              <span role="cell">{row.condition}</span>
              <span role="cell">{row.behavior}</span>
              <code role="cell">{row.token}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block section-block--last">
        <div className="material-rules-grid">
          <div className="material-rule material-rule--do">
            <span className="material-rule__tag"><Glyph name="check" size={15} /> 该用</span>
            <h3>漂浮在内容之上的交互</h3>
            <p>按钮、图标按钮、分段控件、工具条、播放栏、菜单、气泡、提示、轻量面板。它们有明确的景深关系。</p>
          </div>
          <div className="material-rule material-rule--dont">
            <span className="material-rule__tag"><Glyph name="x" size={15} /> 别用</span>
            <h3>阅读面、长列表与嵌套玻璃</h3>
            <p>正文、表单、卡片默认留在实体层。不要玻璃套玻璃，也不要为了「看起来高级」给每个列表行加 backdrop-filter。</p>
          </div>
        </div>
      </section>
    </div>
  );
}
