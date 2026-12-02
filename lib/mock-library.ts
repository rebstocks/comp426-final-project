import type { Collection, LibraryBook, LibraryBookDetails } from "@/lib/library";
import { mockBooks } from "@/lib/mock-books";

const classics = { id: "classics", name: "Classics" };
const nextUp = { id: "next-up", name: "Next Up" };

export const mockCollections: Collection[] = [classics, nextUp];

const sampleDetails: Partial<Record<string, LibraryBookDetails>> = {
  "pride-and-prejudice": {
    status: "Read",
    rating: 5,
    review: "The conversations between Elizabeth and Darcy made me want to reread it.",
    collectionId: classics.id,
  },
  "little-women": { status: "Reading", rating: null, review: "", collectionId: null },
  "the-secret-garden": {
    status: "Want to Read",
    rating: null,
    review: "",
    collectionId: nextUp.id,
  },
  "jane-eyre": {
    status: "Read",
    rating: 4,
    review: "I liked how much of the story turns on Jane making her own choices.",
    collectionId: classics.id,
  },
};

export const mockLibrary: LibraryBook[] = mockBooks.flatMap((book) => {
  const details = sampleDetails[book.id];
  return details ? [{ book, ...details }] : [];
});
