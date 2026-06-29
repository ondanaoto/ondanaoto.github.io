import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BrowserRouter } from "react-router";
import LogPage from "../log";

function resetUrl() {
  window.history.replaceState(null, "", "/log/");
}

describe("LogPage share-link integration", () => {
  beforeEach(() => {
    resetUrl();
  });

  it("copy-link on a Math Physics quarter includes ?topic=math-physics", () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <BrowserRouter>
        <LogPage />
      </BrowserRouter>,
    );

    fireEvent.click(screen.getByRole("tab", { name: "Math Physics" }));

    const copyButtons = screen.getAllByRole("button", {
      name: /リンクをコピー/,
    });
    fireEvent.click(copyButtons[0]);

    expect(writeText).toHaveBeenCalled();
    const url = writeText.mock.calls[0][0] as string;
    expect(url).toMatch(/\?topic=math-physics/);
    expect(url).toMatch(/#2026-Summer$/);
  });

  it("clicking the Math Physics tab updates window.location.search", () => {
    render(
      <BrowserRouter>
        <LogPage />
      </BrowserRouter>,
    );
    fireEvent.click(screen.getByRole("tab", { name: "Math Physics" }));
    expect(window.location.search).toBe("?topic=math-physics");
  });

  it("copy-link on the default (math4x) topic does not include a topic query", () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <BrowserRouter>
        <LogPage />
      </BrowserRouter>,
    );

    const copyButtons = screen.getAllByRole("button", {
      name: /リンクをコピー/,
    });
    fireEvent.click(copyButtons[0]);

    expect(writeText).toHaveBeenCalled();
    const url = writeText.mock.calls[0][0] as string;
    expect(url).not.toMatch(/topic=/);
  });
});
