import { useRef, useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Chip,
  Dialog,
  Drawer,
  IconButton,
  List,
  ListItem,
  Menu,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  Popover,
  Slider,
  Switch,
  TextField,
  Tooltip,
  useToast,
} from "@tidelume/web";
import { DemoCard, DemoRow } from "../components/DemoCard";
import { Glyph } from "../components/Glyph";

export function OverlayDemos() {
  return (
    <>
      <PopoverDemo />
      <MenuDemo />
      <TooltipDemo />
      <DialogDemo />
      <DrawerDemo />
      <ToastDemo />
      <AlertDemo />
    </>
  );
}

function PopoverDemo() {
  const [volume, setVolume] = useState(64);
  const [spatial, setSpatial] = useState(true);
  return (
    <DemoCard kicker="OVERLAYS · 锚定浮层" title="Popover" note="自动翻转并夹在视口内；点击空白或 Esc 关闭，Escape 归还焦点给触发控件。">
      <div className="demo-stack demo-stack--center">
        <Popover
          ariaLabel="声音输出设置"
          placement="bottom-start"
          trigger={<Button variant="glass" leadingIcon={<Glyph name="volume" size={17} />}>输出设置</Button>}
        >
          <div className="popover-demo">
            <div className="popover-demo__head">
              <span className="popover-demo__icon"><Glyph name="volume" size={18} /></span>
              <div><strong>声音输出</strong><small>FLAC · 本机解码</small></div>
              <Badge tone="accent" size="sm">实时</Badge>
            </div>
            <Slider label="主音量" value={volume} onChange={setVolume} showValue formatValue={(value) => `${value}%`} />
            <Switch label="空间音频" description="跟随播放设备自动切换" checked={spatial} onCheckedChange={setSpatial} size="sm" />
            <div className="popover-demo__foot">
              <span>输出到</span><b>Nocturne Studio Display</b>
            </div>
          </div>
        </Popover>
        <span className="demo-output">试试先打开浮层，再按 <kbd>Esc</kbd> 或用方向键操作内部控件。</span>
      </div>
    </DemoCard>
  );
}

function MenuDemo() {
  const [pinned, setPinned] = useState(true);
  const [last, setLast] = useState("尚未选择");
  return (
    <DemoCard kicker="OVERLAYS · 操作菜单" title="Menu · MenuItem" note="完整 menu 语义、roving 焦点、分组标题与危险项；支持 menuitemcheckbox 勾选项。">
      <div className="demo-stack demo-stack--center">
        <Menu
          ariaLabel="笔记操作"
          trigger={<Button variant="glass" leadingIcon={<Glyph name="more" size={17} />}>打开操作菜单</Button>}
        >
          <MenuLabel>笔记</MenuLabel>
          <MenuItem icon={<Glyph name="pen" size={16} />} onSelect={() => setLast("重命名")}>重命名</MenuItem>
          <MenuItem icon={<Glyph name="copy" size={16} />} shortcut="⌘ C" onSelect={() => setLast("复制链接")}>复制链接</MenuItem>
          <MenuItem checked={pinned} icon={<Glyph name="star" size={16} />} onSelect={() => { setPinned((value) => !value); setLast("置顶"); }}>置顶笔记</MenuItem>
          <MenuSeparator />
          <MenuItem icon={<Glyph name="download" size={16} />} onSelect={() => setLast("导出 Markdown")}>导出 Markdown</MenuItem>
          <MenuItem danger icon={<Glyph name="trash" size={16} />} onSelect={() => setLast("删除笔记")}>删除笔记</MenuItem>
        </Menu>
        <span className="demo-output">最近操作：<b>{last}</b></span>
      </div>
    </DemoCard>
  );
}

function TooltipDemo() {
  return (
    <DemoCard kicker="OVERLAYS · 即时提示" title="Tooltip" note="hover / focus 延迟触发，触屏不误弹；内容通过 aria-describedby 与触发按钮关联。">
      <div className="demo-stack demo-stack--center">
        <DemoRow>
          <Tooltip content="顶部提示 · delay 420ms" placement="top">
            <IconButton label="顶部提示" icon={<Glyph name="arrow-up-right" size={18} style={{ transform: "rotate(-45deg)" }} />} />
          </Tooltip>
          <Tooltip content="右侧提示 · 自动避让视口" placement="right">
            <IconButton label="右侧提示" icon={<Glyph name="arrow-right" size={18} />} />
          </Tooltip>
          <Tooltip content="底部提示 · 长文字会自然换行，但不超过 280px" placement="bottom">
            <IconButton label="底部提示" icon={<Glyph name="arrow-right" size={18} style={{ transform: "rotate(90deg)" }} />} />
          </Tooltip>
          <Tooltip content="左侧提示 · 不进入 Tab 序列" placement="left">
            <IconButton label="左侧提示" icon={<Glyph name="arrow-right" size={18} style={{ transform: "rotate(180deg)" }} />} />
          </Tooltip>
        </DemoRow>
        <Tooltip content={<span>撤销 <kbd>Ctrl</kbd> + <kbd>Z</kbd></span>} placement="top">
          <Button variant="glass" size="sm" leadingIcon={<Glyph name="undo" size={16} />}>撤销上一步</Button>
        </Tooltip>
      </div>
    </DemoCard>
  );
}

