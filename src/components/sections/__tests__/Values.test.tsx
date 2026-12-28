import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Values from "../Values";

describe("Values", () => {
  it("renders each value group in order with its points", () => {
    render(<Values />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "大切にしたいこと",
    );
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual([
      "人生で大切にしていること",
      "仕事で大切にしていること",
      "望む社会",
    ]);
    const life = headings[0].closest("section")!;
    expect(within(life).getByText("心理的安全性")).toBeInTheDocument();
    const society = headings[2].closest("section")!;
    expect(
      within(society).getByText("各人の主観的幸福が満たされること"),
    ).toBeInTheDocument();
  });
});
