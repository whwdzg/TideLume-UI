import { useState } from "react";
import {
  NavigationBar,
  Slider,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from "@tidelume/web";
import { DemoCard } from "../components/DemoCard";
import { Glyph } from "../components/Glyph";

export function NavigationDemos() {
  return (
    <>
      <TabsDemo />
      <NavigationDemo />
    </>
  );
}

function TabsDemo() {
  const [glass, setGlass] = useState(true);
  const [motion, setMotion] = useState(false);
  const [lyricSize, setLyricSize] = useState(16);
  return (
    <DemoCard
      wide
      kicker="NAVIGATION · 内容页签"
      title="Tabs"
      note="Tabs 绑定 tablist / tab / tabpanel，只负责切换内容；支持 line / pill 两种外观与纵横向键盘导航。"
    >
      <Tabs defaultValue="appearance" variant="pill">
        <TabList aria-label="演示设置分类">
          <Tab value="appearance" icon={<Glyph name="droplet" size={16} />}>外观</Tab>
          <Tab value="playback" icon={<Glyph name="play" size={16} />}>播放</Tab>
          <Tab value="shortcuts" icon={<Glyph name="command" size={16} />} badge="3">快捷键</Tab>
        </TabList>
        <TabPanel value="appearance">
          <div className="tabs-demo-grid">
            <div className="demo-settings-list">
              <Switch label="液态玻璃" description="关闭后使用实色回退，结构不变" checked={glass} onCheckedChange={setGlass} />
              <Switch label="减少动态" description="停止位移与选中滑块弹性" checked={motion} onCheckedChange={setMotion} />
            </div>
            <Slider label="歌词字号" value={lyricSize} min={12} max={28} step={1} showValue onChange={setLyricSize} formatValue={(value) => `${value} px`} />
          </div>
        </TabPanel>
        <TabPanel value="playback">
          <div className="tabs-placeholder">
            <span className="tabs-placeholder__icon"><Glyph name="volume" size={22} /></span>
            <div><strong>播放面板</strong><p>切换到其他页签再回来，面板保持挂载，输入状态不会丢失。</p></div>
          </div>
        </TabPanel>
        <TabPanel value="shortcuts">
          <div className="tabs-demo-grid">
            <div className="shortcut-row"><span>切换液态玻璃</span><kbd>G</kbd></div>
            <div className="shortcut-row"><span>减少动态</span><kbd>M</kbd></div>
            <div className="shortcut-row"><span>打开播放队列</span><kbd>Q</kbd></div>
          </div>
        </TabPanel>
      </Tabs>
    </DemoCard>
  );
}

function NavigationDemo() {
  const [value, setValue] = useState("home");
  return (
    <DemoCard
      kicker="NAVIGATION · 浮动底栏"
      title="NavigationBar"
      note="导航目的地用 aria-current=page，不用 tab 语义；徽标与当前态都由玻璃底层承托。"
    >
      <div className="nav-demo">
        <NavigationBar
          ariaLabel="演示站点导航"
          value={value}
          onValueChange={setValue}
          items={[
            { value: "home", label: "首页", icon: <Glyph name="wave" size={18} /> },
            { value: "library", label: "资料库", icon: <Glyph name="list" size={18} />, badge: 2 },
            { value: "create", label: "创作", icon: <Glyph name="pen" size={18} /> },
            { value: "profile", label: "我的", icon: <Glyph name="heart" size={18} /> },
          ]}
        />
        <span className="demo-output">当前目的地：<b>{value}</b></span>
      </div>
    </DemoCard>
  );
}
