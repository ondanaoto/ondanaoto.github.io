import { describe, it, expect } from "vitest";
import { wheelPager } from "@/lib/wheelPager";

const FRAME_MS = 16;
const TURN_AT = 84;

const accelerating = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 40, 34];
const momentum = [
  30, 27, 24, 22, 20, 18, 16, 14, 12, 11, 10, 9, 8, 7, 6, 5, 5, 4, 4, 3, 3, 2,
  2, 2, 1, 1, 1,
];

function feed(deltas: number[], frameMs = FRAME_MS) {
  const pager = wheelPager(() => TURN_AT);
  return { pager, ...run(pager, deltas, 0, frameMs) };
}

function run(
  pager: ReturnType<typeof wheelPager>,
  deltas: number[],
  start: number,
  frameMs = FRAME_MS,
) {
  const turns: number[] = [];
  let pulls = 0;
  let now = start;
  for (const dx of deltas) {
    const step = pager.wheel(dx, now);
    if (step && "turn" in step) turns.push(step.turn);
    if (step && "pull" in step) pulls += 1;
    now += frameMs;
  }
  return { turns, pulls, end: now };
}

describe("wheelPager", () => {
  it("turns once per swipe, even when the fingers keep speeding up after the turn", () => {
    expect(feed([...accelerating, ...momentum]).turns).toEqual([1]);
  });

  it("turns once for a slow swipe that keeps speeding up for over half a second", () => {
    expect(feed([...accelerating, ...momentum], 50).turns).toEqual([1]);
  });

  it("turns once for a long steady drag", () => {
    expect(feed(Array(40).fill(10)).turns).toEqual([1]);
  });

  it("follows a swipe until it has gone far enough to turn", () => {
    const pager = wheelPager(() => TURN_AT);
    expect(pager.wheel(30, 0)).toEqual({ pull: -30 });
    expect(pager.wheel(30, 16)).toEqual({ pull: -60 });
    expect(pager.wheel(30, 32)).toEqual({ turn: 1 });
  });

  it("ignores the wobbles of the momentum that follows a turn", () => {
    const wobbly = [
      30, 28, 29, 26, 27, 24, 25, 22, 23, 20, 21, 18, 19, 16, 17, 14, 15, 12,
      13, 10, 11, 9, 10, 8, 9, 7, 8, 6, 7, 5,
    ];
    expect(feed([...accelerating, ...wobbly]).turns).toEqual([1]);
  });

  it("ignores a stray backward tick in the momentum", () => {
    const stray = [...momentum.slice(0, 10), -1, ...momentum.slice(10)];
    expect(feed([...accelerating, ...stray]).turns).toEqual([1]);
  });

  it("turns again for a swipe that starts while the last one's momentum runs", () => {
    const next = [3, 3, 5, 5, 8, 8, 12, 16, 20, 24, 28, 24, 18, 12, 8, 4];
    expect(feed([...accelerating, ...momentum, ...next]).turns).toEqual([1, 1]);
  });

  it("turns for each of three swipes in a row, however fast the events come", () => {
    const swipe = [...accelerating, ...momentum.slice(0, 16)];
    for (const frameMs of [8, 16, 33, 50]) {
      expect(feed([...swipe, ...swipe, ...swipe], frameMs).turns).toEqual([
        1, 1, 1,
      ]);
    }
  });

  it("counts the distance a new swipe went before it was told apart", () => {
    const short = [2, 2, 4, 6, 10, 14, 18, 22, 14, 6];
    expect(feed([...accelerating, ...momentum, ...short]).turns).toEqual([
      1, 1,
    ]);
  });

  it("turns back for a swipe the other way during the momentum", () => {
    const back = [-4, -8, -12, -16, -20, -24, -28, -24];
    expect(
      feed([...accelerating, ...momentum.slice(0, 18), ...back]).turns,
    ).toEqual([1, -1]);
  });

  it("starts afresh after a pause", () => {
    const { pager, end } = feed([...accelerating]);
    const again = run(pager, [30, 30, 30], end + 200);
    expect(again.pulls).toBe(2);
    expect(again.turns).toEqual([1]);
  });

  it("lets a short swipe spring back", () => {
    const { pager, turns } = feed([3, 5, 8, 10, 8, 5, 3]);
    expect(turns).toEqual([]);
    expect(pager.rest()).toBe(true);
    expect(pager.rest()).toBe(false);
  });

  it("does not spring back after a turn", () => {
    const { pager } = feed([...accelerating]);
    expect(pager.rest()).toBe(false);
  });
});
