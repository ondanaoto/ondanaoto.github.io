import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import About from "../About";

describe("About", () => {
  it("renders the profile and value headings in order", () => {
    render(<About />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "私について",
    );
    expect(screen.getByText("1996年9月20日")).toBeInTheDocument();
    const headings = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings).toEqual([
      "人生で大切にしていること",
      "仕事で大切にしていること",
      "望む社会",
      "興味",
    ]);
    expect(screen.getByText(/形式検証/)).toBeInTheDocument();
  });
});
