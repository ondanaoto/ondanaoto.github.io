import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Bookshelf from "../Bookshelf";

vi.mock("@/content/bookshelf.json", () => ({
  default: {
    amazonTag: "",
    books: [
      {
        isbn: "9783540653998",
        title: "Algebraic Number Theory",
        author: "Jürgen Neukirch",
        publisher: "Springer",
        year: 1999,
        obi: "類体論まで一気に。",
        cover: "/books/9783540653998.jpg",
      },
      {
        isbn: "9780387902449",
        title: "Algebraic Geometry",
        author: "Robin Hartshorne",
        publisher: "Springer",
        year: 1977,
        cover: "/books/9780387902449.jpg",
      },
    ],
  },
}));

const button = () =>
  screen.getByRole("button", { name: "Algebraic Number Theory" });
const cover = () => button().querySelector("img");

describe("Bookshelf with a saved cover and no tracking ID", () => {
  it("swaps the drawn cover for the saved image once it loads", () => {
    render(<Bookshelf />);
    const img = cover()!;
    expect(img).toHaveAttribute("src", "/books/9783540653998.jpg");
    expect(img).toHaveClass("opacity-0");
    expect(within(button()).getByText("Jürgen Neukirch")).toBeInTheDocument();
    fireEvent.load(img);
    expect(img).not.toHaveClass("opacity-0");
    expect(within(button()).queryByText("Jürgen Neukirch")).toBeNull();
  });

  it("keeps the drawn cover when the image fails", () => {
    render(<Bookshelf />);
    fireEvent.error(cover()!);
    expect(cover()).toBeNull();
    expect(within(button()).getByText("Jürgen Neukirch")).toBeInTheDocument();
  });

  it("links Amazon without a tag, ad mark or disclosure", () => {
    render(<Bookshelf />);
    expect(screen.queryByText(/アソシエイト/)).toBeNull();
    fireEvent.click(button());
    const dialog = screen.getByRole("dialog", {
      name: "Algebraic Number Theory",
    });
    expect(
      within(dialog).getByRole("link", { name: "Amazonで見る ↗" }),
    ).toHaveAttribute("href", "https://www.amazon.co.jp/dp/3540653996");
    expect(within(dialog).queryByText(/広告/)).toBeNull();
    expect(within(dialog).getByText("Springer, 1999")).toBeInTheDocument();
  });

  it("shows no bubble and no obi for a book without a comment yet", () => {
    render(<Bookshelf />);
    const plain = screen.getByRole("button", { name: "Algebraic Geometry" });
    fireEvent.pointerOver(plain, { pointerType: "mouse" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(plain).not.toHaveAttribute("aria-describedby");
    fireEvent.click(plain);
    const dialog = screen.getByRole("dialog", { name: "Algebraic Geometry" });
    const page = dialog.querySelector<HTMLElement>(
      ".retro-pager-track > :not([aria-hidden])",
    )!;
    expect(page).toHaveTextContent("Robin Hartshorne");
    expect(page.querySelector(".book-obi")).toBeNull();
  });
});
