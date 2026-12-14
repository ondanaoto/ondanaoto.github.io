import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Research from "../Research";

describe("Research", () => {
  it("renders the section label and venue links", () => {
    render(<Research />);
    expect(screen.getByText("Research")).toBeInTheDocument();
    expect(screen.getByText("SLACS2024")).toBeInTheDocument();
    expect(screen.getByText("AITP2024")).toBeInTheDocument();
  });
});
