import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import History from "../History";

describe("History", () => {
  it("renders the history heading and entries", () => {
    render(<History />);
    expect(screen.getByText("Personal History")).toBeInTheDocument();
    expect(screen.getByText("Waseda University")).toBeInTheDocument();
    expect(screen.getByText("The University of Tokyo")).toBeInTheDocument();
    expect(
      screen.getByText("OMRON SINIC X Corporation"),
    ).toBeInTheDocument();
  });
});
