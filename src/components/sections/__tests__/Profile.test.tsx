import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Profile from "../Profile";

describe("Profile", () => {
  it("renders the profile rows in order", () => {
    render(<Profile />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "プロフィール",
    );
    const labels = screen.getAllByRole("term").map((t) => t.textContent);
    expect(labels).toEqual([
      "名前",
      "生年月日",
      "性別",
      "SNS",
      "資格",
      "興味",
      "言語",
      "インフラ",
    ]);
    expect(screen.getByText("1996年9月20日")).toBeInTheDocument();
    expect(screen.getByText(/形式検証/)).toBeInTheDocument();
  });

  it("links each social account", () => {
    render(<Profile />);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/ondanaoto",
    );
    expect(screen.getAllByRole("link")).toHaveLength(4);
  });

  it("includes the skills and certifications", () => {
    render(<Profile />);
    expect(screen.getByText(/Lean4, Python, TypeScript/)).toBeInTheDocument();
    expect(screen.getByText(/PostgreSQL, MySQL/)).toBeInTheDocument();
    const certs = within(
      screen.getByText("資格").nextElementSibling as HTMLElement,
    ).getAllByRole("listitem");
    expect(certs.map((li) => li.textContent)).toEqual([
      "中学校教諭専修免許（数学）2022年取得",
      "高等学校教諭専修免許（数学）2022年取得",
      "統計検定1級（社会科学）2022年取得",
    ]);
  });
});
