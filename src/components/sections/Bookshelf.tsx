import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import bookshelf from "@/content/bookshelf.json";
import type { Bookshelf as BookshelfData, ShelfBook } from "@/types/content";
import RetroDialog from "@/components/retro/RetroDialog";
import { useCarousel } from "@/components/retro/useCarousel";
import { placeBubble } from "@/lib/bubble";
import { amazonUrl } from "@/lib/isbn";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import Section from "./Section";

const shelf = bookshelf as BookshelfData;
const LAST = shelf.books.length - 1;
const HINT_ID = "bookshelf-hint";
const HINT_SIZES = { maxWidth: 320, minWidth: 200, margin: 12 };

function titleId(book: ShelfBook) {
  return `book-title-${book.isbn}`;
}

interface Hint {
  index: number;
  center: number;
  top: number;
  wrapLeft: number;
  viewport: number;
}

function fullTitle(book: ShelfBook) {
  return book.subtitle ? `${book.title} ${book.subtitle}` : book.title;
}

function DrawnCover({ book, large }: { book: ShelfBook; large: boolean }) {
  return (
    <div
      className={cn(
        "book-drawn flex h-full w-full flex-col",
        large ? "gap-2 p-4" : "gap-1.5 p-3",
      )}
    >
      <span className="book-drawn-stripe" aria-hidden="true" />
      <span
        className={cn(
          "font-black leading-tight",
          large ? "text-[1.25rem]" : "text-[1.0625rem]",
        )}
      >
        {book.title}
      </span>
      {book.subtitle && (
        <span
          className={cn(
            "leading-snug",
            large ? "text-[0.8125rem]" : "text-[0.6875rem]",
          )}
        >
          {book.subtitle}
        </span>
      )}
      <span
        className={cn(
          "mt-auto leading-snug",
          large ? "text-[0.8125rem]" : "text-[0.6875rem]",
        )}
      >
        {book.author}
      </span>
    </div>
  );
}

