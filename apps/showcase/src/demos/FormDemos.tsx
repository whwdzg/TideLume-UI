import { useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  NumberField,
  SearchField,
  Select,
  Slider,
  SwatchPicker,
  Switch,
  TextArea,
  TextField,
} from "@tidelume/web";
import { DemoCard, DemoRow } from "../components/DemoCard";
import { Glyph } from "../components/Glyph";

export function FormDemos() {
  return (
    <>
      <TextFieldDemo />
      <TextAreaDemo />
      <SearchDemo />
      <NumberFieldDemo />
      <SelectDemo />
      <SliderDemo />
      <SwitchDemo />
      <SwatchDemo />
    </>
  );
}

function TextFieldDemo() {
  const [title, setTitle] = useState("潮汐与霓虹");
  return (
    <DemoCard kicker="INPUTS · 文本输入" title="TextField" note="标签、说明、错误、前后插槽与字数统计都纳入同一字段契约。">
      <div className="demo-stack">
        <TextField
          label="作品标题"
          description="最多 24 个字，会出现在播放队列里。"
          leadingIcon={<Glyph name="pen" size={17} />}
          value={title}
          maxLength={24}
          showCount
          onChange={(event) => setTitle(event.currentTarget.value)}
          trailingSlot={title ? <Badge tone="accent" size="sm">已编辑</Badge> : undefined}
        />
        <TextField label="邮箱" defaultValue="hello@tidelume" error="请输入有效的邮箱地址。" />
        <TextField label="紧凑尺寸" size="sm" placeholder="搜索一种声音…" leadingIcon={<Glyph name="search" size={16} />} />
      </div>
    </DemoCard>
  );
}

function TextAreaDemo() {
  const [note, setNote] = useState("把潮汐的颜色留在封面上，把文字留给安静的地方。");
  return (
    <DemoCard kicker="INPUTS · 多行文本" title="TextArea" note="可切换等宽、字数统计与原生 rows；适合源码、说明与评论。">
      <div className="demo-stack">
        <TextArea
          label="创作说明"
          description="保存后显示在专辑详情。"
          rows={3}
          maxLength={120}
          showCount
          value={note}
          onChange={(event) => setNote(event.currentTarget.value)}
        />
        <TextArea
          label="设置 JSON（mono）"
          mono
          rows={2}
          defaultValue={'{\n  "material": "glass",\n  "motion": "system"\n}'}
        />
      </div>
    </DemoCard>
  );
}

