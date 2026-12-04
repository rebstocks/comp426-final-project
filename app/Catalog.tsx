"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BookCard from "@/components/BookCard";
import { ApiError, requestErrorMessage, requestJson } from "@/lib/api-client";
import type { Book, RecordId } from "@/lib/books";
import type { LibraryRow } from "@/lib/library";

export default function Catalog({ signedIn }: { signedIn: boolean }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [catalog, setCatalog] = useState<Book[] | null>(null);
  const [savedIds, setSavedIds] = useState<Set<RecordId>>(new Set());
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [pendingId, setPendingId] = useState<RecordId | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const saving = useRef(false);
  const savedVersion = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const versionAtStart = savedVersion.current;

    async function load() {
      try {
        const [results, saved] = await Promise.all([
          requestJson<{ books: Book[] }>("/api/books", { signal }),
          signedIn
            ? requestJson<{ books: LibraryRow[] }>("/api/library", { signal }).catch(() => null)
            : null,
        ]);
        if (signal.aborted) return;
        setCatalog(results.books);
        if (versionAtStart === savedVersion.current) {
          setSavedIds(new Set(saved?.books.map(({ book_id }) => book_id)));
        }
        setLoadError(null);
      } catch (error) {
        if (!signal.aborted) {
          setLoadError(requestErrorMessage(error, "Could not load the catalog."));
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [loadAttempt, signedIn]);

  function retry() {
    setLoadError(null);
    setCatalog(null);
    setLoadAttempt((attempt) => attempt + 1);
  }

  async function addBook(book: Book) {
    if (saving.current || savedIds.has(book.id)) return;
    saving.current = true;
    setPendingId(book.id);
    setActionError(null);
    setFeedback("");

    try {
      try {
        await requestJson("/api/library", { method: "POST", body: { book_id: book.id } });
        setFeedback(`Added ${book.title} to My Library.`);
      } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 409) throw error;
        const saved = await requestJson<{ books: LibraryRow[] }>("/api/library");
        if (!saved.books.some(({ book_id }) => book_id === book.id)) throw error;
        setFeedback(`${book.title} is already in My Library.`);
      }
      savedVersion.current += 1;
      setSavedIds((current) => new Set(current).add(book.id));
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        router.push("/login");
      } else {
        setActionError(requestErrorMessage(error, `Could not add ${book.title} to My Library.`));
      }
    } finally {
      saving.current = false;
      setPendingId(null);
    }
  }

  const query = search.trim().toLowerCase();
  const books = catalog?.filter(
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
          {books && !loadError && (
            <p role="status" className="text-sm text-[#595c51]">
              {books.length} {books.length === 1 ? "book" : "books"}
            </p>
          )}
        </div>
        {actionError && <p role="alert" className="mb-4 text-sm text-[#793f37]">{actionError}</p>}
        {feedback && <p role="status" className="mb-4 text-sm text-[#33432c]">{feedback}</p>}
        {loadError ? (
          <div className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-4">
            <p role="alert" className="text-[#793f37]">{loadError}</p>
            <button type="button" onClick={retry} className="mt-2 text-sm font-medium underline">
              Try again
            </button>
          </div>
        ) : !books ? (
          <p role="status" className="text-[#595c51]">Loading books…</p>
        ) : books.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {books.map((book) => (
              <li key={book.id}>
                <BookCard
                  book={book}
                  saved={savedIds.has(book.id)}
                  pending={pendingId === book.id}
                  disabled={pendingId !== null}
                  onAdd={() => void addBook(book)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-8 text-[#4e5548]">
            {query ? "No books match your search. Try another title or author." : "The catalog is empty."}
          </p>
        )}
      </section>
    </>
  );
}
