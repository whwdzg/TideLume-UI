import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  FloatingBar,
  GlassSurface,
  IconButton,
  PlaybackBar,
  Slider,
  Tooltip,
  useToast,
} from "@tidelume/web";
import { Glyph } from "../components/Glyph";

const TOOL_ICONS = [
  { id: "pen", label: "钢笔", icon: <Glyph name="pen" size={18} /> },
  { id: "eraser", label: "橡皮", icon: <Glyph name="eraser" size={18} /> },
  { id: "palette", label: "颜色", icon: <Glyph name="palette" size={18} /> },
] as const;

function formatTime(progress: number) {
  const total = Math.round(progress * 2.14);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function HeroStage() {
  const { toast } = useToast();
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(38);
  const [tool, setTool] = useState("pen");
  const [liked, setLiked] = useState(false);
  return (
    <div className="hero-stage">
      <div className="hero-stage__atmosphere" aria-hidden="true">
        <span className="hero-stage__sun" />
        <span className="hero-stage__horizon" />
        <svg className="hero-stage__waves" viewBox="0 0 800 460" preserveAspectRatio="none">
          <path d="M-20 270C120 200 200 330 360 270S580 190 820 260V460H-20Z" fill="rgba(7,32,48,.32)" />
          <path d="M-20 318C160 250 260 360 430 300S670 250 820 310V460H-20Z" fill="rgba(5,22,36,.52)" />
          <path d="M-20 300C150 250 260 348 430 292S660 236 820 294" fill="none" stroke="rgba(166,234,240,.34)" strokeWidth="1.5" />
          <path d="M-20 265C140 213 230 320 390 264S620 200 820 257" fill="none" stroke="rgba(255,224,138,.32)" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="hero-stage__content">
        <div className="hero-stage__topline">
          <Badge tone="lume" variant="soft" dot>正在播放</Badge>
          <span className="hero-stage__clock">38°N · 潮汐 02:14</span>
        </div>
        <div className="hero-stage__track">
          <div className="hero-cover" aria-hidden="true">
            <span className="hero-cover__moon" />
            <span className="hero-cover__line hero-cover__line--one" />
            <span className="hero-cover__line hero-cover__line--two" />
          </div>
          <div className="hero-stage__track-copy">
            <span className="hero-stage__kicker">Nocturne Harbour · 2026</span>
            <h3>潮汐与霓虹</h3>
            <p>浪潮退去之后，光还在水面上呼吸。</p>
          </div>
          <div className="hero-spectrum" aria-hidden="true">
            {[18, 32, 24, 46, 30, 52, 22, 38, 16, 28].map((height, index) => (
              <span key={index} style={{ height: `${height}px`, animationDelay: `${index * -0.22}s` }} />
            ))}
          </div>
        </div>
        <div className="hero-stage__note">
          <span className="hero-stage__note-mark"><Glyph name="blur" size={16} /></span>
          <p><strong>后面是海浪与唱片信息。</strong> 玻璃只留下它的颜色和缓慢流动的形状——文字依然清晰。</p>
        </div>
      </div>

      <div className="hero-stage__toolbar">
        <FloatingBar label="画布演示工具">
          {TOOL_ICONS.map((item) => (
            <Tooltip key={item.id} content={`${item.label}工具`} placement="top" delay={300}>
              <IconButton
                variant={tool === item.id ? "accent" : "subtle"}
                pressed={tool === item.id}
                size="sm"
                label={item.label}
                icon={item.icon}
                onClick={() => setTool(item.id)}
              />
            </Tooltip>
          ))}
        </FloatingBar>
      </div>

      <div className="hero-stage__specimen tl-glass">
        <span className="hero-stage__specimen-dot" />
        <span><strong>24 px</strong> Gaussian blur</span>
        <span className="hero-stage__specimen-sep" />
        <span>84% tint</span>
      </div>

      <div className="hero-stage__player">
        <PlaybackBar
          compact
          progress={
            <Slider
              label="播放进度"
              hideLabel
              size="sm"
              showValue
              value={progress}
              onChange={setProgress}
              formatValue={formatTime}
            />
          }
          media={{
            title: "潮汐与霓虹",
            subtitle: "Nocturne Harbour · 无损音质",
            artwork: <div className="hero-art-thumb" aria-hidden="true"><Glyph name="wave" size={22} /></div>,
          }}
          controls={
            <>
              <IconButton variant="subtle" size="sm" label="上一首" icon={<Glyph name="skip-back" size={17} />} />
              <Tooltip content={playing ? "暂停" : "播放"} placement="top" delay={250}>
                <IconButton
                  variant="accent"
                  size="md"
                  label={playing ? "暂停" : "播放"}
                  icon={<Glyph name={playing ? "pause" : "play"} size={18} />}
                  onClick={() => setPlaying((value) => !value)}
                />
              </Tooltip>
              <IconButton variant="subtle" size="sm" label="下一首" icon={<Glyph name="skip-forward" size={17} />} />
            </>
          }
          utilities={
            <>
              <IconButton
                variant="subtle"
                size="sm"
                label={liked ? "取消收藏" : "收藏"}
                icon={<Glyph name="heart" size={17} />}
                pressed={liked}
                onClick={() => {
                  setLiked((value) => !value);
                  toast({
                    title: liked ? "已取消收藏" : "已加入收藏",
                    description: liked ? "《潮汐与霓虹》已从收藏中移除。" : "《潮汐与霓虹》已加入你的潮光收藏。",
                    tone: "success",
                  });
                }}
              />
              <IconButton variant="subtle" size="sm" label="播放队列" icon={<Glyph name="list" size={17} />} />
              <IconButton variant="subtle" size="sm" label="音量" icon={<Glyph name="volume" size={17} />} />
            </>
          }
        />
      </div>
    </div>
  );
}

const PRINCIPLES = [
  {
    index: "01",
    kicker: "FLUENT FOUNDATIONS",
    title: "先有秩序，再有光。",
    body: "层叠表面、克制的圆角、清晰的文字阶梯、2 px 焦点环。Fluent 的秩序负责让界面稳定，玻璃只负责在需要景深的地方出现。",
    icon: <Glyph name="layers" size={22} />,
    tone: "accent",
  },
  {
    index: "02",
    kicker: "GAUSSIAN FIRST",
    title: "模糊是基底，不是透明。",
    body: "24 px 高斯背景模糊，再盖上一层 83–92% 的着色承托。色光会流动，背后的文字不会被读清；无模糊支持时立刻回退成实色。",
    icon: <Glyph name="blur" size={22} />,
    tone: "neutral",
  },
  {
    index: "03",
    kicker: "LIGHT WITH INTENT",
    title: "冷青是潮，暖琥珀是光。",
    body: "tide 负责当前、主操作与方向，lume 只在少数温度最高的时刻出现。两种光都来自同一套 DTCG tokens，在 React 与 Compose 中同名。",
    icon: <Glyph name="sunset" size={22} />,
    tone: "lume",
  },
] as const;

const ADOPTERS = [
  {
    name: "Asteria Player",
    domain: "Fluent 音乐 / 视频播放器",
    state: "首批适配",
    glyph: "play" as const,
    colors: ["#6CD9E2", "#FFCB4D"],
    needs: ["PlaybackBar", "Tooltip", "Popover", "Select", "Toast"],
  },
  {
    name: "Paligraph Canvas",
    domain: "画笔与 Markdown 无限画布",
    state: "首批适配",
    glyph: "pen" as const,
    colors: ["#A6EAF0", "#F58A18"],
    needs: ["FloatingBar", "SegmentedControl", "Popover", "Dialog", "SwatchPicker"],
  },
  {
    name: "whwdzg.github.io",
    domain: "沧海水鱼内容站",
    state: "首批适配",
    glyph: "wave" as const,
    colors: ["#0D6776", "#FFE08A"],
    needs: ["Button", "SearchField", "Tabs", "Card", "Drawer", "Toast"],
  },
] as const;

export function OverviewPage() {
  return (
    <>
      <section className="hero page-container">
        <div className="hero__copy">
          <div className="eyebrow eyebrow--tide"><span className="eyebrow__pulse" />TIDELUME UI · 潮光设计语言</div>
          <h1 className="hero__title">
            把潮汐的<span className="hero__warm">光</span>，<br />
            留在界面的<span className="hero__shimmer">指尖</span>。
          </h1>
          <p className="hero__lead">
            以 <strong>Fluent Design</strong> 的层叠与秩序为骨骼，让<strong>液态玻璃</strong>只出现在真正漂浮于内容之上的控件上。
            高斯模糊做底，厚着色承托，冷青与暖琥珀沿透镜边缘流过。
          </p>
          <div className="hero__actions">
            <Button variant="accent" size="lg" onClick={() => { window.location.hash = "#/components"; }} trailingIcon={<Glyph name="arrow-right" size={18} />}>
              探索组件
            </Button>
            <Button variant="glass" size="lg" onClick={() => { window.location.hash = "#/material"; }} leadingIcon={<Glyph name="droplet" size={18} />}>
              打开材质实验室
            </Button>
          </div>
          <div className="hero__specs" aria-label="TideLume 核心数字">
            <div><strong>333</strong><span>DTCG Tokens</span></div>
            <div><strong>30<span className="hero__plus">+</span></strong><span>React 组件与基础件</span></div>
            <div><strong>2</strong><span>独立运行端</span></div>
            <div><strong>AA</strong><span>关键文字对比度</span></div>
          </div>
        </div>
        <div className="hero__visual">
          <HeroStage />
        </div>
      </section>

      <section className="page-container section-block">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE DESIGN STANCE</div>
            <h2>不是玻璃皮肤，<br />是一套关于<span className="ink-gradient">景深</span>的约定。</h2>
          </div>
          <p>TideLume 把「哪里该通透、哪里该安静」写进 tokens、组件和降级路径里。每个控件只承担一种材料职责。</p>
        </div>
        <div className="principles-grid">
          {PRINCIPLES.map((principle) => (
            <article className="principle-card" key={principle.index} data-tone={principle.tone}>
              <div className="principle-card__top">
                <span className="principle-card__icon">{principle.icon}</span>
                <span className="principle-card__index">{principle.index}</span>
              </div>
              <span className="principle-card__kicker">{principle.kicker}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
              <span className="principle-card__sweep" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="page-container section-block material-teaser">
        <GlassSurface tone="neutral" elevation="lg" radius="3xl" className="material-teaser__panel">
          <div className="material-teaser__copy">
            <div className="eyebrow">LIGHT TIDE GLASS</div>
            <h2>一层模糊，<br />三层光。</h2>
            <p>背景被 24 px 高斯核柔化；半厚着色层把模糊结果托住；斜向冷光、角落暖光与 1 px 内高光把控件「磨」成透镜。控件之下仍有流动的颜色，但永远不会牺牲文字。</p>
            <div className="material-teaser__chips">
              <span className="formula-chip">blur <b>24px</b></span>
              <span className="formula-chip">saturate <b>1.35</b></span>
              <span className="formula-chip">tint <b>83%</b></span>
              <span className="formula-chip">rim <b>1px</b></span>
            </div>
            <Button variant="lume" onClick={() => { window.location.hash = "#/material"; }} leadingIcon={<Glyph name="blur" size={17} />}>查看完整配方</Button>
          </div>
          <div className="material-teaser__layers" aria-label="光潮玻璃的三层结构示意">
            <div className="layer-diagram layer-diagram--back"><span>01 · 内容 / Color field</span><i /><i /><i /></div>
            <div className="layer-diagram layer-diagram--blur"><span>02 · 24px Gaussian blur</span></div>
            <div className="layer-diagram layer-diagram--tint"><span>03 · 84% tinted backing</span></div>
            <div className="layer-diagram layer-diagram--lens"><span>04 · lens rim + sheen</span></div>
          </div>
        </GlassSurface>
      </section>

      <section className="page-container section-block">
        <div className="section-heading">
          <div>
            <div className="eyebrow">FIRST ADOPTERS</div>
            <h2>从三套真实应用里长出来。</h2>
          </div>
          <p>第一批需求来自三个运行中的 React 应用：它们都已使用手写 Fluent CSS 变量。TideLume 保留这种轻量方式，只把分散的决策收进同一套 tokens 与组件。</p>
        </div>
        <div className="adopters-grid">
          {ADOPTERS.map((app) => (
            <Card key={app.name} className="adopter-card" padding="md">
              <div className="adopter-card__art" style={{ background: `linear-gradient(140deg, ${app.colors[0]}, ${app.colors[1]})` }}>
                <span className="adopter-card__glyph"><Glyph name={app.glyph} size={30} /></span>
                <span className="adopter-card__mesh" aria-hidden="true" />
              </div>
              <div className="adopter-card__body">
                <div className="adopter-card__title-row">
                  <h3>{app.name}</h3>
                  <Badge tone="neutral" size="sm">{app.state}</Badge>
                </div>
                <p>{app.domain}</p>
                <div className="adopter-card__needs">
                  {app.needs.map((need) => <span key={need}>{need}</span>)}
                  <span className="adopter-card__more">+ 更多</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="page-container section-block section-block--last">
        <div className="closing-cta">
          <div>
            <span className="eyebrow eyebrow--dark">START SMALL, SHIP CLEAR</span>
            <h2>先接一个控件，<br />再让整片海面亮起来。</h2>
          </div>
          <div className="closing-cta__actions">
            <Button variant="lume" size="lg" onClick={() => { window.location.hash = "#/start"; }} trailingIcon={<Glyph name="arrow-right" size={18} />}>阅读接入指南</Button>
            <Button variant="outline" size="lg" className="closing-cta__ghost" onClick={() => { window.location.hash = "#/tokens"; }}>浏览 Tokens</Button>
          </div>
          <span className="closing-cta__glow" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
