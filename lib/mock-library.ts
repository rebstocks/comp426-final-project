import type { LibraryBook, LibraryBookDetails } from "@/lib/library";
import { mockBooks } from "@/lib/mock-books";

const sampleDetails: Partial<Record<string, LibraryBookDetails>> = {
  "pride-and-prejudice": {
    status: "Read",
    rating: 5,
    review: "The conversations between Elizabeth and Darcy made me want to reread it.",
  },
  "little-women": { status: "Reading", rating: null, review: "" },
  "the-secret-garden": { status: "Want to Read", rating: null, review: "" },
  "jane-eyre": {
    status: "Read",
    rating: 4,
    review: "I liked how much of the story turns on Jane making her own choices.",
  },
};

export const mockLibrary: LibraryBook[] = mockBooks.flatMap((book) => {
  const details = sampleDetails[book.id];
  return details ? [{ book, ...details }] : [];
});
