import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Trajectory from "../Trajectory";

const shownPage = (dialog: HTMLElement) =>
  dialog.querySelector<HTMLElement>(
    ".retro-pager-track > :not([aria-hidden])",
  )!;

describe("Trajectory", () => {
  it("lists the entries as cards, newest first", () => {
    render(<Trajectory />);
    expect(
      screen.getByRole("heading", { level: 2, name: "経歴" }),
    ).toBeInTheDocument();
    const list = screen.getByRole("list", { name: "経歴" });
    const orgs = within(list)
      .getAllByRole("button")
      .map((b) => b.textContent);
    expect(orgs[0]).toBe("オムロンサイニックエックス株式会社");
    expect(orgs[1]).toBe("フリーランス");
    expect(orgs.at(-1)).toBe("早稲田大学基幹理工学部数学科");
    expect(within(list).getAllByText("現職")).toHaveLength(1);
  });

  it("splits the current job's dialog into its roles, newest first", () => {
    render(<Trajectory />);
    fireEvent.click(
      screen.getByRole("button", {
        name: "オムロンサイニックエックス株式会社",
      }),
    );
    const dialog = screen.getByRole("dialog", {
      name: "オムロンサイニックエックス株式会社",
    });
    expect(dialog).toHaveAttribute("open");
    const roles = within(dialog).getAllByRole("heading", { level: 3 });
    expect(roles.map((h) => h.textContent)).toEqual([
      "実験記録システムの開発",
      "自動定理証明システムの研究開発",
    ]);
    expect(within(dialog).getByText("2026.04~ / FDE")).toBeInTheDocument();
    expect(
      within(dialog).getByText("2024.08~2026.03 / SWE・PM"),
    ).toBeInTheDocument();

    expect(
      within(dialog).getByText(/^生命科学の実験を行うフィジカルAI/),
    ).toBeVisible();

    const fde = roles[0].closest("section")!;
    const valuesToggle = within(fde).getByRole("button", {
      name: "心がけていること",
    });
    expect(valuesToggle).toHaveAttribute("aria-expanded", "false");
    const values = document.getElementById(
      valuesToggle.getAttribute("aria-controls")!,
    )!;
    expect(
      within(values)
        .getAllByRole("heading", { level: 4, hidden: true })
        .map((h) => h.textContent),
    ).toEqual(["開発", "ユーザーインタビュー"]);
    expect(
      within(values).getByText("ルールベースでの品質チェック"),
    ).toHaveTextContent("ORMによる自動コード生成");

    const swe = roles[1].closest("section")!;
    const relatedToggle = within(swe).getByRole("button", {
      name: "関連する研究実績（3件）",
    });
    expect(relatedToggle).toHaveAttribute("aria-expanded", "false");
    const related = document.getElementById(
      relatedToggle.getAttribute("aria-controls")!,
    )!;
    expect(
      within(related).getByRole("link", { name: "NLP2025", hidden: true }),
    ).toHaveAttribute("href", expect.stringContaining("llm-jp.github.io"));
    expect(
      within(related).queryByRole("link", { name: "AITP2024", hidden: true }),
    ).not.toBeInTheDocument();
    expect(within(related).getAllByRole("link", { hidden: true })).toHaveLength(
      3,
    );

    fireEvent.click(relatedToggle);
    expect(relatedToggle).toHaveAttribute("aria-expanded", "true");
    expect(related.closest(".retro-disclosure")).toHaveAttribute("data-open");
    fireEvent.click(relatedToggle);
    expect(relatedToggle).toHaveAttribute("aria-expanded", "false");

    const close = within(dialog).getAllByRole("button", { name: "閉じる" });
    expect(close).toHaveLength(1);
    expect(close[0]).toHaveClass("dot-close");
    fireEvent.click(close[0]);
    expect(dialog).not.toHaveAttribute("open");
  });

  it("lists the parallel freelance jobs with their role, papers and links", () => {
    render(<Trajectory />);
    fireEvent.click(screen.getByRole("button", { name: "フリーランス" }));
    const dialog = screen.getByRole("dialog", { name: "フリーランス" });
    const jobs = within(dialog).getAllByRole("heading", { level: 3 });
    expect(jobs.map((h) => h.textContent)).toEqual([
      "自動定理証明の研究開発",
      "システム開発",
      "Lean4の宣伝活動",
    ]);
    expect(within(shownPage(dialog)).getByText("SWE・PM")).toBeInTheDocument();
    expect(within(shownPage(dialog)).getByText("SWE")).toBeInTheDocument();

    const research = jobs[0].closest("section")!;
    expect(
      within(research).getByRole("heading", {
        level: 4,
        name: "関連する研究実績",
      }),
    ).toBeVisible();
    expect(
      within(research).getByRole("link", { name: "AITP2024" }),
    ).toBeVisible();
    expect(
      within(dialog).queryByRole("button", { expanded: false }),
    ).toBeNull();

    expect(
      within(jobs[1].closest("section")!).getByRole("link", {
        name: "Math4X を開く ↗",
      }),
    ).toHaveAttribute("href", "https://math4x.com/");

    const lean = jobs[2].closest("section")!;
    expect(
      within(lean).getByRole("link", { name: "入門動画を見る ↗" }),
    ).toHaveAttribute("href", "https://youtu.be/5wV8qS66piQ");
  });

  it("shows the main experience of a role openly", () => {
    render(<Trajectory />);
    fireEvent.click(
      screen.getByRole("button", { name: "インタープリズム株式会社" }),
    );
    const dialog = screen.getByRole("dialog", {
      name: "インタープリズム株式会社",
    });
    expect(within(dialog).getByRole("heading", { level: 3 })).toHaveTextContent(
      "顧客情報管理サービスの改修",
    );
    expect(
      within(dialog).getByText("バックエンドエンジニア（SIer）"),
    ).toBeInTheDocument();
    const highlights = within(dialog).getByRole("heading", {
      level: 4,
      name: "主な経験",
    });
    expect(
      within(highlights.closest("section")!).getAllByRole("listitem"),
    ).toHaveLength(2);
    expect(
      within(dialog).queryByRole("button", { expanded: false }),
    ).toBeNull();
  });

  it("pages through the entries with ‹ › and the arrow keys, stopping at the ends", () => {
    render(<Trajectory />);
    fireEvent.click(
      screen.getByRole("button", {
        name: "オムロンサイニックエックス株式会社",
      }),
    );
    const dialog = screen.getByRole("dialog", {
      name: "オムロンサイニックエックス株式会社",
    });
    const pages = [...dialog.querySelectorAll(".retro-pager-track > *")];
    expect(pages).toHaveLength(5);
    expect(pages.filter((p) => p.hasAttribute("inert"))).toHaveLength(4);
    const prev = within(dialog).getByRole("button", { name: "前の経歴" });
    const next = within(dialog).getByRole("button", { name: "次の経歴" });
    expect(prev).toHaveAttribute("aria-disabled", "true");

    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName("フリーランス");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(dialog).toHaveAccessibleName("インタープリズム株式会社");
    fireEvent.click(next);
    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName("早稲田大学基幹理工学部数学科");
    expect(next).toHaveAttribute("aria-disabled", "true");
    expect(
      within(shownPage(dialog)).getByText("主に読んでいた本"),
    ).toBeInTheDocument();
    fireEvent.click(next);
    expect(dialog).toHaveAccessibleName("早稲田大学基幹理工学部数学科");

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(dialog).toHaveAccessibleName("東京大学大学院数理科学研究科");
  });

  it("rules off each role only when an entry has more than one", () => {
    render(<Trajectory />);
    fireEvent.click(
      screen.getByRole("button", {
        name: "オムロンサイニックエックス株式会社",
      }),
    );
    let dialog = screen.getByRole("dialog", {
      name: "オムロンサイニックエックス株式会社",
    });
    for (const h of within(dialog).getAllByRole("heading", { level: 3 })) {
      expect(h.closest("section")).toHaveClass("border-l-2");
    }
    fireEvent.click(within(dialog).getByRole("button", { name: "閉じる" }));

    fireEvent.click(
      screen.getByRole("button", { name: "インタープリズム株式会社" }),
    );
    dialog = screen.getByRole("dialog", { name: "インタープリズム株式会社" });
    const role = within(dialog).getByRole("heading", {
      level: 3,
      name: "顧客情報管理サービスの改修",
    });
    expect(role.closest("section")).not.toHaveClass("border-l-2");
  });

  it("shows the description and the books read for entries without roles", () => {
    render(<Trajectory />);
    fireEvent.click(
      screen.getByRole("button", { name: "東京大学大学院数理科学研究科" }),
    );
    const dialog = screen.getByRole("dialog", {
      name: "東京大学大学院数理科学研究科",
    });
    expect(
      within(dialog).getByText(
        "数論幾何学と概均質ベクトル空間の研究に従事。修士号を取得。",
      ),
    ).toBeVisible();
    const books = within(dialog).getByRole("heading", { level: 3 });
    expect(books).toHaveTextContent("主に読んでいた本");
    expect(
      within(books.closest("section")!)
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual([
      "Lei Fu, Etale Cohomology Theory, Revised Edition, Nankai Tracts in Mathematics 14, World Scientific, 2015.",
      "木村達雄『概均質ベクトル空間』岩波書店, 1998.",
    ]);
    expect(
      within(dialog).queryByRole("button", { expanded: false }),
    ).toBeNull();
  });

  it("has carousel controls", () => {
    render(<Trajectory />);
    expect(screen.getByRole("button", { name: "前へ" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "次へ" })).toBeInTheDocument();
  });

  it("draws a timeline with one segment per entry, the current job active", () => {
    render(<Trajectory />);
    const timeline = screen.getByRole("group", { name: "経歴の年表" });
    const segments = within(timeline).getAllByRole("button");
    expect(segments).toHaveLength(5);
    expect(segments[0]).toHaveAccessibleName(
      "オムロンサイニックエックス株式会社 2024.08~",
    );
    expect(segments[0]).toHaveAttribute("aria-current", "true");
    expect(segments[0]).toHaveStyle({ borderLeftWidth: "0px" });
    expect(segments[1].style.borderLeftWidth).toBe("");
    expect(timeline.querySelector(".timeline-cursor")).not.toBeNull();
    segments
      .slice(1)
      .forEach((s) => expect(s).not.toHaveAttribute("aria-current"));
  });

  it("colours the card that matches the active timeline segment", () => {
    render(<Trajectory />);
    const list = screen.getByRole("list", { name: "経歴" });
    const cards = list.querySelectorAll(".retro-card");
    expect(cards[0]).toHaveAttribute("data-active");
    expect(cards[1]).not.toHaveAttribute("data-active");
  });

  it("links a hovered card and its timeline segment both ways", () => {
    render(<Trajectory />);
    const list = screen.getByRole("list", { name: "経歴" });
    const items = within(list).getAllByRole("listitem");
    const segments = within(
      screen.getByRole("group", { name: "経歴の年表" }),
    ).getAllByRole("button");

    fireEvent.mouseEnter(items[2]);
    expect(segments[2]).toHaveAttribute("data-linked");
    fireEvent.mouseLeave(items[2]);
    expect(segments[2]).not.toHaveAttribute("data-linked");

    fireEvent.mouseEnter(segments[3]);
    expect(items[3].querySelector(".retro-card")).toHaveAttribute(
      "data-linked",
    );
    fireEvent.mouseLeave(segments[3]);
    expect(items[3].querySelector(".retro-card")).not.toHaveAttribute(
      "data-linked",
    );
  });
});
