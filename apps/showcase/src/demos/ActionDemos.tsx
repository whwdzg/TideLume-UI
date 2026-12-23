import { useState } from "react";
import {
  Badge,
  Button,
  FloatingBar,
  FloatingBarDivider,
  FloatingBarLabel,
  IconButton,
  PlaybackBar,
  SegmentedControl,
  Slider,
  Tooltip,
} from "@tidelume/web";
import { DemoCard, DemoLabel, DemoRow } from "../components/DemoCard";
import { Glyph } from "../components/Glyph";

export function ActionDemos() {
  return (
    <>
      <ButtonDemo />
      <IconButtonDemo />
      <SegmentedDemo />
      <FloatingBarDemo />
      <PlaybackBarDemo />
    </>
  );
}

function ButtonDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <DemoCard
      wide
      kicker="ACTIONS · 液态玻璃按钮"
      title="Button"
      note="accent / glass / lume / danger 使用高斯玻璃；subtle / outline 留在 Fluent 实体层。"
    >
      <div className="demo-stack">
        <DemoRow>
          <Button variant="accent" leadingIcon={<Glyph name="sparkles" size={17} />}>开始创作</Button>
          <Button variant="glass" leadingIcon={<Glyph name="droplet" size={17} />}>预览材质</Button>
          <Button variant="lume" leadingIcon={<Glyph name="sunset" size={17} />}>点亮潮光</Button>
          <Button variant="subtle" leadingIcon={<Glyph name="undo" size={17} />}>撤销</Button>
          <Button variant="outline" leadingIcon={<Glyph name="book" size={17} />}>查看文档</Button>
          <Button variant="danger" leadingIcon={<Glyph name="trash" size={17} />}>删除</Button>
        </DemoRow>
        <DemoRow>
          <Button size="xs" variant="glass">xs · 28</Button>
          <Button size="sm" variant="glass">sm · 32</Button>
          <Button size="md" variant="glass">md · 40</Button>
          <Button size="lg" variant="glass" trailingIcon={<Glyph name="arrow-right" size={18} />}>lg · 48</Button>
          <Button
            variant="accent"
            loading={loading}
            leadingIcon={<Glyph name="download" size={17} />}
            onClick={() => {
              setLoading(true);
              window.setTimeout(() => setLoading(false), 1200);
            }}
          >
            {loading ? "正在导出…" : "导出并展示加载态"}
          </Button>
          <Button variant="glass" disabled>不可用</Button>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

function IconButtonDemo() {
  const [muted, setMuted] = useState(false);
  const [liked, setLiked] = useState(true);
  const [layout, setLayout] = useState("grid");
  return (
    <DemoCard kicker="ACTIONS · 图标操作" title="IconButton" note="label 必填；pressed 暴露 aria-pressed，并点亮细小的光点。">
      <div className="demo-stack demo-stack--center">
        <DemoRow>
          <Tooltip content={muted ? "取消静音" : "静音"}>
            <IconButton label={muted ? "取消静音" : "静音"} icon={<Glyph name="volume" size={19} />} pressed={muted} onClick={() => setMuted((value) => !value)} />
          </Tooltip>
          <IconButton label="收藏" icon={<Glyph name="heart" size={19} />} variant={liked ? "lume" : "glass"} pressed={liked} onClick={() => setLiked((value) => !value)} />
          <IconButton label="设置" icon={<Glyph name="settings" size={19} />} variant="subtle" />
          <IconButton label="打开菜单" icon={<Glyph name="more" size={19} />} variant="glass" />
          <IconButton label="正在载入" icon={<Glyph name="sparkles" size={19} />} loading />
        </DemoRow>
        <div className="demo-well">
          <IconButton label="网格视图" variant={layout === "grid" ? "accent" : "subtle"} pressed={layout === "grid"} icon={<Glyph name="grid" size={18} />} onClick={() => setLayout("grid")} />
          <IconButton label="列表视图" variant={layout === "list" ? "accent" : "subtle"} pressed={layout === "list"} icon={<Glyph name="list" size={18} />} onClick={() => setLayout("list")} />
          <IconButton label="设置" variant="subtle" icon={<Glyph name="settings" size={18} />} />
          <IconButton label="删除" variant="danger" size="sm" icon={<Glyph name="trash" size={16} />} />
        </div>
      </div>
    </DemoCard>
  );
}

