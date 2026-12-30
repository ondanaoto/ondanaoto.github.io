import type { Book } from "@/types/content";

const JAPANESE = /[\u3040-\u30ff\u4e00-\u9fff]/;

export default function Citation({ book }: { book: Book }) {
  if (JAPANESE.test(book.title)) {
    return (
      <>
        {book.author}『<cite className="not-italic">{book.title}</cite>』
        {book.publisher}, {book.year}.
      </>
    );
  }
  return (
    <>
      {book.author}, <cite className="italic">{book.title}</cite>,{" "}
      {book.edition && `${book.edition}, `}
      {book.series && `${book.series}, `}
      {book.publisher}, {book.year}.
    </>
  );
}
