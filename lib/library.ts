import type { Book, RecordId } from "@/lib/books";

export const readingStatuses = ["want_to_read", "reading", "read"] as const;
export type ReadingStatus = (typeof readingStatuses)[number];
export const readingStatusLabels: Record<ReadingStatus, string> = {
  want_to_read: "Want to Read",
  reading: "Reading",
  read: "Read",
};

export const ratings = [1, 2, 3, 4, 5] as const;
export type Rating = (typeof ratings)[number];

export type Collection = { id: RecordId; name: string };

export type LibraryBookDetails = {
  status: ReadingStatus;
  rating: Rating | null;
  review: string;
  collectionId: RecordId | null;
};

export type LibraryBook = LibraryBookDetails & { id: RecordId; book: Book };

export type LibraryRow = {
  id: RecordId;
  book_id: RecordId;
  status: ReadingStatus;
  rating: Rating | null;
  review: string | null;
  collection_id: RecordId | null;
  title?: string;
  author?: string;
  cover_url?: string | null;
};

export function toLibraryBook(row: LibraryRow): LibraryBook {
  return {
    id: row.id,
    status: row.status,
    rating: row.rating,
    review: row.review ?? "",
    collectionId: row.collection_id,
    book: {
      id: row.book_id,
      title: row.title ?? "Unknown title",
      author: row.author ?? "Unknown author",
      cover_url: row.cover_url ?? null,
    },
  };
}