function BookCover({
  book,
  large = false,
}: {
  book: ShelfBook;
  large?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);
  return (
    <div
      className={cn("book-cover relative h-full", !loaded && "aspect-[2/3]")}
    >
      {!loaded && <DrawnCover book={book} large={large} />}
      {book.cover && !failed && (
        <img
          ref={imgRef}
          src={book.cover}
          alt=""
          loading={large ? "eager" : "lazy"}
          className={cn(
            "block",
            "h-full w-auto max-w-none",
            !loaded && "absolute inset-0 h-full w-full opacity-0",
          )}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function ObiHint({ hint }: { hint: Hint }) {
  const box = placeBubble(hint.center, hint.viewport, HINT_SIZES);
  const style = {
    left: box.left - hint.wrapLeft,
    top: hint.top,
    width: box.width,
    "--tail-x": `${box.tail}px`,
  } as CSSProperties;
  return (
    <div role="tooltip" id={HINT_ID} className="book-hint" style={style}>
      {shelf.books[hint.index].obi}
    </div>
  );
}

function BookPage({ book }: { book: ShelfBook }) {
  const url = amazonUrl(book.isbn, shelf.amazonTag);
  return (
    <>
      <div
        className={cn(
          "flex flex-1 flex-col gap-6 px-6 pt-5 pb-6 sm:flex-row sm:items-start md:px-8",
          !book.obi && "md:pb-8",
        )}
      >
        <div className="flex h-[12.5rem] shrink-0 justify-center sm:w-[9.375rem] md:h-[15rem] md:w-[11.25rem]">
          <BookCover book={book} large />
        </div>
        <div className="min-w-0">
          <h2
            id={titleId(book)}
            className="text-[1.5rem] md:text-[1.75rem] font-black leading-tight"
          >
            {book.title}
          </h2>
          {book.subtitle && (
            <p className="mt-1 font-bold leading-snug">{book.subtitle}</p>
          )}
          <p className="mt-3 text-[0.875rem] leading-[1.7] text-mute">
            <span className="block">
              {book.author}
              {book.translation && (
                <span className="whitespace-nowrap">
                  （{book.translation}）
                </span>
              )}
            </span>
            <span className="block">
              {[
                book.edition,
                book.series
                  ? `${book.publisher}（${book.series}）`
                  : book.publisher,
                book.year,
              ]
                .filter(Boolean)
                .join(", ")}
            </span>
          </p>
          {url && (
            <p className="mt-4 flex items-baseline gap-1.5 text-[0.9375rem]">
              <a href={url} target="_blank" rel="sponsored noopener noreferrer">
                Amazonで見る ↗
              </a>
              {shelf.amazonTag && <span>（広告）</span>}
            </p>
          )}
        </div>
      </div>
      {book.obi && <p className="book-obi">{book.obi}</p>}
    </>
  );
}

function BookPager({
  index,
  onIndex,
}: {
  index: number;
  onIndex: (index: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const shown = useRef(index);
  useLayoutEffect(() => {
    shown.current = index;
  });

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const place = () => {
      if (el.clientWidth > 0) el.scrollLeft = shown.current * el.clientWidth;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el?.scrollBy) return;
    el.scrollBy({
      left: dir * el.clientWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const dir = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (!dir) return;
      e.preventDefault();
      step(dir);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const i = Math.min(
      LAST,
      Math.max(0, Math.round(el.scrollLeft / el.clientWidth)),
    );
    if (i !== shown.current) onIndex(i);
  };

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {fullTitle(shelf.books[index])}
      </p>
      <div className="flex justify-end gap-3 px-6 pt-5 md:px-8 md:pt-6">
        <button
          type="button"
          className="retro-icon-button"
          aria-label="前の本"
          aria-disabled={index === 0}
          onClick={() => step(-1)}
        >
          <ChevronLeft className="size-5" strokeWidth={3} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="retro-icon-button"
          aria-label="次の本"
          aria-disabled={index === LAST}
          onClick={() => step(1)}
        >
          <ChevronRight className="size-5" strokeWidth={3} aria-hidden="true" />
        </button>
      </div>
      <div
        ref={trackRef}
        className="book-pager flex snap-x snap-mandatory overflow-x-auto"
        onScroll={onScroll}
      >
        {shelf.books.map((b, i) => (
          <div
            key={b.isbn}
            className="flex w-full shrink-0 snap-start snap-always flex-col"
            inert={i !== index}
            aria-hidden={i !== index || undefined}
          >
            <BookPage book={b} />
          </div>
        ))}
      </div>
    </>
  );
}

export default function Bookshelf() {
  const { trackRef, controls } = useCarousel();
  const shelfRef = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState<Hint | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  const showHint = (index: number, button: HTMLElement) => {
    if (!shelf.books[index].obi) return;
    const wrap = shelfRef.current?.getBoundingClientRect();
    const item = button.closest("li")?.getBoundingClientRect();
    if (!wrap || !item) return;
    setHint({
      index,
      center: item.left + item.width / 2,
      top: item.top - wrap.top,
      wrapLeft: wrap.left,
      viewport: document.documentElement.clientWidth,
    });
  };
  const hideHint = () => setHint(null);

  return (
    <Section id="bookshelf" title="本棚" actions={controls} wide>
      <div ref={shelfRef} className="relative">
        <ul
          ref={trackRef}
          aria-label="本棚"
          className="retro-scroll -mx-1 flex snap-x snap-mandatory items-end gap-5 overflow-x-auto px-1 pt-2 pb-2"
          onScroll={hideHint}
        >
          {shelf.books.map((b, i) => (
            <li key={b.isbn} className="shrink-0 snap-start">
              <button
                type="button"
                className="book-spine block h-[12rem] md:h-[14rem]"
                aria-haspopup="dialog"
                aria-label={fullTitle(b)}
                aria-describedby={hint?.index === i ? HINT_ID : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") showHint(i, e.currentTarget);
                }}
                onPointerLeave={hideHint}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) {
                    showHint(i, e.currentTarget);
                  }
                }}
                onBlur={hideHint}
                onClick={() => {
                  hideHint();
                  setSelected(i);
                }}
              >
                <BookCover book={b} />
              </button>
            </li>
          ))}
        </ul>
        {hint && <ObiHint hint={hint} />}
      </div>
      {shelf.amazonTag && (
        <p className="mt-5 text-[0.8125rem] leading-[1.7] text-mute">
          Amazonのアソシエイトとして、Naoto
          Ondaは適格販売により収入を得ています。
        </p>
      )}
      <RetroDialog
        open={selected !== null}
        titleId={selected === null ? "" : titleId(shelf.books[selected])}
        onClose={() => setSelected(null)}
      >
        {selected !== null && (
          <BookPager index={selected} onIndex={setSelected} />
        )}
      </RetroDialog>
    </Section>
  );
}
