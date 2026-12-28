import { describe, it, expect } from "vitest";
import {
  anchorTimes,
  formatYearMonth,
  parsePeriod,
  periodIndexAt,
  timeAtPosition,
} from "../period";

const now = new Date(2026, 11, 28);

describe("parsePeriod", () => {
  it("covers the start month through the end month", () => {
    const p = parsePeriod("2022.04~2023.09", now);
    expect(p.start).toBeCloseTo(2022 + 3 / 12);
    expect(p.end).toBeCloseTo(2023 + 9 / 12);
  });

  it("runs an open period through the current month", () => {
    const p = parsePeriod("2024.08~", now);
    expect(p.start).toBeCloseTo(2024 + 7 / 12);
    expect(p.end).toBeCloseTo(2027);
  });

  it("rejects text it cannot read", () => {
    expect(() => parsePeriod("Aug 2024~", now)).toThrow();
  });
});

describe("formatYearMonth", () => {
  it("formats the month a time falls in", () => {
    expect(formatYearMonth(2024 + 7 / 12)).toBe("2024.08");
    expect(formatYearMonth(2026 + 11.5 / 12)).toBe("2026.12");
  });
});

describe("timeAtPosition", () => {
  const periods = [
    parsePeriod("2024.08~", now),
    parsePeriod("2022.04~2024.07", now),
    parsePeriod("2019.04~2022.03", now),
  ];
  const anchors = anchorTimes(periods);

  it("sits at the middle of each period at whole positions", () => {
    expect(formatYearMonth(timeAtPosition(anchors, 0))).toBe("2025.10");
    expect(formatYearMonth(timeAtPosition(anchors, 2))).toBe("2020.10");
  });

  it("goes back in time as the position grows", () => {
    const ts = [0, 0.5, 1, 1.5, 2].map((f) => timeAtPosition(anchors, f));
    ts.slice(1).forEach((t, i) => expect(t).toBeLessThan(ts[i]));
  });

  it("lands inside the matching period at whole positions", () => {
    [0, 1, 2].forEach((i) =>
      expect(periodIndexAt(periods, timeAtPosition(anchors, i))).toBe(i),
    );
  });
});
