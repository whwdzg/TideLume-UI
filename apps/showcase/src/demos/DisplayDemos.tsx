import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Chip,
  EmptyState,
  GlassSurface,
  IconButton,
  List,
  ListItem,
  ProgressBar,
  Skeleton,
  Spinner,
} from "@tidelume/web";
import { DemoCard, DemoLabel, DemoRow } from "../components/DemoCard";
import { Glyph } from "../components/Glyph";

export function DisplayDemos() {
  return (
    <>
      <BadgeChipDemo />
      <AvatarDemo />
      <ProgressDemo />
      <CardDemo />
      <ListDemo />
      <EmptyStateDemo />
      <LoadingDemo />
      <GlassSurfaceDemo />
    </>
  );
}

function BadgeChipDemo() {
  const [selected, setSelected] = useState("全部");
  const [removed, setRemoved] = useState(false);
  return (
    <DemoCard kicker="DISPLAY · 标记与筛选" title="Badge · Chip" note="Badge 展示状态与语义；Chip 是可按下、可移除的紧凑选择。">
      <div className="demo-stack">
        <DemoRow>
          <Badge tone="neutral">默认</Badge>
          <Badge tone="accent">正在播放</Badge>
          <Badge tone="lume" dot>潮光</Badge>
          <Badge tone="success">已同步</Badge>
          <Badge tone="warning">已过期</Badge>
          <Badge tone="danger">失败</Badge>
          <Badge tone="info" variant="outline">FLAC</Badge>
          <Badge tone="accent" variant="solid">无损</Badge>
        </DemoRow>
        <DemoRow>
          {["全部", "播放器", "画布", "内容站"].map((item) => (
            <Chip key={item} selected={selected === item} onSelectedChange={(isSelected) => { if (isSelected) setSelected(item); }}>{item}</Chip>
          ))}
          {!removed ? <Chip defaultSelected onRemove={() => setRemoved(true)} removeLabel="移除「已固定」筛选">已固定</Chip> : <span className="demo-reset-note">筛选已移除</span>}
        </DemoRow>
        <span className="demo-output">当前筛选：<b>{selected}</b></span>
      </div>
    </DemoCard>
  );
}

