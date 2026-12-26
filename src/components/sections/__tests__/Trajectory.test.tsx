import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Trajectory from "../Trajectory";

describe("Trajectory", () => {
  it("renders the section label and organization entries", () => {
    render(<Trajectory />);
    expect(screen.getByText("経歴")).toBeInTheDocument();
    expect(
      screen.getByText("早稲田大学基幹理工学部数学科"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("東京大学大学院数理科学研究科"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("オムロンサイニックエックス株式会社"),
    ).toBeInTheDocument();
  });
});
