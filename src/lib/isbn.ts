export function isbn13To10(isbn13: string): string | null {
  const digits = isbn13.replace(/-/g, "");
  if (!/^978\d{10}$/.test(digits)) return null;
  const core = digits.slice(3, 12);
  const sum = [...core].reduce((acc, c, i) => acc + (10 - i) * Number(c), 0);
  const check = (11 - (sum % 11)) % 11;
  return core + (check === 10 ? "X" : String(check));
}

export function amazonUrl(isbn13: string, tag: string): string | null {
  const asin = isbn13To10(isbn13);
  if (!asin) return null;
  const url = `https://www.amazon.co.jp/dp/${asin}`;
  return tag ? `${url}?tag=${encodeURIComponent(tag)}` : url;
}
