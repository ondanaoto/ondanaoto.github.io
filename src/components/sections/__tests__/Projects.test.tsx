import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Projects from "../Projects";

const shownPage = (dialog: HTMLElement) =>
  dialog.querySelector<HTMLElement>(
    ".retro-pager-track > :not([aria-hidden])",
  )!;

describe("Projects", () => {
  it("renders a compact card per project", () => {
    render(<Projects />);
    expect(
      screen.getByRole("heading", { level: 2, name: "個人開発" }),
    ).toBeInTheDocument();
    const list = screen.getByRole("list", { name: "個人開発の作品" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    expect(
      within(list).getByRole("button", { name: /Math4X/ }),
    ).toBeInTheDocument();
    expect(
      within(list).getByRole("button", { name: /parapara/ }),
    ).toBeInTheDocument();
    expect(
      within(list).getByRole("button", { name: /HIIT Timer/ }),
    ).toBeInTheDocument();
    expect(screen.queryByText("学び")).not.toBeInTheDocument();
  });

  it("opens the detail dialog on card click and closes on backdrop click", () => {
    render(<Projects />);
    fireEvent.click(screen.getByRole("button", { name: /Math4X/ }));

    const dialog = screen.getByRole("dialog", { name: "Math4X" });
    expect(dialog).toHaveAttribute("open");
    const page = shownPage(dialog);
    expect(within(page).getByText("目的")).toBeInTheDocument();
    expect(within(page).getByText("こだわり")).toBeInTheDocument();
    expect(within(page).getByText("学び")).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: /サイトを開く/ }),
    ).toHaveAttribute("href", "https://math4x.com/");

    fireEvent.click(within(page).getByText("目的"));
    expect(dialog).toHaveAttribute("open");

    fireEvent.click(dialog);
    expect(dialog).not.toHaveAttribute("open");
  });

  it("pages through the projects with ‹ › and the arrow keys, stopping at the ends", () => {
    render(<Projects />);
    fireEvent.click(screen.getByRole("button", { name: /Math4X/ }));
    const dialog = screen.getByRole("dialog", { name: "Math4X" });
    const pages = [...dialog.querySelectorAll(".retro-pager-track > *")];
    expect(pages).toHaveLength(3);
    expect(pages.filter((p) => p.hasAttribute("inert"))).toHaveLength(2);
    const prev = within(dialog).getByRole("button", { name: "前の作品" });
    const next = within(dialog).getByRole("button", { name: "次の作品" });
    expect(prev).toHaveAttribute("aria-disabled", "true");

    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName("parapara");
    expect(
      within(dialog).getByRole("link", { name: /サイトを開く/ }),
    ).toHaveAttribute("href", "https://parapara-six.vercel.app");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(dialog).toHaveAccessibleName("HIIT Timer");
    expect(next).toHaveAttribute("aria-disabled", "true");
    expect(within(shownPage(dialog)).queryByText("学び")).toBeNull();
    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName("HIIT Timer");

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    fireEvent.click(prev);
    expect(dialog).toHaveAccessibleName("Math4X");
  });

  it("closes with the close button", () => {
    render(<Projects />);
    fireEvent.click(screen.getByRole("button", { name: /parapara/ }));
    const dialog = screen.getByRole("dialog", { name: "parapara" });
    fireEvent.click(within(dialog).getByRole("button", { name: "閉じる" }));
    expect(dialog).not.toHaveAttribute("open");
  });

  it("closes with the macOS-style dot in the title bar", () => {
    render(<Projects />);
    fireEvent.click(screen.getByRole("button", { name: /Math4X/ }));
    const dialog = screen.getByRole("dialog", { name: "Math4X" });
    fireEvent.click(dialog.querySelector(".dot-close")!);
    expect(dialog).not.toHaveAttribute("open");
  });

  it("has carousel controls", () => {
    render(<Projects />);
    expect(screen.getByRole("button", { name: "前へ" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "次へ" })).toBeInTheDocument();
  });
});
