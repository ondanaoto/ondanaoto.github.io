import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Projects from "../Projects";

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
    expect(within(dialog).getByText("目的")).toBeInTheDocument();
    expect(within(dialog).getByText("こだわり")).toBeInTheDocument();
    expect(within(dialog).getByText("学び")).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: /サイトを開く/ }),
    ).toHaveAttribute("href", "https://math4x.com/");

    fireEvent.click(within(dialog).getByText("目的"));
    expect(dialog).toHaveAttribute("open");

    fireEvent.click(dialog);
    expect(dialog).not.toHaveAttribute("open");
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
