import { useEffect, useMemo, useState } from "react";
import {
  IconButton,
  NavigationBar,
  SegmentedControl,
  TideLumeProvider,
  useTideLume,
  type TideMaterialMode,
  type TideThemeMode,
} from "@tidelume/web";
import { Brand, BrandMark } from "./components/Brand";
import { Glyph, type GlyphName } from "./components/Glyph";
import { repoUrl, showcaseVersion } from "./meta";
import { OverviewPage } from "./pages/OverviewPage";
import { ComponentsPage } from "./pages/ComponentsPage";
import { MaterialPage } from "./pages/MaterialPage";
import { TokensPage } from "./pages/TokensPage";
import { GetStartedPage } from "./pages/GetStartedPage";

export type PageId = "overview" | "components" | "material" | "tokens" | "start";

const ROUTES: Array<{ id: PageId; label: string; short: string; icon: GlyphName; title: string }> = [
  { id: "overview", label: "概览", short: "概览", icon: "sparkles", title: "TideLume UI · 潮光" },
  { id: "components", label: "组件", short: "组件", icon: "grid", title: "组件 · TideLume UI" },
  { id: "material", label: "材质", short: "材质", icon: "droplet", title: "光潮玻璃材质 · TideLume UI" },
  { id: "tokens", label: "Tokens", short: "令牌", icon: "sliders", title: "Tokens · TideLume UI" },
  { id: "start", label: "接入", short: "接入", icon: "code", title: "接入指南 · TideLume UI" },
];

function readRoute(): PageId {
  const candidate = window.location.hash.replace(/^#\/?/, "").split("/")[0];
  return ROUTES.some((route) => route.id === candidate) ? (candidate as PageId) : "overview";
}

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const value = window.localStorage.getItem(key) as T | null;
    return value && allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [theme, setTheme] = useState<TideThemeMode>(() => readStored("tidelume-showcase-theme", ["light", "dark", "system"], "system"));
  const [material, setMaterial] = useState<TideMaterialMode>(() => readStored("tidelume-showcase-material", ["glass", "solid"], "glass"));

  useEffect(() => {
    try {
      window.localStorage.setItem("tidelume-showcase-theme", theme);
      window.localStorage.setItem("tidelume-showcase-material", material);
    } catch {
      // Private windows may reject storage; the controls still work for this session.
    }
  }, [theme, material]);

  return (
    <TideLumeProvider
      theme={theme}
      onThemeChange={setTheme}
      material={material}
      onMaterialChange={setMaterial}
      className="site-root"
      toastPosition="bottom-right"
    >
      <ShowcaseChrome />
    </TideLumeProvider>
  );
}

function ShowcaseChrome() {
  const { theme, setTheme, material, setMaterial, resolvedTheme } = useTideLume();
  const [page, setPage] = useState<PageId>(() => readRoute());

  useEffect(() => {
    const onHashChange = () => {
      const next = readRoute();
      setPage(next);
      window.scrollTo({ top: 0, behavior: "auto" });
      const label = ROUTES.find((route) => route.id === next)?.title ?? "TideLume UI";
      document.title = label;
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTES.find((route) => route.id === page)?.title ?? "TideLume UI";
  }, [page]);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", resolvedTheme === "dark" ? "#07131C" : "#F1F7FA");
    document.documentElement.style.colorScheme = resolvedTheme;
    document.body.style.backgroundColor = "var(--tl-color-bg-canvas)";
  }, [resolvedTheme]);

  const themeOptions = useMemo(
    () =>
      [
        { value: "light" as const, label: "浅色", icon: <Glyph name="sun" size={15} /> },
        { value: "dark" as const, label: "深色", icon: <Glyph name="moon" size={15} /> },
        { value: "system" as const, label: "跟随系统", icon: <Glyph name="monitor" size={15} /> },
      ],
    [],
  );
  const navigate = (next: PageId) => {
    if (next !== page) window.location.hash = `#/${next}`;
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">跳到主要内容</a>
      <div className="site-backdrop" aria-hidden="true">
        <span className="site-orb site-orb--tide" />
        <span className="site-orb site-orb--lume" />
        <span className="site-grid" />
        <span className="site-grain" />
      </div>

      <header className="site-header">
        <div className="site-header__inner">
          <Brand />
          <nav className="site-nav tl-glass" aria-label="主导航">
            {ROUTES.map((route) => (
              <a key={route.id} href={`#/${route.id}`} aria-current={page === route.id ? "page" : undefined}>
                {route.label}
              </a>
            ))}
          </nav>
          <div className="site-tools">
            <SegmentedControl
              ariaLabel="外观主题"
              size="sm"
              options={themeOptions}
              value={theme}
              onChange={(value) => setTheme(value)}
              className="site-theme-switch"
            />
            <IconButton
              size="sm"
              label={material === "glass" ? "切换为实色降级材质" : "恢复光潮玻璃材质"}
              icon={<Glyph name={material === "glass" ? "droplet" : "layers"} size={17} />}
              pressed={material === "solid"}
              onClick={() => setMaterial(material === "glass" ? "solid" : "glass")}
            />
            <a className="site-tool-link tl-glass" href={repoUrl} target="_blank" rel="noreferrer" aria-label="在 GitHub 查看 TideLume UI">
              <Glyph name="github" size={17} />
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="site-main" tabIndex={-1}>
        <div className="page-enter" key={page}>
          {page === "overview" ? <OverviewPage /> : null}
          {page === "components" ? <ComponentsPage /> : null}
          {page === "material" ? <MaterialPage /> : null}
          {page === "tokens" ? <TokensPage /> : null}
          {page === "start" ? <GetStartedPage /> : null}
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <div className="site-footer__lockup"><BrandMark size={30} /><span>TideLume UI · 潮光</span></div>
            <p>Fluent 做骨骼，潮光做表情。<br />为 React Web 与原生 Android 分别实现，只共享设计决策。</p>
          </div>
          <div className="site-footer__links">
            <div>
              <span className="site-footer__heading">探索</span>
              {ROUTES.slice(0, 4).map((route) => <a key={route.id} href={`#/${route.id}`}>{route.label}</a>)}
            </div>
            <div>
              <span className="site-footer__heading">资源</span>
              <a href={repoUrl} target="_blank" rel="noreferrer">GitHub 仓库 ↗</a>
              <a href={`${repoUrl}/releases`} target="_blank" rel="noreferrer">发布记录 ↗</a>
              <a href={`${repoUrl}/blob/main/DESIGN.md`} target="_blank" rel="noreferrer">设计规范 ↗</a>
            </div>
          </div>
        </div>
        <div className="site-footer__base">
          <span>© 2026 TideLume UI · GPL-3.0-or-later</span>
          <span className="site-footer__version">v{showcaseVersion} · Web 预览</span>
        </div>
      </footer>

      <div className="site-mobile-nav">
        <NavigationBar
          ariaLabel="移动端主导航"
          fullWidth
          value={page}
          onValueChange={(next) => navigate(next as PageId)}
          items={ROUTES.map((route) => ({ value: route.id, label: route.short, icon: <Glyph name={route.icon} size={18} /> }))}
        />
      </div>
    </div>
  );
}
