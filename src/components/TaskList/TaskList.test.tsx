import axe from "axe-core";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskList } from "./TaskList";

const tasks = [
  { id: "1", title: "First task", completed: false },
  { id: 2, title: "Second task", completed: true }
];

describe("TaskList", () => {
  it("renders titles and completion states in supplied order", () => {
    render(<TaskList tasks={tasks} onToggle={vi.fn()} />);

    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("button", { name: /First task/ })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: /Second task/ })).toHaveAttribute("aria-pressed", "true");
  });

  it("renders 100 tasks and a long title", () => {
    const manyTasks = Array.from({ length: 100 }, (_, index) => ({
      id: index,
      title: index === 99 ? "Long task title ".repeat(20) : `Task ${index}`,
      completed: false
    }));

    render(<TaskList tasks={manyTasks} onToggle={vi.fn()} />);
    expect(screen.getAllByRole("button")).toHaveLength(100);
  });

  it("renders the exact empty state without task controls", () => {
    render(<TaskList tasks={[]} onToggle={vi.fn()} />);
    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("reports one correct ID for pointer, Space, and Enter activations", async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    render(<TaskList tasks={tasks} onToggle={onToggle} />);

    await user.click(screen.getByRole("button", { name: /First task/ }));
    const second = screen.getByRole("button", { name: /Second task/ });
    second.focus();
    await user.keyboard(" ");
    await user.keyboard("{Enter}");

    expect(onToggle).toHaveBeenNthCalledWith(1, "1");
    expect(onToggle).toHaveBeenNthCalledWith(2, 2);
    expect(onToggle).toHaveBeenNthCalledWith(3, 2);
  });

  it("suppresses only same-task pointer repeats within 300 ms", () => {
    const onToggle = vi.fn();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-24T15:00:00"));
    render(<TaskList tasks={tasks} onToggle={onToggle} />);

    const first = screen.getByRole("button", { name: /First task/ });
    fireEvent.click(first, { detail: 1 });
    fireEvent.click(first, { detail: 1 });
    expect(onToggle).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(300);
    fireEvent.click(first, { detail: 1 });
    expect(onToggle).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });

  it("has no serious automated accessibility violations", async () => {
    const { container } = render(<TaskList tasks={tasks} onToggle={vi.fn()} />);
    const results = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] }
    });
    expect(results.violations).toEqual([]);
  }, 15000);
});