function AvatarDemo() {
  return (
    <DemoCard kicker="DISPLAY · 身份" title="Avatar" note="从 xs 到 xl、圆形与圆角、在线状态与首字回退；图片加载失败会自动退回姓名首字。">
      <div className="demo-stack demo-stack--center">
        <DemoRow className="demo-row--center">
          <Avatar name="潮光 UI" size="xs" />
          <Avatar name="潮光 UI" size="sm" status="online" />
          <Avatar name="潮光 UI" size="md" status="online" />
          <Avatar name="林潮" size="lg" status="away" />
          <Avatar name="Nocturne Harbour" size="xl" status="busy" shape="rounded" />
        </DemoRow>
        <DemoRow className="demo-row--center">
          <Avatar name="陈光" size="md" />
          <Avatar name="Lumen Field" size="md" />
          <Avatar size="md" fallback={<Glyph name="image" size={17} />} />
          <Avatar name="离线用户" size="md" status="offline" />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

function ProgressDemo() {
  const [value, setValue] = useState(62);
  return (
    <DemoCard kicker="DISPLAY · 进度" title="ProgressBar" note="确定进度暴露 aria-valuenow 与可读 valuetext；不确定进度不会伪造百分比。">
      <div className="demo-stack">
        <ProgressBar value={value} label="月度存储空间" showValue tone="accent" />
        <ProgressBar value={38} label="导入进度" showValue tone="lume" size="md" />
        <ProgressBar value={100} label="索引完成" showValue tone="success" />
        <ProgressBar indeterminate aria-label="正在索引影像归档" />
        <DemoRow>
          <Button size="sm" variant="subtle" leadingIcon={<Glyph name="minus" size={15} />} onClick={() => setValue((current) => Math.max(0, current - 10))}>减少 10%</Button>
          <Button size="sm" variant="subtle" leadingIcon={<Glyph name="plus" size={15} />} onClick={() => setValue((current) => Math.min(100, current + 10))}>增加 10%</Button>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

function CardDemo() {
  return (
    <DemoCard wide kicker="DISPLAY · 内容卡片" title="Card" note="默认 solid 留在 Fluent 实体层；只有显式 variant=glass 才使用玻璃。卡片本身可含多个独立按钮，不整卡包成一个 button。">
      <div className="card-demo-grid">
        <Card
          variant="solid"
          eyebrow="新功能"
          title="把灵感留在潮汐里"
          description="从一段文字、一张图或一段录音开始，笔记会保持为普通的 Markdown。"
          footer={<DemoLabel>SOLID</DemoLabel>}
          actions={<Button size="sm" variant="accent">开始</Button>}
        />
        <Card
          variant="outline"
          eyebrow="组件契约"
          title="同一套决策，两个平台"
          description="属性名、状态、可访问性和 token 一一对应，实现彼此独立。"
          footer={<DemoLabel>OUTLINE</DemoLabel>}
          actions={<Button size="sm" variant="outline">查看规范</Button>}
        />
        <div className="card-demo-backdrop">
          <Card
            variant="glass"
            eyebrow="可选玻璃卡片"
            title="只在需要景深时"
            description="大面积正文与列表不应该铺玻璃。此变体用于登录页、低密度侧栏等小范围场景。"
            footer={<DemoLabel>GLASS · 显式</DemoLabel>}
            actions={<Button size="sm" variant="glass">预览</Button>}
          />
        </div>
      </div>
    </DemoCard>
  );
}

function ListDemo() {
  const [active, setActive] = useState("tide");
  const rows = [
    { id: "tide", title: "潮汐与霓虹", subtitle: "Nocturne Harbour · 03:42", initials: "潮" },
    { id: "fog", title: "雾中灯塔", subtitle: "Lumen Field · 04:08", initials: "雾" },
    { id: "after", title: "退潮之后", subtitle: "Lumen Field · 02:51", initials: "潮" },
  ];
  return (
    <DemoCard kicker="DISPLAY · 列表" title="List · ListItem" note="主内容区与尾部操作分离，避免嵌套按钮；active 当前项使用 aria-current。">
      <List aria-label="演示列表">
        {rows.map((row) => (
          <ListItem
            key={row.id}
            active={active === row.id}
            onActivate={() => setActive(row.id)}
            leading={<Avatar name={row.initials} size="sm" />}
            title={row.title}
            description={row.subtitle}
            trailing={<IconButton variant="subtle" size="sm" label={`更多：${row.title}`} icon={<Glyph name="more" size={17} />} />}
          />
        ))}
      </List>
    </DemoCard>
  );
}

function EmptyStateDemo() {
  return (
    <DemoCard kicker="DISPLAY · 空态" title="EmptyState" note="空态不是错误：给一个清楚的原因与下一步动作。">
      <EmptyState
        compact
        icon={<Glyph name="search" size={22} />}
        title="没有找到匹配的曲目"
        description="试试歌名的一部分，或清除筛选条件重新开始。"
        action={<Button variant="accent" size="sm">清除筛选</Button>}
        secondaryAction={<Button variant="subtle" size="sm">导入本地音乐</Button>}
      />
    </DemoCard>
  );
}

function LoadingDemo() {
  return (
    <DemoCard kicker="DISPLAY · 加载" title="Skeleton · Spinner" note="布局占位与局部旋转各有用途；减少动态时它们会静止，而不是消失。">
      <div className="demo-stack">
        <div className="skeleton-demo">
          <Skeleton shape="circle" width={44} height={44} />
          <div className="skeleton-demo__lines">
            <Skeleton width="42%" height={13} />
            <Skeleton lines={2} />
          </div>
        </div>
        <div className="skeleton-demo">
          <Skeleton shape="rect" height={80} />
        </div>
        <DemoRow className="demo-row--center">
          <Spinner size="xs" label="" /><Spinner size="sm" label="" /><Spinner size="md" label="" /><Spinner size="lg" label="" />
          <span className="demo-output">Spinner 也支持 role=status 的加载文案。</span>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

function GlassSurfaceDemo() {
  return (
    <DemoCard
      wide
      kicker="SURFACES · 光潮表面"
      title="GlassSurface"
      note="tone / elevation / radius / blur 四个维度组合；当 material=solid 或系统减少透明度时自动退化成实色。"
    >
      <div className="glass-surface-demo">
        <div className="glass-surface-demo__field" aria-hidden="true">
          <span /><span /><span />
        </div>
        <GlassSurface tone="neutral" elevation="md" radius="2xl" className="glass-sample glass-sample--neutral">
          <DemoLabel>neutral · md · 2xl</DemoLabel>
          <strong>内容在下面，</strong>
          <span>模糊与厚着色在上面。</span>
        </GlassSurface>
        <GlassSurface tone="accent" elevation="md" radius="2xl" className="glass-sample glass-sample--accent">
          <DemoLabel>accent · tint</DemoLabel>
          <strong>冷青是潮</strong>
          <span>用于当前与主方向。</span>
        </GlassSurface>
        <GlassSurface tone="lume" elevation="lg" radius="full" className="glass-sample glass-sample--lume">
          <DemoLabel>lume · pill</DemoLabel>
          <strong>暖琥珀是光</strong>
        </GlassSurface>
        <GlassSurface tone="danger" elevation="sm" radius="xl" className="glass-sample glass-sample--danger">
          <DemoLabel>danger · sm</DemoLabel>
          <strong>需要停下来的动作</strong>
        </GlassSurface>
      </div>
    </DemoCard>
  );
}
