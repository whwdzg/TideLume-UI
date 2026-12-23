import { useMemo, useState } from "react";
import manifest from "@tidelume/tokens/manifest.json";
import {
  Badge,
  IconButton,
  SearchField,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  useTideLume,
  useToast,
} from "@tidelume/web";
import { Glyph } from "../components/Glyph";

interface TokenRow {
  path: string;
  type: string;
  cssVar: string;
  description: string | null;
  light: unknown;
  dark: unknown;
  themed: boolean;
  source: string;
}

interface ManifestShape {
  name: string;
  version: string;
  tokenCount: number;
  tokens: TokenRow[];
}

const TOKENS = (manifest as unknown as ManifestShape).tokens;
const SEMANTIC_PREFIXES = [
  "color.bg.",
  "color.surface.",
  "color.text.",
  "color.border.",
  "color.accent.",
  "color.action.",
  "color.status.",
  "color.glass.",
  "color.overlay.",
  "color.avatar.",
  "color.selection.",
];
const isSemanticColor = (token: TokenRow) => token.type === "color" && SEMANTIC_PREFIXES.some((prefix) => token.path.startsWith(prefix));
const FONT_ORDER = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"];

export function TokensPage() {
  const { resolvedTheme } = useTideLume();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [browserSearch, setBrowserSearch] = useState("");
  const semantic = useMemo(() => TOKENS.filter(isSemanticColor), []);
  const colors = semantic.filter((token) => {
    const query = search.trim().toLowerCase();
    return !query || token.path.toLowerCase().includes(query) || token.cssVar.toLowerCase().includes(query);
  });
  const browserRows = TOKENS.filter((token) => {
    const query = browserSearch.trim().toLowerCase();
    return !query || token.path.toLowerCase().includes(query) || token.cssVar.toLowerCase().includes(query) || token.type.includes(query);
  }).slice(0, 80);
  const mode = resolvedTheme;
  const modeValue = (token: TokenRow) => (mode === "dark" ? token.dark : token.light);

  const copyVar = async (token: TokenRow) => {
    const value = `var(${token.cssVar})`;
    try {
      await navigator.clipboard.writeText(value);
      toast({ title: "已复制 CSS 变量", description: value, tone: "success", duration: 2400 });
    } catch {
      toast({ title: "复制不可用", description: "请在安全上下文中使用剪贴板，或手动选中变量名。", tone: "warning" });
    }
  };

  const fontSizes = TOKENS.filter((token) => token.path.startsWith("font.size.")).sort((a, b) => FONT_ORDER.findIndex((key) => a.path === `font.size.${key}`) - FONT_ORDER.findIndex((key) => b.path === `font.size.${key}`));
  const radii = TOKENS.filter((token) => token.path.startsWith("radius."));
  const spaces = TOKENS.filter((token) => token.path.startsWith("space."));
  const durations = TOKENS.filter((token) => token.path.startsWith("motion.duration."));
  const easings = TOKENS.filter((token) => token.path.startsWith("motion.easing."));
  const categoryCount = (prefix: string) => TOKENS.filter((token) => token.path.startsWith(prefix)).length;

  return (
    <div className="page-container page-container--wide inner-page">
      <header className="page-hero page-hero--tokens">
        <div>
          <div className="eyebrow">TOKEN FOUNDATION · 潮光令牌</div>
          <h1>一个源头，<br /><span className="ink-gradient">两种语言的实现。</span></h1>
          <p>DTCG 风格的 JSON 是唯一设计源。编译器检查循环引用与重复路径、验证关键对比度，再生成 Web CSS 变量、解析清单与 Android Compose token。两个平台不共享运行时，只共享这些决定。</p>
        </div>
        <div className="token-summary-grid">
          <div><strong>333</strong><span>已解析 tokens</span></div>
          <div><strong>2</strong><span>主题模式</span></div>
          <div><strong>4</strong><span>DTCG 源文件</span></div>
          <div><strong>0</strong><span>未解析别名</span></div>
        </div>
      </header>

      <div className="token-source-note">
        <span className="token-source-note__icon"><Glyph name="layers" size={18} /></span>
        <div>
          <strong>当前解析模式：{mode === "dark" ? "深色（Dark）" : "浅色（Light）"}</strong>
          <p>在右上角切换主题，下面的色板、色值和浏览器会实时读取对应模式。CSS 变量可在任意 DOM 子树覆盖——适合播放器的逐曲强调色与站点自定义主色。</p>
        </div>
        <code>--tl-*</code>
      </div>

      <Tabs defaultValue="colors" variant="pill" className="token-tabs">
        <TabList aria-label="Token 类别">
          <Tab value="colors" icon={<Glyph name="palette" size={16} />}>语义颜色 <Badge tone="neutral" size="sm">57</Badge></Tab>
          <Tab value="type" icon={<Glyph name="book" size={16} />}>字体 · 形状 · 间距</Tab>
          <Tab value="motion" icon={<Glyph name="wave" size={16} />}>动效</Tab>
          <Tab value="data" icon={<Glyph name="sliders" size={16} />}>Token 浏览器</Tab>
        </TabList>

        <TabPanel value="colors">
          <div className="token-panel-head">
            <div>
              <h2>语义色板</h2>
              <p>基础色板（tide / lume / neutral / red / green）通过别名进入语义层。组件只引用语义与组件 token。</p>
            </div>
            <SearchField aria-label="筛选语义颜色" placeholder="筛选，例如 text / glass / accent" value={search} onValueChange={setSearch} />
          </div>
          <div className="swatch-grid">
            {colors.map((token) => {
              const value = String(modeValue(token));
              return (
                <button key={token.path} type="button" className="token-swatch" onClick={() => void copyVar(token)} title={`${token.cssVar} · 点击复制引用`}>
                  <span className="token-swatch__chip"><span style={{ backgroundColor: value }} /></span>
                  <span className="token-swatch__copy">
                    <strong>{token.path}</strong>
                    <code>{value}</code>
                  </span>
                  {token.path.includes("focus") || token.path.includes("glow") ? <span className="token-swatch__ring" aria-hidden="true" /> : null}
                </button>
              );
            })}
          </div>
          {colors.length === 0 ? <p className="token-empty">没有匹配的颜色 token。试试 “glass” 或 “text”。</p> : null}
        </TabPanel>

        <TabPanel value="type">
          <div className="token-type-grid">
            <section className="token-card token-card--type">
              <span className="eyebrow">TYPE SCALE</span>
              <h2>字阶</h2>
              <div className="type-specimens">
                {fontSizes.map((token) => (
                  <div className="type-specimen" key={token.path}>
                    <code>{token.path.split(".").at(-1)}</code>
                    <span style={{ fontSize: `min(${String(token.light)}, 52px)` }}>潮光 TideLume</span>
                    <small>{String(token.light)}</small>
                  </div>
                ))}
              </div>
              <p className="token-card__note">字体栈：<code>--tl-font-family-display</code> / <code>--tl-font-family-sans</code> / <code>--tl-font-family-mono</code>，中文回退至 Microsoft YaHei UI、PingFang SC 与 Noto Sans SC。</p>
            </section>

            <section className="token-card">
              <span className="eyebrow">RADIUS</span>
              <h2>圆角阶梯</h2>
              <div className="radius-row">
                {radii.map((token) => (
                  <div className="radius-sample" key={token.path}>
                    <span style={{ borderRadius: String(token.light) }} />
                    <code>{token.path.split(".").at(-1)}</code>
                    <small>{String(token.light)}</small>
                  </div>
                ))}
              </div>
              <span className="eyebrow">SPACING · 4 PX 基准</span>
              <div className="space-row">
                {spaces.slice(0, 10).map((token) => (
                  <div className="space-sample" key={token.path}>
                    <span style={{ width: String(token.light) }} />
                    <code>{token.path.split(".").at(-1)}</code>
                  </div>
                ))}
              </div>
            </section>

            <section className="token-card token-card--glass-spec">
              <span className="eyebrow">MATERIAL CONSTANTS</span>
              <h2>玻璃常量</h2>
              <dl className="constant-list">
                <div><dt>glass blur sm / md / lg</dt><dd>16 / 24 / 36 px</dd></div>
                <div><dt>glass saturation</dt><dd>1.35</dd></div>
                <div><dt>glass brightness</dt><dd>1.03</dd></div>
                <div><dt>glass fill alpha</dt><dd>83% / 84%</dd></div>
                <div><dt>glass strong alpha</dt><dd>92% / 92%</dd></div>
                <div><dt>glass fallback</dt><dd>100% opaque</dd></div>
                <div><dt>focus width / offset</dt><dd>2 / 2 px</dd></div>
              </dl>
            </section>
          </div>
        </TabPanel>

        <TabPanel value="motion">
          <div className="token-motion-layout">
            <section className="token-card">
              <span className="eyebrow">DURATION</span>
              <h2>暖场有时，收束也有时。</h2>
              <div className="duration-list">
                {durations.map((token) => (
                  <div className="duration-row" key={token.path}>
                    <div><strong>{token.path.split(".").at(-1)}</strong><code>{String(token.light)}</code></div>
                    <div className="duration-track">
                      <span style={{ animationDuration: String(token.light) }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section className="token-card">
              <span className="eyebrow">EASING</span>
              <h2>曲线</h2>
              <div className="easing-list">
                {easings.map((token) => (
                  <div className="easing-row" key={token.path}>
                    <span>{token.path.split(".").at(-1)}</span>
                    <code>{token.cssVar}</code>
                    <code>{JSON.stringify(token.light)}</code>
                  </div>
                ))}
              </div>
              <div className="motion-note">
                <Glyph name="info" size={17} />
                <p>全局 <code>prefers-reduced-motion</code> 与 Provider 的 <code>motion="reduced"</code> 会把时长压到 0.01ms。环境循环 <code>ambient=6000ms</code> 只用于背景光，不是关键信息。</p>
              </div>
            </section>
          </div>
        </TabPanel>

        <TabPanel value="data">
          <div className="token-browser">
            <div className="token-panel-head">
              <div>
                <h2>解析后的 Token 清单</h2>
                <p>展示前 80 条匹配项。点击变量名按钮可复制 <code>var(--tl-…)</code>；完整数据见 <code>@tidelume/tokens/manifest.json</code>。</p>
              </div>
              <SearchField aria-label="搜索全部 tokens" placeholder="路径、CSS 变量或类型，例如 blur/color" value={browserSearch} onValueChange={setBrowserSearch} />
            </div>
            <div className="token-table-wrap">
              <table className="token-table">
                <thead>
                  <tr><th>Token 路径</th><th>CSS 变量</th><th>类型</th><th>当前值</th><th aria-label="操作" /></tr>
                </thead>
                <tbody>
                  {browserRows.map((token) => (
                    <tr key={token.path}>
                      <td><code>{token.path}</code></td>
                      <td><code>{token.cssVar}</code></td>
                      <td><Badge size="sm" tone={token.themed ? "accent" : "neutral"}>{token.type}</Badge></td>
                      <td className="token-table__value">
                        {token.type === "color" ? <span className="token-table__swatch" style={{ background: String(modeValue(token)) }} /> : null}
                        <code>{String(modeValue(token))}</code>
                      </td>
                      <td><IconButton size="xs" variant="subtle" label={`复制 ${token.cssVar}`} icon={<Glyph name="copy" size={14} />} onClick={() => void copyVar(token)} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
}
