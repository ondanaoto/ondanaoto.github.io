import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GoalList } from "../atoms";

describe("GoalList", () => {
  it("renders string goals as plain text without score/history", () => {
    render(<GoalList items={["シンプルな目標"]} />);
    expect(screen.getByText("シンプルな目標")).toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders score bar for object goals with a score", () => {
    render(
      <GoalList
        items={[{ text: "スコア付き目標", score: 40, note: "補足" }]}
      />,
    );
    expect(screen.getByText("スコア付き目標")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "40",
    );
    expect(screen.getByText("補足")).toBeInTheDocument();
  });

  it("does not render the history toggle when history is absent or empty", () => {
    render(
      <GoalList
        items={[
          { text: "履歴なし", score: 10 },
          { text: "空履歴", score: 20, history: [] },
        ]}
      />,
    );
    expect(screen.queryByRole("button", { name: /修正履歴/ })).toBeNull();
  });

  it("renders a collapsed 修正履歴 (N) toggle when history is present", () => {
    render(
      <GoalList
        items={[
          {
            text: "動画5本を投稿する",
            score: 20,
            history: [{ text: "動画3本を投稿する", note: "月中で引き上げ" }],
          },
        ]}
      />,
    );
    const toggle = screen.getByRole("button", { name: /修正履歴 \(1\)/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("動画3本を投稿する")).not.toBeInTheDocument();
  });

  it("reveals history entries with strike-through text and note on toggle", () => {
    render(
      <GoalList
        items={[
          {
            text: "動画5本を投稿する",
            history: [
              { text: "動画3本を投稿する", note: "月中で引き上げ" },
              { text: "動画4本を投稿する" },
            ],
          },
        ]}
      />,
    );
    const toggle = screen.getByRole("button", { name: /修正履歴 \(2\)/ });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("動画3本を投稿する")).toBeVisible();
    expect(screen.getByText("動画4本を投稿する")).toBeVisible();
    expect(screen.getByText("月中で引き上げ")).toBeVisible();
  });
});
