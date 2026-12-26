import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Footer from "../Footer";

describe("Footer", () => {
  it("renders contact links inside a footer landmark", () => {
    render(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveAttribute("id", "contact");
    expect(screen.getByRole("link", { name: "X(@sugakuyaro)" })).toBeVisible();
    expect(screen.getByRole("link", { name: "GitHub" })).toBeVisible();
  });
});
