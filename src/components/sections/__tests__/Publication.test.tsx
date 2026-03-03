import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Publication from "../Publication";

describe("Publication", () => {
  it("renders the publication heading and venue links", () => {
    render(<Publication />);
    expect(screen.getByText("Publications")).toBeInTheDocument();
    expect(screen.getByText("SLACS2024")).toBeInTheDocument();
    expect(screen.getByText("AITP2024")).toBeInTheDocument();
  });
});
