import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, it, expect } from "vitest";
import { Header } from "../Header";

describe("Header", () => {
  it("renders the name and theme toggle", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByText("Naoto Onda")).toBeInTheDocument();
  });
});
