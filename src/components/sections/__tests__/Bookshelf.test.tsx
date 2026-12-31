import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import bookshelf from "@/content/bookshelf.json";
import type { Bookshelf as BookshelfData, ShelfBook } from "@/types/content";
import Bookshelf from "../Bookshelf";

const geek = "ギーク思考 圧倒的な結果を出す型破りな思考法";
const obi =
  "シリコンバレー流「スタートアップ1日目のスピードを保ち、大人数の力を束ね、正しく進む方法」。なるほど、これは真似したい。";

const { books } = bookshelf as BookshelfData;
const [first, second] = books;
const last = books[books.length - 1];
const label = (b: ShelfBook) =>
  b.subtitle ? `${b.title} ${b.subtitle}` : b.title;

const cover = () =>
  within(screen.getByRole("list", { name: "好きな本" })).getByRole("button", {
    name: geek,
  });

const shownPage = (dialog: HTMLElement) =>
  dialog.querySelector<HTMLElement>(
    ".retro-pager-track > :not([aria-hidden])",
  )!;

const PAGE_PX = 400;

function openPager(name = label(first)) {
  render(<Bookshelf />);
  fireEvent.click(screen.getByRole("button", { name }));
  const dialog = screen.getByRole("dialog");
  const view = dialog.querySelector<HTMLElement>(".retro-pager-view")!;
  const track = dialog.querySelector<HTMLElement>(".retro-pager-track")!;
  Object.defineProperty(view, "clientWidth", { value: PAGE_PX });
  return { dialog, view, track };
}

