import type { Book } from "@/lib/mock-books";

export const readingStatuses = ["Want to Read", "Reading", "Read"] as const;
export type ReadingStatus = (typeof readingStatuses)[number];

export const ratings = [1, 2, 3, 4, 5] as const;
export type Rating = (typeof ratings)[number];

export type LibraryBookDetails = {
  status: ReadingStatus;
  rating: Rating | null;
  review: string;
};

export type LibraryBook = LibraryBookDetails & { book: Book };
