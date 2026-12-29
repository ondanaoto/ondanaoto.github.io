import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Skills from "../Skills";

describe("Skills", () => {
  it("lists languages, infrastructure and certifications", () => {
    render(<Skills />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "スキル",
    );
    expect(screen.getAllByRole("term").map((t) => t.textContent)).toEqual([
      "言語",
      "インフラ",
      "資格",
    ]);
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
