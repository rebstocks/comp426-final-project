"use client";

import { useState } from "react";
import LibraryBookCard from "@/components/LibraryBookCard";
import { readingStatuses, readingStatusLabels } from "@/lib/library";
import { useLibrary } from "../LibraryProvider";

const filters = ["All", ...readingStatuses] as const;

export default function Library() {
  const { data, loadError, actionError, pending, retry, updateBook, removeBook } = useLibrary();
  const library = data?.library ?? [];
  const collections = data?.collections ?? [];
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visibleBooks =
    filter === "All"
      ? library
      : library.filter((entry) => entry.status === filter);

  return (
    <>
      <div className="rounded-xl border border-[#dedfd0] bg-[#eeefe4] px-6 py-8 sm:px-10 sm:py-10">
        <h1 className="font-serif text-4xl tracking-tight sm:text-6xl">
          My Library
        </h1>
      </div>

      <section aria-labelledby="library-books" className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="library-books" className="font-serif text-2xl">
            Saved books
          </h2>
          {data && !loadError && (
            <p role="status" className="text-sm text-[#595c51]">
              {visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"}
            </p>
          )}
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
              {option === "All" ? "All" : readingStatusLabels[option]}
            </button>
          ))}
        </div>

        {actionError && <p role="alert" className="mb-4 text-sm text-[#793f37]">{actionError}</p>}
        {loadError ? (
          <div className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-4">
            <p role="alert" className="text-[#793f37]">{loadError}</p>
            <button type="button" onClick={retry} className="mt-2 text-sm font-medium underline">
              Try again
            </button>
          </div>
        ) : !data ? (
          <p role="status" className="text-[#595c51]">Loading saved books…</p>
        ) : visibleBooks.length > 0 ? (
          <ul className="grid gap-5 lg:grid-cols-2">
            {visibleBooks.map((entry) => (
              <li key={entry.id}>
                <LibraryBookCard
                  entry={entry}
                  collections={collections}
                  pending={pending}
                  onChange={(changes) => updateBook(entry.id, changes)}
                  onRemove={() => removeBook(entry.id)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-8 text-[#4e5548]">
            {library.length === 0
              ? "Your library is empty. Add a book from the catalog."
              : "No books match this reading status."}
          </p>
        )}
      </section>
    </>
  );
}
