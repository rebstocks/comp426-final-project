import BookCover from "@/components/BookCover";
import type { Book } from "@/lib/books";

export default function BookCard({
  book,
  saved,
  pending,
  disabled,
  onAdd,
}: {
  book: Book;
  saved: boolean;
  pending: boolean;
  disabled: boolean;
  onAdd: () => void;
}) {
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
          disabled={saved || disabled}
          onClick={onAdd}
          className="mt-auto w-full rounded-md border border-[#bcc4b0] bg-[#ebeee4] px-3 py-2 text-sm font-medium text-[#33432c] hover:bg-[#dce4d4] focus-visible:outline-2 focus-visible:outline-[#526448] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {saved ? "In Library" : pending ? "Adding…" : "Add to Library"}
          <span className="sr-only"> for {book.title}</span>
        </button>
      </div>
    </article>
  );
}
