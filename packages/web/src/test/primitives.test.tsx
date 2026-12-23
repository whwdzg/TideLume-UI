import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Avatar,
  Badge,
  Button,
  Chip,
  FloatingBar,
  FloatingBarDivider,
  IconButton,
  ProgressBar,
  SegmentedControl,
  SwatchPicker,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  TideLumeProvider,
} from "../index";

function ui(children: React.ReactNode) {
  return render(<TideLumeProvider defaultTheme="light">{children}</TideLumeProvider>);
}

describe("Button", () => {
  it("renders glass accent variants and forwards clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    ui(<Button variant="accent" onClick={onClick}>保存更改</Button>);
    const button = screen.getByRole("button", { name: "保存更改" });
    expect(button).toHaveClass("tl-button", "tl-button--accent", "tl-glass");
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is disabled and busy while loading", () => {
    ui(<Button loading loadingLabel="正在保存">保存</Button>);
    const button = screen.getByRole("button", { name: /保存/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveClass("tl-button--loading");
  });

  it("leaves ghost variants on the solid Fluent layer", () => {
    ui(<Button variant="subtle">取消</Button>);
    expect(screen.getByRole("button", { name: "取消" })).not.toHaveClass("tl-glass");
  });
});

describe("IconButton", () => {
  it("exposes its label and toggle state", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    ui(<IconButton label="显示歌词" icon={<span>L</span>} pressed onClick={onClick} />);
    const button = screen.getByRole("button", { name: "显示歌词" });
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveClass("tl-icon-button", "tl-glass", "tl-icon-button--pressed");
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe("SegmentedControl", () => {
  it("selects by click and moves selection with arrow keys", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    ui(
      <SegmentedControl
        ariaLabel="主题"
        defaultValue="light"
        options={[
          { value: "light", label: "浅色" },
          { value: "dark", label: "深色" },
          { value: "system", label: "系统", disabled: true },
        ]}
        onChange={onChange}
      />,
    );
    expect(screen.getByRole("radiogroup", { name: "主题" })).toHaveClass("tl-glass");
    const light = screen.getByRole("radio", { name: "浅色" });
    const dark = screen.getByRole("radio", { name: "深色" });
    expect(light).toHaveAttribute("aria-checked", "true");
    await user.click(dark);
    expect(dark).toHaveAttribute("aria-checked", "true");
    expect(onChange).toHaveBeenLastCalledWith("dark");
    await user.keyboard("{ArrowRight}");
    expect(light).toHaveFocus();
    expect(light).toHaveAttribute("aria-checked", "true");
    expect(onChange).toHaveBeenLastCalledWith("light");
    expect(screen.getByRole("radio", { name: "系统" })).toBeDisabled();
  });
});

describe("Tabs", () => {
  it("wires tabs to panels and supports roving selection", async () => {
    const user = userEvent.setup();
    ui(
      <Tabs defaultValue="appearance" variant="pill">
        <TabList aria-label="设置分类">
          <Tab value="appearance">外观</Tab>
          <Tab value="playback">播放</Tab>
          <Tab value="about">关于</Tab>
        </TabList>
        <TabPanel value="appearance">外观面板</TabPanel>
        <TabPanel value="playback">播放面板</TabPanel>
        <TabPanel value="about">关于面板</TabPanel>
      </Tabs>,
    );
    const appearance = screen.getByRole("tab", { name: "外观" });
    const playback = screen.getByRole("tab", { name: "播放" });
    expect(appearance).toHaveAttribute("aria-selected", "true");
    expect(appearance).toHaveAttribute("aria-controls");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("外观面板");
    appearance.focus();
    await user.keyboard("{ArrowRight}");
    expect(playback).toHaveFocus();
    expect(playback).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("播放面板");
    expect(screen.getByRole("tablist")).toHaveClass("tl-glass");
  });
});

describe("FloatingBar", () => {
  it("acts as a labelled toolbar with arrow-key roving", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    ui(
      <FloatingBar label="画布工具" leading={<span>选择 2 项</span>} trailing={<button type="button">更多</button>}>
        <IconButton label="撤销" icon={<span>↶</span>} onClick={onClick} />
        <FloatingBarDivider />
        <IconButton label="重做" icon={<span>↷</span>} />
      </FloatingBar>,
    );
    const bar = screen.getByRole("toolbar", { name: "画布工具" });
    expect(bar).toHaveClass("tl-glass", "tl-floating-bar");
    expect(screen.getByRole("separator")).toBeInTheDocument();
    const undo = screen.getByRole("button", { name: "撤销" });
    undo.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "重做" })).toHaveFocus();
  });
});

describe("display primitives", () => {
  it("renders Badge and Avatar with explicit tone/state semantics", () => {
    ui(
      <>
        <Badge tone="success" dot>已同步</Badge>
        <Avatar name="潮光 UI" size="lg" status="online" />
      </>,
    );
    expect(screen.getByText("已同步")).toHaveAttribute("data-tone", "success");
    expect(screen.getByRole("img", { name: "潮光 UI" })).toHaveClass("tl-avatar--lg");
    expect(screen.getByText("在线")).toBeInTheDocument();
  });

  it("supports removable, toggleable Chips", async () => {
    const user = userEvent.setup();
    const onSelectedChange = vi.fn();
    const onRemove = vi.fn();
    ui(<Chip defaultSelected onSelectedChange={onSelectedChange} onRemove={onRemove}>无损音质</Chip>);
    const chip = screen.getByRole("button", { name: "无损音质" });
    expect(chip).toHaveAttribute("aria-pressed", "true");
    await user.click(chip);
    expect(onSelectedChange).toHaveBeenCalledWith(false);
    await user.click(screen.getByRole("button", { name: "移除" }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("exposes determinate and indeterminate ProgressBars", () => {
    const { rerender } = ui(<ProgressBar value={40} label="音量" showValue />);
    const bar = screen.getByRole("progressbar", { name: "音量" });
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    rerender(
      <TideLumeProvider defaultTheme="light">
        <ProgressBar indeterminate aria-label="正在索引" />
      </TideLumeProvider>,
    );
    expect(screen.getByRole("progressbar", { name: "正在索引" })).not.toHaveAttribute("aria-valuenow");
  });

  it("lets SwatchPicker users choose colors with arrow keys", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    ui(
      <SwatchPicker
        ariaLabel="画笔颜色"
        options={[
          { value: "tide", label: "潮青", color: "#0D6776" },
          { value: "lume", label: "暖光", color: "#FFCB4D" },
        ]}
        onChange={onChange}
      />,
    );
    const tide = screen.getByRole("radio", { name: "潮青" });
    const lume = screen.getByRole("radio", { name: "暖光" });
    expect(tide).toHaveAttribute("aria-checked", "true");
    tide.focus();
    await user.keyboard("{ArrowRight}");
    expect(lume).toHaveFocus();
    expect(lume).toHaveAttribute("aria-checked", "true");
    expect(onChange).toHaveBeenCalledWith("lume");
  });
});
