import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrowserRouter } from "react-router";
import LogPage from "../log";
import weeklyData from "@/data/log/weekly.json";
import type { WeeklyLog } from "@/types/log";

const weeks = [...(weeklyData as WeeklyLog[])].sort((a, b) =>
  b.weekOf.localeCompare(a.weekOf),
);

describe("LogPage", () => {
  it("renders the latest week's goals under the 今週の目標 heading", () => {
    render(
      <BrowserRouter>
        <LogPage />
      </BrowserRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "今週の目標" }),
    ).toBeInTheDocument();
    const latest = weeks[0];
    expect(screen.getAllByText(latest.weekOf).length).toBeGreaterThan(0);
  });

  it("renders a past-week list containing older entries", () => {
    render(
      <BrowserRouter>
        <LogPage />
      </BrowserRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "過去の週次ログ" }),
    ).toBeInTheDocument();
    const older = weeks[weeks.length - 1];
    expect(screen.getByText(older.weekOf)).toBeInTheDocument();
  });
});
