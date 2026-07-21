import { describe, expect, it } from "vitest";
import { buildMindMapData, type TopicSource } from "../buildData";

const source: TopicSource[] = [
  {
    key: "math4x",
    label: "Math4X",
    accent: "#000",
    weekly: [
      { weekOf: "2026-07-17", goals: ["古い週"] },
      {
        weekOf: "2026-07-24",
        goals: ["文字列の目標", { text: "オブジェクト目標", score: 40 }],
      },
    ],
    monthly: [{ month: "2026-07", goals: ["月目標A", "月目標B"] }],
    quarterly: [{ quarter: "2026-Summer", goals: ["四半期目標"] }],
  },
  {
    key: "life",
    label: "Life",
    accent: "#f00",
    weekly: [],
    monthly: [],
    quarterly: [],
  },
];

describe("buildMindMapData", () => {
  it("picks the entry whose weekOf equals this week's Friday", () => {
    // Tuesday 2026-07-21 → this week's Friday = 2026-07-24
    const data = buildMindMapData(source, new Date(2026, 6, 21));
    expect(data.weekOf).toBe("2026-07-24");
    expect(data.month).toBe("2026-07");
    expect(data.quarter).toBe("2026-Summer");

    const math4x = data.topics.find((t) => t.key === "math4x")!;
    const week = math4x.levels.find((l) => l.key === "week")!;
    expect(week.goals).toEqual(["文字列の目標", "オブジェクト目標"]);

    const month = math4x.levels.find((l) => l.key === "month")!;
    expect(month.goals).toEqual(["月目標A", "月目標B"]);

    const quarter = math4x.levels.find((l) => l.key === "quarter")!;
    expect(quarter.goals).toEqual(["四半期目標"]);
  });

  it("returns Q/M/W with empty goals when the topic has no matching entries", () => {
    const data = buildMindMapData(source, new Date(2026, 6, 21));
    const life = data.topics.find((t) => t.key === "life")!;
    expect(life.levels.map((l) => l.key)).toEqual(["quarter", "month", "week"]);
    expect(life.levels.every((l) => l.goals.length === 0)).toBe(true);
  });

  it("returns the same Friday when today already is Friday", () => {
    const data = buildMindMapData(source, new Date(2026, 6, 24));
    expect(data.weekOf).toBe("2026-07-24");
  });

  it("advances to next Friday on Saturday", () => {
    const data = buildMindMapData(source, new Date(2026, 6, 25));
    expect(data.weekOf).toBe("2026-07-31");
  });
});
