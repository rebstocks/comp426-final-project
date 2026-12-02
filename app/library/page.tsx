"use client";

import { useState } from "react";
import LibraryBookCard from "@/components/LibraryBookCard";
import { readingStatuses, type LibraryBookDetails } from "@/lib/library";
import { mockLibrary } from "@/lib/mock-library";

const filters = ["All", ...readingStatuses] as const;

export default function LibraryPage() {
  const [library, setLibrary] = useState(mockLibrary);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visibleBooks =
    filter === "All"
      ? library
      : library.filter((entry) => entry.status === filter);

  function updateBook(id: string, changes: Partial<LibraryBookDetails>) {
    setLibrary((current) =>
      current.map((entry) =>
        entry.book.id === id ? { ...entry, ...changes } : entry,
      ),
    );
  }

  function removeBook(id: string) {
    setLibrary((current) => current.filter((entry) => entry.book.id !== id));
  }

  return (
    <>
      <div className="rounded-xl border border-[#dedfd0] bg-[#eeefe4] px-6 py-8 sm:px-10 sm:py-10">
        <h1 className="font-serif text-4xl tracking-tight sm:text-6xl">
          My Library
        </h1>
        <p className="mt-3 text-sm text-[#4e5548]">
          Preview with sample books. Changes reset when you reload.
        </p>
      </div>

      <section aria-labelledby="library-books" className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="library-books" className="font-serif text-2xl">
            Saved books
          </h2>
          <p role="status" className="text-sm text-[#595c51]">
            {visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter by reading status"
          className="mb-5 flex flex-wrap gap-2"
        >
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className="rounded-md border border-[#bcc4b0] bg-[#fffdf7] px-3 py-2 text-sm font-medium text-[#33432c] hover:bg-[#e9ede1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526448] aria-pressed:border-[#526448] aria-pressed:bg-[#526448] aria-pressed:text-white"
            >
              {option}
            </button>
          ))}
        </div>

        {visibleBooks.length > 0 ? (
          <ul className="grid gap-5 lg:grid-cols-2">
            {visibleBooks.map((entry) => (
              <li key={entry.book.id}>
                <LibraryBookCard
                  entry={entry}
                  onChange={(changes) => updateBook(entry.book.id, changes)}
                  onRemove={() => removeBook(entry.book.id)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-8 text-[#4e5548]">
            {library.length === 0
              ? "Your preview library is empty."
              : "No books match this reading status."}
          </p>
        )}
      </section>
    </>
  );
}
