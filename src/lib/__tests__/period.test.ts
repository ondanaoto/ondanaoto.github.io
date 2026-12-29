import { describe, it, expect } from "vitest";
import {
  anchorTimes,
  formatYearMonth,
  parsePeriod,
  periodIndexAt,
  positionAt,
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

describe("positionAt", () => {
  const stops = [0, 154, 510, 866, 1024];

  it("is the card index at each stop", () => {
    expect(stops.map((x) => positionAt(stops, x))).toEqual([0, 1, 2, 3, 4]);
  });

  it("interpolates between stops and clamps outside them", () => {
    expect(positionAt(stops, 332)).toBeCloseTo(1.5);
    expect(positionAt(stops, 945)).toBeCloseTo(3.5);
    expect(positionAt(stops, -10)).toBe(0);
    expect(positionAt(stops, 2000)).toBe(4);
  });

  it("treats a scroll offset within the tolerance as the stop itself", () => {
    expect(positionAt([0, 251.5, 524], 251, 1)).toBe(1);
    expect(positionAt([0, 251.5, 524], 251)).toBeLessThan(1);
  });

  it("does not divide by zero when stops coincide", () => {
    expect(positionAt([0, 0, 0], 0)).toBe(0);
    expect(positionAt([0, 100, 100], 100)).toBe(1);
  });
});
