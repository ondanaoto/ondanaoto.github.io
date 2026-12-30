import { describe, it, expect } from "vitest";
import { placeBubble } from "../bubble";

const sizes = { maxWidth: 320, minWidth: 200, margin: 12 };

describe("placeBubble", () => {
  it("centres the bubble on its target at full width when there is room", () => {
    expect(placeBubble(352, 1280, sizes)).toEqual({
      left: 192,
      width: 320,
      tail: 160,
    });
  });

  it("narrows the bubble near an edge so that it stays centred", () => {
    expect(placeBubble(132, 800, sizes)).toEqual({
      left: 12,
      width: 240,
      tail: 120,
    });
    expect(placeBubble(668, 800, sizes)).toEqual({
      left: 548,
      width: 240,
      tail: 120,
    });
  });

  it("gives up the centring only when even the narrowest bubble would not fit", () => {
    expect(placeBubble(60, 800, sizes)).toEqual({
      left: 12,
      width: 200,
      tail: 48,
    });
  });
});
