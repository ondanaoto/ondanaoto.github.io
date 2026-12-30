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

const shownPage = (dialog: HTMLElement) =>
  dialog.querySelector<HTMLElement>(".book-pager > :not([aria-hidden])")!;

const PAGE_PX = 400;

function fakePager(dialog: HTMLElement) {
  const track = dialog.querySelector<HTMLElement>(".book-pager")!;
  const max = (track.children.length - 1) * PAGE_PX;
  Object.defineProperty(track, "clientWidth", { value: PAGE_PX });
  const scrollTo = (left: number) => {
    track.scrollLeft = Math.min(max, Math.max(0, left));
    fireEvent.scroll(track);
  };
  track.scrollBy = ((options: ScrollToOptions) =>
    scrollTo(track.scrollLeft + (options.left ?? 0))) as typeof track.scrollBy;
  return { track, scrollTo };
}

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
    const page = shownPage(dialog);
    expect(
      within(page).getByText("圧倒的な結果を出す型破りな思考法", {
        selector: "p",
      }),
    ).toBeInTheDocument();
    const byline = within(page).getByText("（小川敏子訳）").closest("p")!;
    expect(byline).toHaveTextContent(
      "アンドリュー・マカフィー（小川敏子訳）日本経済新聞出版, 2025",
    );
    const amazon = within(page).getByRole("link", { name: "Amazonで見る ↗" });
    expect(amazon).toHaveAttribute(
      "href",
      "https://www.amazon.co.jp/dp/4296118978?tag=ondanaoto-22",
    );
    expect(amazon).toHaveAttribute("rel", "sponsored noopener noreferrer");
    const ad = within(page).getByText("（広告）");
    expect(ad.previousElementSibling).toBe(amazon);
    expect(ad).not.toHaveClass("text-mute");
    expect(within(page).getByText(obi)).toHaveClass("book-obi");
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
    expect(shownPage(dialog).querySelector(".book-obi")).toBeNull();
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
    const credit = within(dialog).getByText("（楠木建監訳）");
    expect(credit).toHaveClass("whitespace-nowrap");
    expect(credit.parentElement).toHaveTextContent(
      /^アダム・グラント（楠木建監訳）$/,
    );
    expect(within(dialog).getByText("三笠書房, 2014")).toBeInTheDocument();
  });

  it("lays every book in a pager in the dialog and shows only the chosen one", () => {
    render(<Bookshelf />);
    fireEvent.click(screen.getByRole("button", { name: "情報理論" }));
    const dialog = screen.getByRole("dialog", { name: "情報理論" });
    const pages = [...dialog.querySelectorAll(".book-pager > *")];
    expect(pages).toHaveLength(11);
    const hidden = pages.filter((p) => p.hasAttribute("inert"));
    expect(hidden).toHaveLength(10);
    expect(hidden.every((p) => p.getAttribute("aria-hidden") === "true")).toBe(
      true,
    );
    expect(shownPage(dialog)).toHaveTextContent("情報理論甘利俊一");
    expect(dialog.querySelector("[aria-live]")).toHaveTextContent("情報理論");
  });

  it("scrolls the pager one book at a time and stops at the ends", () => {
    render(<Bookshelf />);
    fireEvent.click(cover());
    const dialog = screen.getByRole("dialog");
    const { track, scrollTo } = fakePager(dialog);
    const prev = within(dialog).getByRole("button", { name: "前の本" });
    const next = within(dialog).getByRole("button", { name: "次の本" });
    expect(dialog).toHaveAccessibleName("ギーク思考");
    expect(prev).toHaveAttribute("aria-disabled", "true");
    expect(next).toHaveAttribute("aria-disabled", "false");

    fireEvent.click(next);
    expect(track.scrollLeft).toBe(PAGE_PX);
    expect(dialog).toHaveAccessibleName("GIVE & TAKE");
    expect(dialog.querySelector("[aria-live]")).toHaveTextContent(
      "GIVE & TAKE 「与える人」こそ成功する時代",
    );
    expect(prev).toHaveAttribute("aria-disabled", "false");

    expect(fireEvent.keyDown(next, { key: "ArrowLeft" })).toBe(false);
    expect(dialog).toHaveAccessibleName("ギーク思考");
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(dialog).toHaveAccessibleName("ギーク思考");
    fireEvent.keyDown(dialog, { key: "ArrowRight", metaKey: true });
    expect(dialog).toHaveAccessibleName("ギーク思考");

    scrollTo(10 * PAGE_PX);
    expect(dialog).toHaveAccessibleName("岩田さん");
    expect(next).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName("岩田さん");

    scrollTo(3.4 * PAGE_PX);
    expect(dialog).toHaveAccessibleName("世界一流エンジニアの思考法");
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
