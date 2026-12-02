import BookCover from "@/components/BookCover";
import type { Book } from "@/lib/mock-books";

export default function BookCard({ book }: { book: Book }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e6e2d7] bg-[#fffdf7]">
      <div className="flex justify-center bg-[#f0ede3] px-4 py-6">
        <BookCover book={book} />
      </div>
      <div className="flex flex-1 flex-col items-start px-4 pt-4 pb-5 sm:px-5">
        <h3 className="font-serif text-xl leading-snug font-bold">{book.title}</h3>
        <p className="mt-1 mb-4 text-sm text-[#595c51]">{book.author}</p>
        <button
          type="button"
          disabled
          aria-describedby="catalog-availability"
          className="mt-auto w-full cursor-not-allowed rounded-md border border-[#d9decf] bg-[#ebeee4] px-3 py-2 text-sm font-medium text-[#596451]"
        >
          Add to Library
        </button>
      </div>
    </article>
  );
}
