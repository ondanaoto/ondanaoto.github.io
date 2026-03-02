import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Introduction from "../Introduction";

describe("Introduction", () => {
  it("renders name and social links", () => {
    render(<Introduction />);
    expect(screen.getByText("Naoto Onda")).toBeInTheDocument();
    expect(screen.getByText("Developer")).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByText("X")).toBeInTheDocument();
    expect(screen.getByText("YouTube")).toBeInTheDocument();
  });
});
