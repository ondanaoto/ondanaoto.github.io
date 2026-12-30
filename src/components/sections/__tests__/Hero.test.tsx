import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Hero from "../Hero";

describe("Hero", () => {
  it("renders the name and a button for each section with their targets", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "恩田 直登",
    );
    const expected: [string, string][] = [
      ["プロフィール", "#profile"],
      ["好きな本", "#bookshelf"],
      ["価値観", "#values"],
      ["経歴", "#trajectory"],
      ["個人開発", "#projects"],
      ["研究実績", "#research"],
    ];
    expect(
      screen
        .getAllByRole("link")
        .map((a) => [a.textContent, a.getAttribute("href")]),
    ).toEqual(expected);
    expect(screen.queryByRole("link", { name: "Log" })).not.toBeInTheDocument();
  });
});