function SearchDemo() {
  const [query, setQuery] = useState("");
  const entries = [
    { title: "PlaybackBar", meta: "播放器 · 悬浮条", icon: "play" as const },
    { title: "FloatingBar", meta: "画布 · 工具条", icon: "pen" as const },
    { title: "Toast", meta: "站点 · 通知", icon: "wave" as const },
  ];
  const results = entries.filter((entry) => !query || `${entry.title}${entry.meta}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <DemoCard kicker="INPUTS · 搜索" title="SearchField" note="搜索图标、清除按钮与 onValueChange 一体；清空时仍保留焦点。">
      <div className="demo-stack">
        <SearchField aria-label="搜索组件" placeholder="试试输入「播放」或「画布」…" value={query} onValueChange={setQuery} />
        <ul className="mini-result-list">
          {results.map((entry) => (
            <li key={entry.title}>
              <span className="mini-result-list__icon"><Glyph name={entry.icon} size={16} /></span>
              <span><strong>{entry.title}</strong><small>{entry.meta}</small></span>
              <Glyph name="chevron-right" size={15} />
            </li>
          ))}
          {results.length === 0 ? <li className="mini-result-list__empty">没有匹配的组件，按清除再试一次。</li> : null}
        </ul>
      </div>
    </DemoCard>
  );
}

function NumberFieldDemo() {
  const [volume, setVolume] = useState(72);
  const [speed, setSpeed] = useState(1.25);
  return (
    <DemoCard kicker="INPUTS · 数字草稿" title="NumberField" note="在范围内即时回调；失焦 / Enter 才钳制并规范化精度，↑↓ 可步进。">
      <div className="demo-stack">
        <DemoRow>
          <NumberField label="输出音量" value={volume} min={0} max={100} step={5} suffix="%" onChange={setVolume} />
          <NumberField label="自定义倍速" value={speed} min={0.5} max={2} step={0.05} precision={2} suffix="×" onChange={setSpeed} />
        </DemoRow>
        <div className="demo-meter">
          <span>当前输出</span>
          <div className="demo-meter__track"><span style={{ width: `${volume}%` }} /></div>
          <strong>{volume}% · {speed.toFixed(2)}×</strong>
        </div>
      </div>
    </DemoCard>
  );
}

function SelectDemo() {
  const [quality, setQuality] = useState("flac");
  const [theme, setTheme] = useState("system");
  return (
    <DemoCard kicker="INPUTS · 自绘选择器" title="Select" note="完整 listbox 语义：方向键、Home / End、首字母搜索、Esc 关闭并归还焦点。">
      <div className="demo-stack">
        <Select
          label="音质"
          ariaLabel="音质"
          value={quality}
          onChange={setQuality}
          options={[
            { value: "mp3", label: "标准 MP3", description: "128 kbps · 更省流量", icon: <Glyph name="wave" size={16} /> },
            { value: "flac", label: "无损 FLAC", description: "约 980 kbps · 本机解码", icon: <Glyph name="sparkles" size={16} /> },
            { value: "hires", label: "Hi-Res（尚未开放）", disabled: true },
          ]}
        />
        <Select
          label="外观"
          ariaLabel="外观"
          defaultValue="system"
          value={theme}
          onChange={setTheme}
          options={[
            { value: "light", label: "浅色" },
            { value: "dark", label: "深色" },
            { value: "system", label: "跟随系统" },
          ]}
        />
        <span className="demo-output">已选：<b>{quality.toUpperCase()}</b> · 主题 <b>{theme}</b></span>
      </div>
    </DemoCard>
  );
}

function SliderDemo() {
  const [progress, setProgress] = useState(42);
  const [volume, setVolume] = useState(64);
  const [gain, setGain] = useState(1.2);
  return (
    <DemoCard kicker="INPUTS · 滑杆" title="Slider" note="支持缓冲条、格式化数值、提交回调与自定义步进；键盘可精细调整。">
      <div className="demo-stack">
        <Slider
          label="播放进度（带缓冲）"
          value={progress}
          buffered={68}
          onChange={setProgress}
          formatValue={(value) => `${Math.floor(value / 60)}:${String(Math.round(value % 60)).padStart(2, "0")}`}
          showValue
        />
        <Slider label="音量" value={volume} onChange={setVolume} showValue formatValue={(value) => `${value}%`} />
        <Slider label="荧光笔宽度" tone="lume" value={gain} min={0.5} max={2} step={0.1} onChange={setGain} showValue formatValue={(value) => `${value.toFixed(1)} px`} />
      </div>
    </DemoCard>
  );
}

function SwitchDemo() {
  const [glass, setGlass] = useState(true);
  const [motion, setMotion] = useState(false);
  const [selected, setSelected] = useState(true);
  return (
    <DemoCard kicker="INPUTS · 开关与复选" title="Switch · Checkbox" note="role=switch / checkbox；标签与说明都属于点击热区，Space 可切换。">
      <div className="demo-stack">
        <div className="demo-settings-list">
          <Switch label="液态玻璃" description="24 px 高斯模糊 + 厚着色承托" checked={glass} onCheckedChange={setGlass} />
          <Switch label="减少动态" description="保留状态变化，去掉位移与弹性" checked={motion} onCheckedChange={setMotion} />
        </div>
        <div className="demo-settings-list">
          <Checkbox label="同步播放进度" description="在同一局域网设备间继续播放" checked={selected} onCheckedChange={setSelected} />
          <Checkbox label="仅显示已下载内容" disabled />
          <Checkbox label="部分选中（indeterminate）" indeterminate />
        </div>
        <span className="demo-output">玻璃 <b>{glass ? "开启" : "关闭"}</b> · 动效 <b>{motion ? "减少" : "完整"}</b></span>
      </div>
    </DemoCard>
  );
}

function SwatchDemo() {
  const [color, setColor] = useState("tide");
  const [custom, setCustom] = useState("#28B8C6");
  return (
    <DemoCard kicker="INPUTS · 画布色板" title="SwatchPicker" note="radiogroup 键盘导航 + 可选的原生自定义色；用于画笔、高亮与纸张色调。">
      <div className="demo-stack">
        <SwatchPicker
          ariaLabel="画笔颜色"
          value={color}
          onChange={setColor}
          options={[
            { value: "ink", label: "墨色", color: "#0A1E2C" },
            { value: "tide", label: "潮青", color: "#0D8A9B" },
            { value: "lume", label: "暖光", color: "#FFCB4D" },
            { value: "coral", label: "珊瑚", color: "#F17A63" },
            { value: "mint", label: "薄荷", color: "#4BD39A" },
            { value: "violet", label: "暮紫", color: "#8B83DB" },
          ]}
          customColor={{ value: custom, onChange: (next) => { setCustom(next); setColor("custom"); }, label: "选择自定义颜色" }}
        />
        <div className="swatch-preview" style={{ background: color === "custom" ? custom : ({ ink: "#0A1E2C", tide: "#0D8A9B", lume: "#FFCB4D", coral: "#F17A63", mint: "#4BD39A", violet: "#8B83DB" } as Record<string, string>)[color] }}>
          <span>潮光</span>
          <small>{color === "custom" ? custom : color}</small>
        </div>
      </div>
    </DemoCard>
  );
}
