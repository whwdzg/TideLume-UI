import { useRef, useState } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Alert,
  Button,
  Dialog,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  MenuSeparator,
  Popover,
  TideLumeProvider,
  Tooltip,
  useToast,
} from "../index";

function ui(children: React.ReactNode) {
  return render(<TideLumeProvider defaultTheme="light">{children}</TideLumeProvider>);
}

describe("Dialog", () => {
  it("opens as a labelled modal, closes on Escape and restores trigger focus", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button onClick={() => setOpen(true)}>打开设置</Button>
          <Dialog
            open={open}
            onOpenChange={setOpen}
            title="重命名笔记"
            description="输入新的显示名称。"
            footer={<Button onClick={() => setOpen(false)}>完成</Button>}
          >
            <input aria-label="名称" />
          </Dialog>
        </>
      );
    }
    ui(<Harness />);
    const trigger = screen.getByRole("button", { name: "打开设置" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "重命名笔记" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveClass("tl-glass", "tl-dialog");
    expect(dialog).toHaveAccessibleDescription("输入新的显示名称。");
    await waitFor(() => expect(screen.getByRole("button", { name: "关闭" })).toHaveFocus());
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("cannot be dismissed while dismissible=false and honours initial focus", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    function Harness() {
      const confirmRef = useRef<HTMLButtonElement>(null);
      return (
        <Dialog
          open
          dismissible={false}
          onOpenChange={onOpenChange}
          title="正在导出"
          initialFocusRef={confirmRef}
          footer={<Button ref={confirmRef}>知道了</Button>}
        >
          <p>请稍候</p>
        </Dialog>
      );
    }
    ui(<Harness />);
    await waitFor(() => expect(screen.getByRole("button", { name: "知道了" })).toHaveFocus());
    await user.keyboard("{Escape}");
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "关闭" })).not.toBeInTheDocument();
  });
});

describe("Drawer", () => {
  it("renders a modal side sheet and closes from its close button", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [open, setOpen] = useState(true);
      return (
        <Drawer open={open} onOpenChange={setOpen} title="播放队列" eyebrow="Queue" side="right" size="lg">
          <button type="button">队列项</button>
        </Drawer>
      );
    }
    ui(<Harness />);
    const drawer = screen.getByRole("dialog", { name: "播放队列" });
    expect(drawer).toHaveClass("tl-drawer", "tl-glass");
    expect(drawer).toHaveAttribute("data-size", "lg");
    expect(drawer.parentElement).toHaveAttribute("data-side", "right");
    await user.click(screen.getByRole("button", { name: "关闭" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

describe("Popover", () => {
  it("auto-focuses content and dismisses on outside press or Escape", async () => {
    const user = userEvent.setup();
    ui(
      <Popover trigger={<Button>快捷设置</Button>} ariaLabel="快捷设置面板">
        <button type="button">第一个动作</button>
        <button type="button">第二个动作</button>
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "快捷设置" });
    await user.click(trigger);
    const popover = screen.getByRole("dialog", { name: "快捷设置面板" });
    expect(popover).toHaveClass("tl-glass", "tl-popover");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => expect(screen.getByRole("button", { name: "第一个动作" })).toHaveFocus());
    await user.click(document.body);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await user.click(trigger);
    await screen.findByRole("dialog", { name: "快捷设置面板" });
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

describe("Menu", () => {
  it("supports roving focus, item selection and returning focus to trigger", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    const onDelete = vi.fn();
    ui(
      <Menu trigger={<IconButton label="笔记操作" icon={<span>⋯</span>} />} ariaLabel="笔记操作">
        <MenuItem icon={<span>R</span>} onSelect={onRename}>重命名</MenuItem>
        <MenuItem icon={<span>E</span>} disabled>导出</MenuItem>
        <MenuSeparator />
        <MenuItem danger onSelect={onDelete}>删除笔记</MenuItem>
      </Menu>,
    );
    const trigger = screen.getByRole("button", { name: "笔记操作" });
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    await user.click(trigger);
    const menu = screen.getByRole("menu", { name: "笔记操作" });
    expect(menu).toHaveClass("tl-glass", "tl-menu");
    const rename = screen.getByRole("menuitem", { name: /重命名/ });
    await waitFor(() => expect(rename).toHaveFocus());
    await user.keyboard("{ArrowDown}");
    const remove = screen.getByRole("menuitem", { name: "删除笔记" });
    expect(remove).toHaveFocus();
    await user.click(remove);
    expect(onDelete).toHaveBeenCalledOnce();
    expect(onRename).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });
});

describe("Tooltip", () => {
  it("shows on hover, wires aria-describedby and hides again", async () => {
    const user = userEvent.setup();
    ui(
      <Tooltip content="从当前播放位置继续" delay={0} closeDelay={0}>
        <IconButton label="继续播放" icon={<span>▶</span>} />
      </Tooltip>,
    );
    const button = screen.getByRole("button", { name: "继续播放" });
    await user.hover(button);
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveTextContent("从当前播放位置继续");
    expect(tooltip).toHaveClass("tl-glass", "tl-tooltip");
    expect(button).toHaveAttribute("aria-describedby", tooltip.id);
    await user.unhover(button);
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
    expect(button).not.toHaveAttribute("aria-describedby");
  });
});

describe("Toast & Alert", () => {
  function ToastHarness({ onAction }: { onAction: () => void }) {
    const { toast } = useToast();
    return (
      <Button
        onClick={() =>
          toast({
            title: "已复制链接",
            description: "链接在 10 分钟内有效。",
            tone: "success",
            duration: 0,
            action: { label: "打开", onClick: onAction },
          })
        }
      >
        复制
      </Button>
    );
  }

  it("creates glass toasts with actions and live-region semantics", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    ui(<ToastHarness onAction={onAction} />);
    await user.click(screen.getByRole("button", { name: "复制" }));
    const region = screen.getByRole("region", { name: "通知" });
    expect(region).toHaveAttribute("aria-live", "polite");
    const toast = screen.getByRole("status");
    expect(toast).toHaveClass("tl-glass", "tl-toast");
    expect(toast).toHaveTextContent("已复制链接");
    await user.click(screen.getByRole("button", { name: "打开" }));
    expect(onAction).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("status")).not.toBeInTheDocument());
  });

  it("assigns status/alert roles to inline Alerts", () => {
    ui(
      <>
        <Alert tone="info" title="同步完成">已更新 3 个条目</Alert>
        <Alert tone="danger" title="同步失败">请检查网络</Alert>
      </>,
    );
    expect(screen.getByRole("status")).toHaveTextContent("同步完成");
    expect(screen.getByRole("alert")).toHaveTextContent("同步失败");
  });
});
