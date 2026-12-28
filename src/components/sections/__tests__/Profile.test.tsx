import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Profile from "../Profile";

describe("Profile", () => {
  it("renders the profile rows in order", () => {
    render(<Profile />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "プロフィール",
    );
    const labels = screen.getAllByRole("term").map((t) => t.textContent);
    expect(labels).toEqual(["名前", "生年月日", "性別", "興味", "SNS"]);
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
});
