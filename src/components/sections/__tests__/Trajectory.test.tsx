import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Trajectory from "../Trajectory";

describe("Trajectory", () => {
  it("lists the entries as cards, newest first", () => {
    render(<Trajectory />);
    expect(
      screen.getByRole("heading", { level: 2, name: "経歴" }),
    ).toBeInTheDocument();
    const list = screen.getByRole("list", { name: "経歴" });
    const orgs = within(list)
      .getAllByRole("button")
      .map((b) => b.textContent);
    expect(orgs[0]).toBe("オムロンサイニックエックス株式会社");
    expect(orgs[1]).toBe("フリーランス");
    expect(orgs.at(-1)).toBe("早稲田大学基幹理工学部数学科");
    expect(within(list).getAllByText("現職")).toHaveLength(1);
  });

  it("shows the current role in the detail dialog of the current job", () => {
    render(<Trajectory />);
    fireEvent.click(
      screen.getByRole("button", {
        name: "オムロンサイニックエックス株式会社",
      }),
    );
    const dialog = screen.getByRole("dialog", {
      name: "オムロンサイニックエックス株式会社",
    });
    expect(dialog).toHaveAttribute("open");
    const labels = within(dialog)
      .getAllByRole("term")
      .map((t) => t.textContent);
    expect(labels).toEqual(["役職", "概要"]);
    const headings = within(dialog)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings).toEqual([
      "開発で大切にしていること",
      "ユーザーインタビューで大切にしていること",
    ]);
    expect(
      within(dialog).getByText("ルールベースでの品質チェック"),
    ).toHaveTextContent("ORMによる自動コード生成");

    fireEvent.click(within(dialog).getByRole("button", { name: "閉じる" }));
    expect(dialog).not.toHaveAttribute("open");
  });

  it("does not show the current role for past entries", () => {
    render(<Trajectory />);
    fireEvent.click(
      screen.getByRole("button", { name: "インタープリズム株式会社" }),
    );
    const dialog = screen.getByRole("dialog", {
      name: "インタープリズム株式会社",
    });
    expect(within(dialog).queryByRole("term")).not.toBeInTheDocument();
    expect(within(dialog).getByText(/Java/)).toBeInTheDocument();
  });

  it("has carousel controls", () => {
    render(<Trajectory />);
    expect(screen.getByRole("button", { name: "前へ" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "次へ" })).toBeInTheDocument();
  });

  it("draws a timeline with one segment per entry, the current job active", () => {
    render(<Trajectory />);
    const timeline = screen.getByRole("group", { name: "経歴の年表" });
    const segments = within(timeline).getAllByRole("button");
    expect(segments).toHaveLength(5);
    expect(segments[0]).toHaveAccessibleName(
      "オムロンサイニックエックス株式会社 2024.08~",
    );
    expect(segments[0]).toHaveAttribute("aria-current", "true");
    expect(segments[0]).toHaveStyle({ borderLeftWidth: "0px" });
    expect(segments[1].style.borderLeftWidth).toBe("");
    expect(timeline.querySelector(".timeline-cursor")).not.toBeNull();
    segments
      .slice(1)
      .forEach((s) => expect(s).not.toHaveAttribute("aria-current"));
  });
});
