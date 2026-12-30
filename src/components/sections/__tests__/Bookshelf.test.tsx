import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Bookshelf from "../Bookshelf";

const geek = "ギーク思考 圧倒的な結果を出す型破りな思考法";
const obi =
  "シリコンバレー流「スタートアップ1日目のスピードを保ち、大人数の力を束ね、正しく進む方法」。なるほど、これは真似したい。";

const cover = () =>
  within(screen.getByRole("list", { name: "本棚" })).getByRole("button", {
    name: geek,
  });

describe("Bookshelf", () => {
  it("lines up the covers as buttons on the shelf", () => {
    render(<Bookshelf />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("本棚");
    expect(cover().querySelector("img")).toHaveAttribute(
      "src",
      "/books/9784296118977.jpg",
    );
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("shows the obi comment in a bubble while a mouse is over the cover", () => {
    render(<Bookshelf />);
    fireEvent.pointerOver(cover(), { pointerType: "mouse" });
    expect(screen.getByRole("tooltip")).toHaveTextContent(obi);
    expect(cover()).toHaveAccessibleDescription(obi);
    fireEvent.pointerOut(cover(), { pointerType: "mouse" });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("shows no bubble for a touch, which goes straight to the dialog", () => {
    render(<Bookshelf />);
    fireEvent.pointerOver(cover(), { pointerType: "touch" });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("shows the bubble when the cover is reached from the keyboard", () => {
    render(<Bookshelf />);
    act(() => cover().focus());
    expect(screen.getByRole("tooltip")).toHaveTextContent(obi);
    act(() => cover().blur());
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("opens the details, the tagged Amazon link and the obi on click", () => {
    render(<Bookshelf />);
    fireEvent.pointerOver(cover(), { pointerType: "mouse" });
    fireEvent.click(cover());
    expect(screen.queryByRole("tooltip")).toBeNull();
    const dialog = screen.getByRole("dialog", { name: "ギーク思考" });
    expect(dialog).toHaveAttribute("open");
    expect(
      within(dialog).getByText("圧倒的な結果を出す型破りな思考法", {
        selector: "p",
      }),
    ).toBeInTheDocument();
    const byline = within(dialog).getByText(
      "アンドリュー・マカフィー（小川敏子訳）",
    ).parentElement!;
    expect(byline).toHaveTextContent(
      "アンドリュー・マカフィー（小川敏子訳）日本経済新聞出版, 2025",
    );
    const amazon = within(dialog).getByRole("link", { name: "Amazonで見る ↗" });
    expect(amazon).toHaveAttribute(
      "href",
      "https://www.amazon.co.jp/dp/4296118978?tag=ondanaoto-22",
    );
    expect(amazon).toHaveAttribute("rel", "sponsored noopener noreferrer");
    const ad = within(dialog).getByText("（広告）");
    expect(ad.previousElementSibling).toBe(amazon);
    expect(ad).not.toHaveClass("text-mute");
    expect(within(dialog).getByText(obi)).toHaveClass("book-obi");
  });

  it("shows every book on the shelf", () => {
    render(<Bookshelf />);
    expect(
      within(screen.getByRole("list", { name: "本棚" })).getAllByRole("button"),
    ).toHaveLength(11);
  });

  it("shows no bubble and no obi for a book without a comment yet", () => {
    render(<Bookshelf />);
    const info = screen.getByRole("button", { name: "情報理論" });
    fireEvent.pointerOver(info, { pointerType: "mouse" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(info).not.toHaveAttribute("aria-describedby");
    fireEvent.click(info);
    const dialog = screen.getByRole("dialog", { name: "情報理論" });
    expect(dialog.querySelector(".book-obi")).toBeNull();
    expect(
      within(dialog).getByText("筑摩書房（ちくま学芸文庫）, 2011")
        .parentElement!,
    ).toHaveTextContent("甘利俊一筑摩書房（ちくま学芸文庫）, 2011");
  });

  it("credits a supervising translator as 監訳", () => {
    render(<Bookshelf />);
    fireEvent.click(
      screen.getByRole("button", {
        name: "GIVE & TAKE 「与える人」こそ成功する時代",
      }),
    );
    const dialog = screen.getByRole("dialog", { name: "GIVE & TAKE" });
    expect(
      within(dialog).getByText("アダム・グラント（楠木建監訳）"),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("三笠書房, 2014")).toBeInTheDocument();
  });

  it("states the Amazon Associates disclosure under the shelf", () => {
    render(<Bookshelf />);
    expect(
      screen.getByText(
        "Amazonのアソシエイトとして、Naoto Ondaは適格販売により収入を得ています。",
      ),
    ).toBeInTheDocument();
  });
});
