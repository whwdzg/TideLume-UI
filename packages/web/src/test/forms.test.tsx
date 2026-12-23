import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Checkbox,
  NumberField,
  SearchField,
  Select,
  Slider,
  Switch,
  TextArea,
  TextField,
  TideLumeProvider,
} from "../index";

function ui(children: React.ReactNode) {
  return render(<TideLumeProvider defaultTheme="light">{children}</TideLumeProvider>);
}

describe("TextField & TextArea", () => {
  it("connects label, error, count and aria-invalid", async () => {
    const user = userEvent.setup();
    ui(
      <TextField
        label="笔记标题"
        description="最多 5 个字"
        error="标题太短"
        maxLength={5}
        showCount
      />,
    );
    const input = screen.getByLabelText(/笔记标题/);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("标题太短");
    expect(screen.getByRole("alert")).toHaveTextContent("标题太短");
    await user.type(input, "潮光");
    expect(screen.getByText("2/5")).toBeInTheDocument();
  });

  it("renders a labelled monospace textarea with live count", async () => {
    const user = userEvent.setup();
    ui(<TextArea label="源码" maxLength={20} showCount mono />);
    const area = screen.getByLabelText("源码");
    expect(area.tagName).toBe("TEXTAREA");
    await user.type(area, "abc");
    expect(screen.getByText("3/20")).toBeInTheDocument();
    expect(area).toHaveClass("tl-textarea__input--mono");
  });
});

describe("SearchField", () => {
  it("shows clear only with a value and resets before firing callbacks", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onClear = vi.fn();
    ui(<SearchField aria-label="搜索" onValueChange={onValueChange} onClear={onClear} />);
    const input = screen.getByRole("searchbox", { name: "搜索" });
    expect(screen.queryByRole("button", { name: "清除搜索" })).not.toBeInTheDocument();
    await user.type(input, "潮光");
    expect(onValueChange).toHaveBeenLastCalledWith("潮光");
    await user.click(screen.getByRole("button", { name: "清除搜索" }));
    expect(input).toHaveValue("");
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(onClear).toHaveBeenCalledOnce();
    expect(screen.queryByRole("button", { name: "清除搜索" })).not.toBeInTheDocument();
  });
});

describe("NumberField", () => {
  it("commits in-range values immediately and clamps only on blur", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    ui(<NumberField label="音量" defaultValue={50} min={0} max={100} step={5} onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: /音量/ });
    await user.clear(input);
    await user.type(input, "33");
    expect(onChange).toHaveBeenLastCalledWith(33);
    await user.clear(input);
    await user.type(input, "999");
    expect(onChange).toHaveBeenLastCalledWith(99);
    await user.tab();
    expect(onChange).toHaveBeenLastCalledWith(100);
    expect(input).toHaveValue("100");
  });

  it("steps with buttons and applies decimal precision", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    ui(<NumberField label="倍速" defaultValue={1} min={0.5} max={2} step={0.25} precision={2} suffix="×" onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: /倍速/ });
    expect(input).toHaveValue("1.00");
    await user.click(screen.getByRole("button", { name: "增加数值" }));
    expect(input).toHaveValue("1.25");
    expect(onChange).toHaveBeenLastCalledWith(1.25);
  });
});

describe("Switch & Checkbox", () => {
  it("toggles role=switch with uncontrolled state", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    ui(<Switch label="液态玻璃" description="高斯模糊 + 厚着色" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: /液态玻璃/ });
    expect(control).toHaveAttribute("aria-checked", "false");
    await user.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("supports mixed checkbox state and toggles to checked", async () => {
    const user = userEvent.setup();
    ui(<Checkbox label="全选" indeterminate />);
    const checkbox = screen.getByRole("checkbox", { name: "全选" });
    expect(checkbox).toHaveAttribute("aria-checked", "mixed");
    await user.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "true");
  });
});

describe("Slider", () => {
  it("emits value changes and commits after keyboard adjustments", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onCommit = vi.fn();
    ui(<Slider label="播放进度" defaultValue={25} showValue onChange={onChange} onCommit={onCommit} formatValue={(value) => `${value}%`} />);
    const slider = screen.getByRole("slider", { name: "播放进度" });
    expect(slider).toHaveAttribute("aria-valuetext", "25%");
    fireEvent.change(slider, { target: { value: "26" } });
    fireEvent.keyUp(slider, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith(26);
    expect(onCommit).toHaveBeenLastCalledWith(26);
    expect(screen.getByText("26%")).toBeInTheDocument();
  });

  it("paints buffered and value progress with CSS variables", () => {
    ui(<Slider aria-label="缓冲播放" defaultValue={40} buffered={75} />);
    const slider = screen.getByRole("slider", { name: "缓冲播放" });
    expect(slider.style.getPropertyValue("--tl-slider-progress")).toBe("40%");
    expect(slider.style.getPropertyValue("--tl-slider-buffered")).toBe("75%");
  });
});

describe("Select", () => {
  it("opens a listbox, selects an option and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    ui(
      <Select
        ariaLabel="音质"
        defaultValue="mp3"
        onChange={onChange}
        options={[
          { value: "mp3", label: "标准 MP3" },
          { value: "flac", label: "无损 FLAC", description: "本地文件" },
        ]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "音质" });
    expect(trigger).toHaveAttribute("aria-haspopup", "listbox");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const listbox = screen.getByRole("listbox", { name: "音质" });
    expect(listbox).toHaveClass("tl-glass");
    await user.click(screen.getByRole("option", { name: /无损 FLAC/ }));
    expect(onChange).toHaveBeenCalledWith("flac");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(trigger).toHaveTextContent("无损 FLAC");
  });

  it("supports keyboard navigation with arrows and Enter", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    ui(
      <Select
        ariaLabel="倍速"
        onChange={onChange}
        options={[
          { value: "1", label: "1.0×" },
          { value: "1.25", label: "1.25×" },
          { value: "1.5", label: "1.5×" },
        ]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "倍速" });
    trigger.focus();
    await user.keyboard("{ArrowDown}");
    const first = await screen.findByRole("option", { name: "1.0×" });
    await waitFor(() => expect(first).toHaveFocus());
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("option", { name: "1.25×" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onChange).toHaveBeenCalledWith("1.25");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  });
});

describe("native change helper", () => {
  it("accepts direct range input events (for media engines)", () => {
    const onChange = vi.fn();
    ui(<Slider aria-label="直接设置" defaultValue={0} onChange={onChange} />);
    fireEvent.change(screen.getByRole("slider", { name: "直接设置" }), { target: { value: "72" } });
    expect(onChange).toHaveBeenCalledWith(72);
  });
});
