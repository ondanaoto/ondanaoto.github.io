import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Publication from "../Publication";

describe("Publication", () => {
  it("renders the publication heading and entries", () => {
    render(<Publication />);
    expect(
      screen.getByText(
        "Past Publications, Lectures, and Poster Sessions",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("SLACS2024")).toBeInTheDocument();
    expect(screen.getByText("AITP2024")).toBeInTheDocument();
  });
});
