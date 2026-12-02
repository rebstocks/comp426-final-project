"use client";

import { useState } from "react";
import BookCard from "@/components/BookCard";
import { mockBooks } from "@/lib/mock-books";

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const books = mockBooks.filter(
    ({ title, author }) =>
      title.toLowerCase().includes(query) || author.toLowerCase().includes(query),
  );

  return (
    <>
      <div className="rounded-xl border border-[#dedfd0] bg-[#eeefe4] px-6 py-8 sm:px-10 sm:py-10">
        <h1 className="font-serif text-4xl tracking-tight sm:text-6xl">
          Book Catalog
        </h1>
        <div role="search" className="mt-6 max-w-xl">
          <label htmlFor="catalog-search" className="sr-only">
            Search by title or author
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 h-3.5 w-3.5 -translate-y-2/3 rounded-full border-2 border-[#596451] after:absolute after:top-2.5 after:left-2.5 after:h-0.5 after:w-1.5 after:rotate-45 after:bg-[#596451]"
            />
            <input
              id="catalog-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by title or author"
              className="w-full rounded-md border border-[#bcc4b0] bg-[#fffdf7] py-3 pr-4 pl-11 placeholder:text-[#676d61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526448]"
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="catalog-books" className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h2 id="catalog-books" className="font-serif text-2xl">
            Books
          </h2>
          <p role="status" className="text-sm text-[#595c51]">
            {books.length} {books.length === 1 ? "book" : "books"}
          </p>
        </div>
        <p id="catalog-availability" className="mb-4 text-sm text-[#595c51]">
          Adding books to your library will be available when the library is
          connected.
        </p>
        {books.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {books.map((book) => (
              <li key={book.id}>
                <BookCard book={book} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-8 text-[#4e5548]">
            No books match your search. Try another title or author.
          </p>
        )}
      </section>
    </>
  );
}
