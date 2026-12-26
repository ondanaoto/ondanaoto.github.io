import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Now from "../Now";

describe("Now", () => {
  it("renders each subsection heading in order", () => {
    render(<Now />);
    const headings = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings).toEqual([
      "概要",
      "開発体制の構築",
      "ユーザーインタビュー",
    ]);
  });

  it("renders the labelled points list", () => {
    render(<Now />);
    expect(screen.getAllByText("こだわり")).toHaveLength(2);
    expect(
      screen.getByText("機能を足しすぎず、シンプルさを保つ。"),
    ).toBeInTheDocument();
  });

  it("renders nested points under their parent item", () => {
    render(<Now />);
    const parent = screen.getByText("ルールベースでの品質チェック");
    expect(parent).toHaveTextContent("ORMによる自動コード生成");
  });
});