function SegmentedDemo() {
  const [theme, setTheme] = useState("system");
  const [align, setAlign] = useState("center");
  return (
    <DemoCard kicker="ACTIONS · 分段选择" title="SegmentedControl" note="互斥选择用 radiogroup；滑块是唯一的选中指示器，支持方向键。">
      <div className="demo-stack demo-stack--center">
        <SegmentedControl
          ariaLabel="界面主题"
          value={theme}
          onChange={setTheme}
          options={[
            { value: "light", label: "浅色", icon: <Glyph name="sun" size={16} /> },
            { value: "dark", label: "深色", icon: <Glyph name="moon" size={16} /> },
            { value: "system", label: "系统", icon: <Glyph name="monitor" size={16} /> },
          ]}
        />
        <SegmentedControl
          ariaLabel="对齐方式"
          size="sm"
          value={align}
          onChange={setAlign}
          options={[
            { value: "left", label: "左对齐" },
            { value: "center", label: "居中" },
            { value: "right", label: "右对齐" },
            { value: "between", label: "两端", disabled: true },
          ]}
        />
        <span className="demo-output">当前主题 <b>{theme}</b>，对齐 <b>{align}</b></span>
      </div>
    </DemoCard>
  );
}

function FloatingBarDemo() {
  const [tool, setTool] = useState("select");
  const tools = [
    { id: "select", label: "选择", icon: <Glyph name="mouse" size={18} /> },
    { id: "pen", label: "钢笔", icon: <Glyph name="pen" size={18} /> },
    { id: "eraser", label: "橡皮", icon: <Glyph name="eraser" size={18} /> },
    { id: "color", label: "颜色", icon: <Glyph name="palette" size={18} /> },
  ];
  return (
    <DemoCard
      wide
      kicker="FLOATING · 画布工具条"
      title="FloatingBar"
      note="leading / items / trailing 三段插槽，支持水平与垂直方向，方向键在按钮之间游走。"
    >
      <div className="floating-demo">
        <div className="floating-demo__canvas" aria-hidden="true">
          <span className="floating-demo__stroke floating-demo__stroke--a" />
          <span className="floating-demo__stroke floating-demo__stroke--b" />
          <span className="floating-demo__stroke floating-demo__stroke--c" />
          <span className="floating-demo__grid" />
        </div>
        <div className="floating-demo__bar">
          <FloatingBar
            label="画布工具"
            leading={<FloatingBarLabel>工具</FloatingBarLabel>}
            trailing={<Badge tone="accent" size="sm">已选择 3 项</Badge>}
          >
            {tools.map((item) => (
              <IconButton
                key={item.id}
                size="sm"
                label={item.label}
                icon={item.icon}
                variant={tool === item.id ? "accent" : "subtle"}
                pressed={tool === item.id}
                onClick={() => setTool(item.id)}
              />
            ))}
            <FloatingBarDivider />
            <IconButton size="sm" label="撤销" icon={<Glyph name="undo" size={17} />} variant="subtle" />
            <IconButton size="sm" label="重做" icon={<Glyph name="redo" size={17} />} variant="subtle" />
          </FloatingBar>
        </div>
        <span className="floating-demo__hint">当前工具：{tools.find((item) => item.id === tool)?.label} · 玻璃浮在画布上，选区与内容仍然清楚</span>
      </div>
    </DemoCard>
  );
}

function PlaybackBarDemo() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(31);
  const display = (value: number) => {
    const total = Math.round(value * 2.14);
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  };
  return (
    <DemoCard
      wide
      kicker="FLOATING · 播放控制"
      title="PlaybackBar"
      note="只负责布局与材质：media / progress / controls / utilities 都是插槽，不绑定任何播放引擎。"
    >
      <div className="playback-demo">
        <PlaybackBar
          progress={
            <Slider
              label="播放进度"
              hideLabel
              size="sm"
              showValue
              value={progress}
              onChange={setProgress}
              formatValue={display}
            />
          }
          media={{
            title: "After the Tide",
            subtitle: "Lumen Field · Single",
            artwork: (
              <div className="demo-artwork demo-artwork--player" aria-hidden="true">
                <span />
                <span />
              </div>
            ),
          }}
          controls={
            <>
              <IconButton variant="subtle" size="sm" label="上一首" icon={<Glyph name="skip-back" size={17} />} />
              <IconButton
                variant="accent"
                label={playing ? "暂停" : "播放"}
                icon={<Glyph name={playing ? "pause" : "play"} size={18} />}
                onClick={() => setPlaying((value) => !value)}
              />
              <IconButton variant="subtle" size="sm" label="下一首" icon={<Glyph name="skip-forward" size={17} />} />
            </>
          }
          utilities={
            <>
              <IconButton variant="subtle" size="sm" label="喜欢" icon={<Glyph name="heart" size={17} />} />
              <IconButton variant="subtle" size="sm" label="播放队列" icon={<Glyph name="list" size={17} />} />
              <IconButton variant="subtle" size="sm" label="音量" icon={<Glyph name="volume" size={17} />} />
            </>
          }
        />
        <div className="playback-demo__legend">
          <DemoLabel>media</DemoLabel><span>·</span><DemoLabel>progress</DemoLabel><span>·</span><DemoLabel>controls</DemoLabel><span>·</span><DemoLabel>utilities</DemoLabel>
        </div>
      </div>
    </DemoCard>
  );
}
