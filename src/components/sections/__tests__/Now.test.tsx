import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Now from "../Now";

describe("Now", () => {
  it("renders the profile rows", () => {
    render(<Now />);
    const labels = screen.getAllByRole("term").map((t) => t.textContent);
    expect(labels).toEqual(["会社", "役職", "概要"]);
    expect(
      screen.getByText("オムロンサイニックエックス株式会社"),
    ).toBeInTheDocument();
  });

  it("renders each value heading in order", () => {
    render(<Now />);
    const headings = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings).toEqual([
      "開発で大切にしていること",
      "ユーザーインタビューで大切にしていること",
    ]);
  });

  it("renders nested points under their parent item", () => {
    render(<Now />);
    const parent = screen.getByText("ルールベースでの品質チェック");
    expect(parent).toHaveTextContent("ORMによる自動コード生成");
  });
});
