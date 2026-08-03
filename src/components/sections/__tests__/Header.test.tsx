import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, it, expect } from "vitest";
import { Header } from "../Header";

describe("Header", () => {
  it("renders the name", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByText("恩田 直登")).toBeInTheDocument();
  });
});