function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("潮汐与霓虹");
  const nameRef = useRef<HTMLInputElement>(null);
  return (
    <DemoCard kicker="OVERLAYS · 模态对话框" title="Dialog" note="焦点陷阱、初始聚焦、Esc、滚动锁定与焦点归还；手机上自动变为底部抽屉。">
      <div className="demo-stack demo-stack--center">
        <Button variant="accent" leadingIcon={<Glyph name="pen" size={17} />} onClick={() => setOpen(true)}>打开重命名对话框</Button>
        <span className="demo-output">支持 4 档宽度：<b>sm / md / lg / xl</b></span>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          title="重命名播放序列"
          eyebrow="播放队列"
          description="给这条序列取一个容易记住的名字，它会同步到所有设备。"
          size="sm"
          initialFocusRef={nameRef}
          footer={
            <>
              <Button variant="subtle" onClick={() => setOpen(false)}>取消</Button>
              <Button variant="accent" onClick={() => setOpen(false)} leadingIcon={<Glyph name="check" size={16} />}>保存名称</Button>
            </>
          }
        >
          <div className="demo-stack">
            <TextField
              ref={nameRef}
              label="序列名称"
              value={name}
              maxLength={24}
              showCount
              onChange={(event) => setName(event.currentTarget.value)}
              description="显示在播放队列顶部。"
            />
            <Alert tone="info" title="本地优先">名称仅保存在此设备；打开同步后才会上传。</Alert>
          </div>
        </Dialog>
      </div>
    </DemoCard>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <DemoCard kicker="OVERLAYS · 侧边抽屉" title="Drawer" note="抽屉支持 left / right / bottom；移动端自动全屏或底部弹出，头部与底部滚动区分离。">
      <div className="demo-stack demo-stack--center">
        <Button variant="glass" leadingIcon={<Glyph name="list" size={17} />} onClick={() => setOpen(true)}>打开播放队列</Button>
        <span className="demo-output">桌面右侧 360 px 浮层，小屏全屏。</span>
        <Drawer
          open={open}
          onOpenChange={setOpen}
          side="right"
          size="md"
          title="播放队列"
          eyebrow="Queue · 3 首"
          description="拖动排序或点击曲目跳转。"
          footer={<Button variant="outline" fullWidth leadingIcon={<Glyph name="plus" size={16} />} onClick={() => setOpen(false)}>添加曲目</Button>}
        >
          <div className="demo-stack">
            <List aria-label="演示播放队列">
              <ListItem
                active
                leading={<Avatar name="潮汐" size="sm" />}
                title="潮汐与霓虹"
                description="Nocturne Harbour"
                meta="03:42"
                trailing={<IconButton variant="subtle" size="sm" label="更多操作" icon={<Glyph name="more" size={17} />} />}
              />
              <ListItem
                leading={<Avatar name="雾" size="sm" />}
                title="雾中灯塔"
                description="Lumen Field"
                meta="04:08"
                trailing={<IconButton variant="subtle" size="sm" label="更多操作" icon={<Glyph name="more" size={17} />} />}
              />
              <ListItem
                leading={<Avatar name="潮" size="sm" />}
                title="退潮之后"
                description="Lumen Field"
                meta="02:51"
                trailing={<IconButton variant="subtle" size="sm" label="更多操作" icon={<Glyph name="more" size={17} />} />}
              />
            </List>
            <Alert tone="info" title="下一首自动播放">队列结束后会回到推荐歌曲，可在设置中关闭。</Alert>
          </div>
        </Drawer>
      </div>
    </DemoCard>
  );
}

function ToastDemo() {
  const { toast } = useToast();
  return (
    <DemoCard kicker="OVERLAYS · 全局通知" title="Toast · useToast" note="最多同时 3 条，自动消失；role=status、aria-live=polite，危险通知用 alert。">
      <div className="demo-stack demo-stack--center">
        <DemoRow>
          <Button
            variant="glass"
            leadingIcon={<Glyph name="check-circle" size={17} />}
            onClick={() => toast({ title: "已复制链接", description: "链接在 10 分钟内有效。", tone: "success", action: { label: "打开", onClick: () => undefined } })}
          >
            成功 Toast
          </Button>
          <Button
            variant="glass"
            leadingIcon={<Glyph name="alert-triangle" size={17} />}
            onClick={() => toast({ title: "同步被暂停", description: "网络恢复后会继续。", tone: "warning" })}
          >
            警告 Toast
          </Button>
          <Button
            variant="glass"
            leadingIcon={<Glyph name="info" size={17} />}
            onClick={() => toast({ title: "已切回浅色主题", tone: "info" })}
          >
            信息 Toast
          </Button>
        </DemoRow>
        <span className="demo-output">Toast 从 Provider 的 portal 容器渲染，可避开你的底部播放条。</span>
      </div>
    </DemoCard>
  );
}

function AlertDemo() {
  const [showWarning, setShowWarning] = useState(true);
  return (
    <DemoCard kicker="FEEDBACK · 行内提示" title="Alert" note="不是所有反馈都要浮起来；属于页面内容一部分的提示用 Fluent 实体层。">
      <div className="demo-stack">
        <Alert tone="success" title="同步完成">3 个新条目已保存到本地。</Alert>
        {showWarning ? (
          <Alert tone="warning" title="备份已经 7 天未更新" onDismiss={() => setShowWarning(false)} action={<Button size="sm" variant="outline">立即备份</Button>}>
            建议在修改画布前导出一份设置快照。
          </Alert>
        ) : (
          <button className="demo-reset-link" type="button" onClick={() => setShowWarning(true)}>恢复可关闭的 Alert 示例</button>
        )}
        <Alert tone="info" title="本地优先">内容会先保存在这台设备上。</Alert>
        <Alert tone="danger" title="无法连接同步服务">你的更改已保留在队列中，请检查网络连接。</Alert>
      </div>
    </DemoCard>
  );
}
