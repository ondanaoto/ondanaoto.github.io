import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Disclosure } from "../atoms";

function resetUrl() {
  window.history.replaceState(null, "", window.location.pathname);
}

describe("Disclosure", () => {
  beforeEach(() => {
    resetUrl();
  });

  it("starts closed and hides the body", () => {
    render(
      <Disclosure label="Q1">
        <div>body</div>
      </Disclosure>,
    );
    expect(screen.getByRole("button", { name: /Q1/ })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getByText("body")).not.toBeVisible();
  });

  it("opens on toggle click and reveals the body", () => {
    render(
      <Disclosure label="Q1">
        <div>body</div>
      </Disclosure>,
    );
    const toggle = screen.getByRole("button", { name: /Q1/ });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("body")).toBeVisible();
  });

  it("writes #hashId to the URL on toggle when hashId is provided", () => {
    render(
      <Disclosure hashId="q1" label="Q1">
        <div>body</div>
      </Disclosure>,
    );
    fireEvent.click(screen.getByRole("button", { name: /Q1/ }));
    expect(window.location.hash).toBe("#q1");
  });

  it("renders alwaysVisible content even while the body is hidden", () => {
    render(
      <Disclosure label="Q1" alwaysVisible={<div>goal</div>}>
        <div>body</div>
      </Disclosure>,
    );
    expect(screen.getByText("goal")).toBeVisible();
    expect(screen.getByText("body")).not.toBeVisible();
  });

  it("auto-opens on mount when the URL hash matches its own hashId", () => {
    window.location.hash = "#q1";
    render(
      <Disclosure hashId="q1" label="Q1">
        <div>body</div>
      </Disclosure>,
    );
    expect(screen.getByRole("button", { name: /Q1/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("auto-opens when the URL hash matches a descendant element id", () => {
    window.location.hash = "#child";
    render(
      <Disclosure hashId="parent" label="Q1">
        <div id="child">nested</div>
      </Disclosure>,
    );
    expect(screen.getByRole("button", { name: /Q1/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("hides the toggle button and body but keeps copy-link when hideToggle is true", () => {
    render(
      <Disclosure hashId="q1" hideToggle label="Q1">
        <div>body</div>
      </Disclosure>,
    );
    expect(
      screen.queryByRole("button", { name: /Q1/ }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("body")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /リンクをコピー/ }),
    ).toBeInTheDocument();
  });

  it("copies the block URL to clipboard via the copy button", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <Disclosure hashId="q1" label="Q1">
        <div>body</div>
      </Disclosure>,
    );
    fireEvent.click(screen.getByRole("button", { name: /リンクをコピー/ }));

    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("#q1"));
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /コピーしました/ }),
      ).toBeInTheDocument(),
    );
  });

  it("preserves the current query string (e.g. ?topic=math-physics) in the copied URL", () => {
    window.history.replaceState(null, "", "/log/?topic=math-physics");
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <Disclosure hashId="2026-Summer" label="2026 Summer">
        <div>body</div>
      </Disclosure>,
    );
    fireEvent.click(screen.getByRole("button", { name: /リンクをコピー/ }));

    expect(writeText).toHaveBeenCalledWith(
      expect.stringMatching(/\?topic=math-physics#2026-Summer$/),
    );
  });

  it("still preserves the query string after toggling the disclosure", () => {
    window.history.replaceState(null, "", "/log/?topic=math-physics");
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <Disclosure hashId="2026-Summer" label="2026 Summer">
        <div>body</div>
      </Disclosure>,
    );
    fireEvent.click(screen.getByRole("button", { name: /2026 Summer/ }));
    fireEvent.click(screen.getByRole("button", { name: /リンクをコピー/ }));

    expect(writeText).toHaveBeenCalledWith(
      expect.stringMatching(/\?topic=math-physics#2026-Summer$/),
    );
  });
});
