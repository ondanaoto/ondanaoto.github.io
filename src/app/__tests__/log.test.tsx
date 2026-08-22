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

  it("copy-link on an Input quarter includes ?topic=input", () => {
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

    fireEvent.click(screen.getByRole("tab", { name: "Input" }));

    const copyButtons = screen.getAllByRole("button", {
      name: /リンクをコピー/,
    });
    fireEvent.click(copyButtons[0]);

    expect(writeText).toHaveBeenCalled();
    const url = writeText.mock.calls[0][0] as string;
    expect(url).toMatch(/\?topic=input/);
    expect(url).toMatch(/#2026-Summer$/);
  });

  it("clicking the Input tab updates window.location.search", () => {
    render(
      <BrowserRouter>
        <LogPage />
      </BrowserRouter>,
    );
    fireEvent.click(screen.getByRole("tab", { name: "Input" }));
    expect(window.location.search).toBe("?topic=input");
  });

  it("copy-link on the default (output) topic does not include a topic query", () => {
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
