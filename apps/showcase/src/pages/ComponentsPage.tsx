import { useState } from "react";
import { Chip } from "@tidelume/web";
import { Glyph } from "../components/Glyph";
import { ActionDemos } from "../demos/ActionDemos";
import { FormDemos } from "../demos/FormDemos";
import { NavigationDemos } from "../demos/NavigationDemos";
import { OverlayDemos } from "../demos/OverlayDemos";
import { DisplayDemos } from "../demos/DisplayDemos";

type Category = "all" | "actions" | "forms" | "navigation" | "overlays" | "display";

const GROUPS: Array<{
  id: Exclude<Category, "all">;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: "sparkles" | "sliders" | "grid" | "layers" | "palette";
  Demo: () => React.ReactNode;
}> = [
  {
    id: "actions",
    label: "操作",
    eyebrow: "01 / ACTIONS",
    title: "按钮与漂浮控制",
    description: "主次清晰，按压有回应。液态玻璃只出现在真正浮起来的操作上。",
    icon: "sparkles",
    Demo: ActionDemos,
  },
  {
    id: "forms",
    label: "表单",
    eyebrow: "02 / INPUTS",
    title: "输入与选择",
    description: "标签、错误、草稿、键盘与受控/非受控行为都走同一套字段约定。",
    icon: "sliders",
    Demo: FormDemos,
  },
  {
    id: "navigation",
    label: "导航",
    eyebrow: "03 / NAVIGATION",
    title: "页签与目的地",
    description: "区分「切换面板」的 Tabs 与「前往页面」的导航；二者不混用语义。",
    icon: "grid",
    Demo: NavigationDemos,
  },
  {
    id: "overlays",
    label: "浮层",
    eyebrow: "04 / OVERLAYS",
    title: "在内容之上，但不遮住重点",
    description: "浮层统一由 Portal 渲染、翻转避让视口；焦点归还与层级栈由共享原语管理。",
    icon: "layers",
    Demo: OverlayDemos,
  },
  {
    id: "display",
    label: "展示",
    eyebrow: "05 / DISPLAY",
    title: "卡片、状态与内容",
    description: "绝大多数内容应该留在 Fluent 实体层；玻璃是可选的例外，而不是默认。",
    icon: "palette",
    Demo: DisplayDemos,
  },
];

const FILTERS: Array<{ value: Category; label: string }> = [
  { value: "all", label: "全部" },
  { value: "actions", label: "操作" },
  { value: "forms", label: "表单" },
  { value: "navigation", label: "导航" },
  { value: "overlays", label: "浮层" },
  { value: "display", label: "展示" },
];

const DEMO_COUNTS: Record<Exclude<Category, "all">, number> = {
  actions: 5,
  forms: 8,
  navigation: 2,
  overlays: 7,
  display: 8,
};

export function ComponentsPage() {
  const [category, setCategory] = useState<Category>("all");
  const visibleGroups = category === "all" ? GROUPS : GROUPS.filter((group) => group.id === category);
  const demoCount = visibleGroups.reduce((total, group) => total + DEMO_COUNTS[group.id], 0);
  return (
    <div className="page-container page-container--wide inner-page">
      <header className="page-hero page-hero--components">
        <div>
          <div className="eyebrow">COMPONENT INDEX · 组件图谱</div>
          <h1>三十个组件，<span className="ink-gradient">同一种潮汐。</span></h1>
          <p>每个演示都是真正可交互的 React 组件。试试键盘、打开浮层，或者在右上角切换深色与实色降级——行为与材质应一起变化，而不是只换颜色。</p>
        </div>
        <div className="page-hero__aside">
          <span className="page-hero__badge"><Glyph name="droplet" size={17} /> Glass by default on floats</span>
          <dl>
            <div><dt>组件示例</dt><dd>30</dd></div>
            <div><dt>交互原语</dt><dd>7</dd></div>
            <div><dt>Token 变量</dt><dd>333</dd></div>
          </dl>
        </div>
      </header>

      <div className="filter-bar tl-glass" role="group" aria-label="组件分类筛选">
        <span className="filter-bar__label">按类别浏览</span>
        <div className="filter-bar__chips">
          {FILTERS.map((filter) => (
            <Chip key={filter.value} size="sm" selected={category === filter.value} onSelectedChange={(selected) => { if (selected) setCategory(filter.value); }}>
              {filter.label}
            </Chip>
          ))}
        </div>
        <span className="filter-bar__count">{demoCount} 个演示</span>
      </div>

      {visibleGroups.map((group) => (
        <section key={group.id} id={`group-${group.id}`} className="component-group">
          <header className="component-group__heading">
            <div className="component-group__icon"><Glyph name={group.icon} size={22} /></div>
            <div>
              <span className="eyebrow">{group.eyebrow}</span>
              <h2>{group.title}</h2>
            </div>
            <p>{group.description}</p>
          </header>
          <div className="demo-grid">
            <group.Demo />
          </div>
        </section>
      ))}
    </div>
  );
}
