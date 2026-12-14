import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Trajectory from "../Trajectory";

describe("Trajectory", () => {
  it("renders the section label and organization entries", () => {
    render(<Trajectory />);
    expect(screen.getByText("Trajectory")).toBeInTheDocument();
    expect(screen.getByText("早稲田大学")).toBeInTheDocument();
    expect(screen.getByText("東京大学")).toBeInTheDocument();
    expect(
      screen.getByText("オムロンサイニックエックス株式会社"),
    ).toBeInTheDocument();
  });
});
