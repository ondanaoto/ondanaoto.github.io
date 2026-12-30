import { describe, it, expect } from "vitest";
import { amazonUrl, isbn13To10 } from "../isbn";

describe("isbn13To10", () => {
  it("converts 978 ISBNs and recomputes the check digit", () => {
    expect(isbn13To10("9784296118977")).toBe("4296118978");
    expect(isbn13To10("978-3-540-65399-8")).toBe("3540653996");
    expect(isbn13To10("9780198502845")).toBe("0198502842");
  });

  it("uses X when the check digit is ten", () => {
    expect(isbn13To10("9780306406157")).toBe("0306406152");
    expect(isbn13To10("9780804429573")).toBe("080442957X");
  });

  it("has no ISBN-10 for 979 or malformed numbers", () => {
    expect(isbn13To10("9791234567896")).toBeNull();
    expect(isbn13To10("978123")).toBeNull();
  });
});

describe("amazonUrl", () => {
  it("links the product page and adds the tracking ID when there is one", () => {
    expect(amazonUrl("9784296118977", "")).toBe(
      "https://www.amazon.co.jp/dp/4296118978",
    );
    expect(amazonUrl("9784296118977", "example-22")).toBe(
      "https://www.amazon.co.jp/dp/4296118978?tag=example-22",
    );
  });
});