describe("Bookshelf", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("lines up the covers as buttons on the shelf", () => {
    render(<Bookshelf />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "好きな本",
    );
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

  it("holds the lift and the bubble back while the shelf scrolls, then shows both on the cover under the mouse", () => {
    vi.useFakeTimers();
    render(<Bookshelf />);
    const shelfList = screen.getByRole("list", { name: "好きな本" });
    let hovered: Element | null = cover();
    const matches = Element.prototype.matches;
    vi.spyOn(Element.prototype, "matches").mockImplementation(function (
      this: Element,
      selector: string,
    ) {
      if (selector === ":hover") return this === hovered;
      return matches.call(this, selector);
    });
    const settle = () =>
      act(() => {
        vi.advanceTimersByTime(150);
      });

    fireEvent.pointerOver(cover(), { pointerType: "mouse" });
    expect(screen.getByRole("tooltip")).toHaveTextContent(obi);
    fireEvent.scroll(shelfList);
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(shelfList).toHaveAttribute("data-scrolling");

    hovered = within(shelfList).getAllByRole("button")[0];
    fireEvent.pointerOver(hovered, { pointerType: "mouse" });
    act(() => {
      vi.advanceTimersByTime(100);
    });
    fireEvent.scroll(shelfList);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
    settle();
    expect(shelfList).not.toHaveAttribute("data-scrolling");
    expect(screen.getByRole("tooltip")).toHaveTextContent(first.obi!);

    hovered = null;
    fireEvent.scroll(shelfList);
    settle();
    expect(screen.queryByRole("tooltip")).toBeNull();

    hovered = cover();
    fireEvent.pointerOver(cover(), { pointerType: "touch" });
    fireEvent.scroll(shelfList);
    settle();
    expect(screen.queryByRole("tooltip")).toBeNull();
    vi.restoreAllMocks();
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
    expect(within(page).queryByText(/広告/)).toBeNull();
    expect(within(page).getByText(obi)).toHaveClass("book-obi");
  });

  it("shows every book on the shelf", () => {
    render(<Bookshelf />);
    expect(
      within(screen.getByRole("list", { name: "好きな本" })).getAllByRole(
        "button",
      ),
    ).toHaveLength(books.length);
  });

  it("names the series after the publisher", () => {
    render(<Bookshelf />);
    fireEvent.click(screen.getByRole("button", { name: "ドーパミン中毒" }));
    const dialog = screen.getByRole("dialog", { name: "ドーパミン中毒" });
    expect(
      within(dialog).getByText("新潮社（新潮新書）, 2022"),
    ).toBeInTheDocument();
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
    fireEvent.click(screen.getByRole("button", { name: "ドーパミン中毒" }));
    const dialog = screen.getByRole("dialog", { name: "ドーパミン中毒" });
    const pages = [...dialog.querySelectorAll(".retro-pager-track > *")];
    expect(pages).toHaveLength(books.length);
    const hidden = pages.filter((p) => p.hasAttribute("inert"));
    expect(hidden).toHaveLength(books.length - 1);
    expect(hidden.every((p) => p.getAttribute("aria-hidden") === "true")).toBe(
      true,
    );
    expect(shownPage(dialog)).toHaveTextContent(
      "ドーパミン中毒アンナ・レンブケ",
    );
    expect(dialog.querySelector("[aria-live]")).toHaveTextContent(
      "ドーパミン中毒",
    );
  });

  it("turns one page per ‹ › click or arrow key and stops at the ends", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    const { dialog, track } = openPager();
    const prev = within(dialog).getByRole("button", { name: "前の本" });
    const next = within(dialog).getByRole("button", { name: "次の本" });
    expect(dialog).toHaveAccessibleName(first.title);
    expect(track.style.transform).toBe("translateX(calc(0% + 0px))");
    expect(track.style.transition).toBe("none");
    expect(prev).toHaveAttribute("aria-disabled", "true");

    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName(second.title);
    expect(track.style.transform).toBe("translateX(calc(-100% + 0px))");
    expect(track.style.transition).toMatch(/^transform 220ms /);
    expect(dialog.querySelector("[aria-live]")).toHaveTextContent(
      label(second),
    );
    expect(prev).toHaveAttribute("aria-disabled", "false");

    expect(fireEvent.keyDown(next, { key: "ArrowLeft" })).toBe(false);
    expect(dialog).toHaveAccessibleName(first.title);
    fireEvent.click(prev);
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(dialog).toHaveAccessibleName(first.title);
    fireEvent.keyDown(dialog, { key: "ArrowRight", metaKey: true });
    expect(dialog).toHaveAccessibleName(first.title);
  });

  it("stops at the last book too", () => {
    const { dialog } = openPager(label(last));
    const next = within(dialog).getByRole("button", { name: "次の本" });
    expect(next).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName(last.title);
  });

  it("follows a finger sideways and turns once it has gone far enough", () => {
    vi.useFakeTimers();
    const { dialog, view, track } = openPager();
    const drag = (dx: number, dy = 0) => {
      fireEvent.touchStart(view, { touches: [{ clientX: 300, clientY: 300 }] });
      fireEvent.touchMove(view, {
        touches: [{ clientX: 300 + dx, clientY: 300 + dy }],
      });
      return () => fireEvent.touchEnd(view, { changedTouches: [] });
    };

    let lift = drag(-20);
    expect(track.style.transform).toBe("translateX(calc(0% + -20px))");
    lift();
    expect(dialog).toHaveAccessibleName(first.title);
    expect(track.style.transform).toBe("translateX(calc(0% + 0px))");

    lift = drag(30);
    expect(track.style.transform).toBe("translateX(calc(0% + 9px))");
    lift();
    expect(dialog).toHaveAccessibleName(first.title);

    drag(-80)();
    expect(dialog).toHaveAccessibleName(second.title);
    drag(70)();
    expect(dialog).toHaveAccessibleName(first.title);

    lift = drag(-30, -100);
    expect(track.style.transform).toBe("translateX(calc(0% + 0px))");
    lift();
    expect(dialog).toHaveAccessibleName(first.title);
  });

  describe("swiped up or down", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    const swipe = (target: HTMLElement, dy: number, dx = 0) => {
      fireEvent.touchStart(target, {
        touches: [{ clientX: 200, clientY: 300 }],
      });
      const passed = fireEvent.touchMove(target, {
        touches: [{ clientX: 200 + dx, clientY: 300 + dy }],
      });
      return {
        passed,
        lift: () => fireEvent.touchEnd(target, { changedTouches: [] }),
      };
    };
    const scrolls = (page: HTMLElement, scrollTop: number) => {
      for (const [key, value] of Object.entries({
        scrollHeight: 900,
        clientHeight: 500,
        scrollTop,
      }))
        Object.defineProperty(page, key, { value, configurable: true });
    };

    it("follows the finger and springs back after a short swipe", () => {
      const { dialog, view } = openPager();
      const { passed, lift } = swipe(view, 100);
      expect(passed).toBe(false);
      expect(dialog).toHaveAttribute("data-swipe", "drag");
      expect(dialog.style.getPropertyValue("--swipe-y")).toBe("100px");
      expect(Number(dialog.style.getPropertyValue("--swipe-fade"))).toBeCloseTo(
        100 / (768 * 0.5),
      );
      lift();
      expect(dialog).toHaveAttribute("open");
      expect(dialog).not.toHaveAttribute("data-swipe");
      expect(dialog.style.getPropertyValue("--swipe-y")).toBe("");
    });

    it("closes once it has gone far enough, down or up", () => {
      let { dialog, view } = openPager();
      swipe(view, 200).lift();
      expect(dialog).not.toHaveAttribute("open");
      expect(dialog).not.toHaveAttribute("data-swipe");
      cleanup();

      ({ dialog, view } = openPager());
      swipe(view, -200).lift();
      expect(dialog).not.toHaveAttribute("open");
    });

    it("closes on a quick flick", () => {
      const { dialog, view } = openPager();
      fireEvent.touchStart(view, { touches: [{ clientX: 200, clientY: 300 }] });
      vi.advanceTimersByTime(40);
      fireEvent.touchMove(view, { touches: [{ clientX: 200, clientY: 360 }] });
      fireEvent.touchEnd(view, { changedTouches: [] });
      expect(dialog).not.toHaveAttribute("open");
    });

    it("leaves a sideways swipe to the pages", () => {
      const { dialog, view } = openPager();
      const { passed, lift } = swipe(view, 30, -200);
      expect(passed).toBe(true);
      expect(dialog).not.toHaveAttribute("data-swipe");
      lift();
      expect(dialog).toHaveAttribute("open");
      expect(dialog).toHaveAccessibleName(second.title);
    });

    it("scrolls a page that overflows, and closes only past its top or bottom", () => {
      let { dialog } = openPager();
      let page = shownPage(dialog);
      scrolls(page, 200);
      for (const dy of [200, -200]) {
        const { passed, lift } = swipe(page, dy);
        expect(passed).toBe(true);
        lift();
        expect(dialog).toHaveAttribute("open");
      }

      scrolls(page, 0);
      let { passed, lift } = swipe(page, -200);
      expect(passed).toBe(true);
      lift();
      expect(dialog).toHaveAttribute("open");
      swipe(page, 200).lift();
      expect(dialog).not.toHaveAttribute("open");
      cleanup();

      ({ dialog } = openPager());
      page = shownPage(dialog);
      scrolls(page, 400);
      ({ passed, lift } = swipe(page, 200));
      expect(passed).toBe(true);
      lift();
      expect(dialog).toHaveAttribute("open");
      swipe(page, -200).lift();
      expect(dialog).not.toHaveAttribute("open");
    });

    it("holds the browser's own scrolling back from the first pixel, as iOS reports every pixel", () => {
      const { dialog, view } = openPager();
      const nudge = (target: HTMLElement, steps: number[]) => {
        fireEvent.touchStart(target, {
          touches: [{ clientX: 200, clientY: 300 }],
        });
        const passed = steps.map((dy) =>
          fireEvent.touchMove(target, {
            touches: [{ clientX: 200, clientY: 300 + dy }],
          }),
        );
        fireEvent.touchEnd(target, { changedTouches: [] });
        return passed;
      };

      expect(nudge(view, [2, 5, 9])).toEqual([false, false, false]);
      expect(nudge(view, [-2, -5, -9])).toEqual([false, false, false]);

      const page = shownPage(dialog);
      scrolls(page, 200);
      expect(nudge(page, [2, 5, 9])).toEqual([true, true, true]);
      scrolls(page, 0);
      expect(nudge(page, [-2, -5, -9])).toEqual([true, true, true]);
      expect(nudge(page, [2, 5])).toEqual([false, false]);
      expect(dialog).toHaveAttribute("open");
    });

    it("closes from the title bar too", () => {
      const { dialog } = openPager();
      const close = within(dialog).getByRole("button", { name: "閉じる" });
      swipe(close.parentElement!, 200).lift();
      expect(dialog).not.toHaveAttribute("open");
    });
  });

  describe("with a trackpad", () => {
    it("turns as soon as a two-finger swipe has gone far enough, once per swipe", () => {
      vi.useFakeTimers();
      const { dialog, view, track } = openPager();
      const wheel = (deltaX: number, deltaY = 0) => {
        const passed = fireEvent.wheel(view, { deltaX, deltaY });
        act(() => {
          vi.advanceTimersByTime(16);
        });
        return passed;
      };

      expect(wheel(2, 30)).toBe(true);
      expect(wheel(20)).toBe(false);
      expect(track.style.transform).toBe("translateX(calc(0% + -20px))");
      wheel(20);
      expect(dialog).toHaveAccessibleName(first.title);
      wheel(20);
      expect(dialog).toHaveAccessibleName(second.title);
      for (const d of [30, 24, 18, 12, 8, 5, 3, 2, 1]) wheel(d);
      expect(dialog).toHaveAccessibleName(second.title);

      act(() => {
        vi.advanceTimersByTime(200);
      });
      wheel(-20);
      expect(track.style.transform).toBe("translateX(calc(-100% + 20px))");
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(dialog).toHaveAccessibleName(second.title);
      expect(track.style.transform).toBe("translateX(calc(-100% + 0px))");

      for (const d of [-30, -30, -30]) wheel(d);
      expect(dialog).toHaveAccessibleName(first.title);
    });
  });

  it("states the Amazon Associates disclosure under the shelf", () => {
    render(<Bookshelf />);
    expect(
      screen.getByText(
        "Amazonのアソシエイトとして、恩田直登は適格販売により収入を得ています。",
      ),
    ).toBeInTheDocument();
  });
});
