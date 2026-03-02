import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Skills from "../Skills";

describe("Skills", () => {
  it("renders the skills heading and all skill badges", () => {
    render(<Skills />);
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("Lean")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Docker")).toBeInTheDocument();
  });
});
