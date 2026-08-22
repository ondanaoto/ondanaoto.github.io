import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MindMap } from "../MindMap";
import type { MindMapData } from "../buildData";

const sample: MindMapData = {
  weekOf: "2026-07-24",
  month: "2026-07",
  quarter: "2026-Summer",
  topics: [
    {
      key: "output",
      label: "Output",
      accent: "hsl(173 58% 39%)",
      levels: [
        {
          key: "quarter",
          label: "四半期",
          period: "2026-Summer",
          goals: ["四半期の目標A"],
        },
        {
          key: "month",
          label: "今月",
          period: "2026-07",
          goals: ["月の目標A"],
        },
        {
          key: "week",
          label: "今週",
          period: "2026-07-24",
          goals: ["週の目標A"],
        },
      ],
    },
    {
      key: "life",
      label: "Life",
      accent: "hsl(27 87% 55%)",
      levels: [
        {
          key: "quarter",
          label: "四半期",
          period: "2026-Summer",
          goals: [],
        },
        {
          key: "month",
          label: "今月",
          period: "2026-07",
          goals: [],
        },
        {
          key: "week",
          label: "今週",
          period: "2026-07-24",
          goals: [],
        },
      ],
    },
  ],
};

describe("MindMap", () => {
  it("renders the center date, topic labels, and goals from each level", () => {
    render(<MindMap data={sample} />);
    // Rendered in both chain and stacked layouts, so use getAllByText
    expect(screen.getAllByText("2026-07-24").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Output").length).toBeGreaterThan(0);
    expect(screen.getAllByText("四半期の目標A").length).toBeGreaterThan(0);
    expect(screen.getAllByText("月の目標A").length).toBeGreaterThan(0);
    expect(screen.getAllByText("週の目標A").length).toBeGreaterThan(0);
  });

  it("shows a placeholder for levels with no goals", () => {
    render(<MindMap data={sample} />);
    // Life has 3 empty levels × 2 layouts = 6 (未設定) placeholders
    expect(screen.getAllByText("(未設定)").length).toBeGreaterThan(0);
  });

  it("shows the all-empty message when no topic has any goals", () => {
    const empty: MindMapData = {
      ...sample,
      topics: sample.topics.map((t) => ({
        ...t,
        levels: t.levels.map((l) => ({ ...l, goals: [] })),
      })),
    };
    render(<MindMap data={empty} />);
    expect(
      screen.getByText("今週の目標はまだ設定されていません。"),
    ).toBeInTheDocument();
  });
});
