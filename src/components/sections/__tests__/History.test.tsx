import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import History from "../History";

describe("History", () => {
  it("renders the history heading and entries", () => {
    render(<History />);
    expect(screen.getByText("History")).toBeInTheDocument();
    expect(screen.getByText("早稲田大学")).toBeInTheDocument();
    expect(screen.getByText("東京大学")).toBeInTheDocument();
    expect(
      screen.getByText("オムロンサイニックエックス株式会社"),
    ).toBeInTheDocument();
  });
});
