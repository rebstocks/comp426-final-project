import type { Book } from "@/lib/mock-books";

export default function BookCover({
  book,
  className = "w-30 sm:w-32",
}: {
  book: Book;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`aspect-[2/3] max-w-full rounded-r-sm p-2 pl-3 shadow-md ring-1 ring-black/10 ${className} ${book.coverStyle}`}
    >
      <div className="flex h-full flex-col items-center justify-center gap-2 border border-current/35 px-1 text-center">
        <span className="h-3 w-3 rotate-45 border border-current/70" />
        <span className="font-serif text-base leading-tight font-bold">
          {book.title}
        </span>
        <span className="text-[0.625rem] leading-tight uppercase tracking-wide">
          {book.author}
        </span>
      </div>
    </div>
  );
}
