import { useId, useState } from "react";
import BookCover from "@/components/BookCover";
import {
  ratings,
  readingStatuses,
  readingStatusLabels,
  type Collection,
  type LibraryBook,
  type LibraryBookDetails,
  type ReadingStatus,
} from "@/lib/library";

type LibraryBookCardProps = {
  entry: LibraryBook;
  collections: Collection[];
  pending: boolean;
  onChange: (changes: Partial<LibraryBookDetails>) => void;
  onRemove: () => void;
};

export default function LibraryBookCard({
  entry,
  collections,
  pending,
  onChange,
  onRemove,
}: LibraryBookCardProps) {
  const ratingGroup = useId();
  const { book, status, rating, review, collectionId } = entry;
  const [reviewDraft, setReviewDraft] = useState(review);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e6e2d7] bg-[#fffdf7]">
      <div className="flex items-start gap-4 bg-[#f0ede3] p-5">
        <BookCover book={book} className="w-24 shrink-0" />
        <div className="min-w-0 pt-1">
          <h3 className="font-serif text-xl leading-snug font-bold sm:text-2xl">
            {book.title}
          </h3>
          <p className="mt-1 text-sm text-[#595c51]">{book.author}</p>
        </div>
      </div>

      <fieldset disabled={pending} className="flex min-w-0 flex-1 flex-col gap-4 p-5">
        <legend className="sr-only">Manage {book.title}</legend>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Reading status<span className="sr-only"> for {book.title}</span>
            <select
              value={status}
              onChange={(event) =>
                onChange({ status: event.target.value as ReadingStatus })
              }
              className="min-h-10 rounded-md border border-[#bcc4b0] bg-[#ebeee4] px-3 text-[#33432c] focus-visible:outline-2 focus-visible:outline-[#526448]"
            >
              {readingStatuses.map((option) => (
                <option key={option} value={option}>{readingStatusLabels[option]}</option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend className="text-sm font-medium">
              Rating<span className="sr-only"> for {book.title}</span>
            </legend>
            <div className="mt-1.5 flex">
              {ratings.map((star) => (
                <label
                  key={star}
                  className="grid size-10 cursor-pointer place-items-center rounded text-2xl leading-none text-[#526448] focus-within:outline-2 focus-within:outline-offset-[-2px] hover:bg-[#ebeee4]"
                >
                  <input
                    type="radio"
                    name={ratingGroup}
                    value={star}
                    checked={rating === star}
                    onChange={() => onChange({ rating: star })}
                    className="sr-only"
                  />
                  <span className="sr-only">
                    {star} {star === 1 ? "star" : "stars"}
                  </span>
                  <span aria-hidden="true">
                    {star <= (rating ?? 0) ? "★" : "☆"}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Collection<span className="sr-only"> for {book.title}</span>
          <select
            value={collectionId ?? ""}
            onChange={(event) => {
              const selected = collections.find(({ id }) => String(id) === event.target.value);
              onChange({ collectionId: selected?.id ?? null });
            }}
            className="min-h-10 w-full rounded-md border border-[#bcc4b0] bg-[#ebeee4] px-3 text-[#33432c] focus-visible:outline-2 focus-visible:outline-[#526448]"
          >
            <option value="">No collection</option>
            {collections.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Review<span className="sr-only"> for {book.title}</span>
          <textarea
            value={reviewDraft}
            onChange={(event) => setReviewDraft(event.target.value)}
            rows={3}
            maxLength={300}
            placeholder="Write a short review (up to 300 characters)"
            className="w-full resize-y rounded-md border border-[#bcc4b0] bg-[#fffdf7] p-3 text-base font-normal placeholder:text-[#676d61] focus-visible:outline-2 focus-visible:outline-[#526448]"
          />
        </label>
        <button
          type="button"
          disabled={reviewDraft === review}
          onClick={() => onChange({ review: reviewDraft })}
          className="self-start rounded-md border border-[#bcc4b0] bg-[#ebeee4] px-3 py-2 text-sm font-medium text-[#33432c] hover:bg-[#dce4d4] focus-visible:outline-2 focus-visible:outline-[#526448] disabled:opacity-50"
        >
          Save review<span className="sr-only"> for {book.title}</span>
        </button>

        <button
          type="button"
          onClick={onRemove}
          className="mt-auto self-start rounded-sm py-1 text-sm font-medium text-[#793f37] underline underline-offset-4 hover:text-[#542923] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
        >
          Remove from Library<span className="sr-only">: {book.title}</span>
        </button>
      </fieldset>
    </article>
  );
}
