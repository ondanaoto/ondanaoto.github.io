import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import bookshelf from "@/content/bookshelf.json";
import type { Bookshelf } from "@/types/content";
import { isbn13To10 } from "@/lib/isbn";

const { books } = bookshelf as Bookshelf;
const publicDir = resolve(process.cwd(), "public");

function validIsbn13(isbn: string) {
  if (!/^\d{13}$/.test(isbn)) return false;
  const sum = [...isbn]
    .slice(0, 12)
    .reduce((acc, c, i) => acc + Number(c) * (i % 2 === 0 ? 1 : 3), 0);
  return (10 - (sum % 10)) % 10 === Number(isbn[12]);
}

describe("bookshelf.json", () => {
  it("keys every book by a distinct, valid ISBN-13 with an Amazon ISBN-10", () => {
    const isbns = books.map((b) => b.isbn);
    expect(new Set(isbns).size).toBe(isbns.length);
    for (const isbn of isbns) {
      expect(validIsbn13(isbn), isbn).toBe(true);
      expect(isbn13To10(isbn), isbn).not.toBeNull();
    }
  });

  it("names a saved cover file for every book", () => {
    for (const { isbn, cover } of books) {
      expect(cover, isbn).toBe(`/books/${isbn}.jpg`);
      expect(existsSync(`${publicDir}${cover}`), cover).toBe(true);
    }
  });
});
