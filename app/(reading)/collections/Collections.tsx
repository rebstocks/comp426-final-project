"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useLibrary } from "../LibraryProvider";

export default function Collections() {
  const { data, loadError, actionError, pending, retry, createCollection, deleteCollection } =
    useLibrary();
  const collections = data?.collections ?? [];
  const library = data?.library ?? [];
  const [name, setName] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim() && await createCollection(name)) setName("");
  }

  return (
    <>
      <div className="rounded-xl border border-[#dedfd0] bg-[#eeefe4] px-6 py-8 sm:px-10 sm:py-10">
        <h1 className="font-serif text-4xl tracking-tight sm:text-6xl">
          Collections
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex max-w-xl flex-col gap-3 rounded-xl border border-[#e6e2d7] bg-[#fffdf7] p-5 sm:flex-row sm:items-end"
      >
        <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm font-medium">
          Collection name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            disabled={!data || !!loadError || pending}
            className="w-full rounded-md border border-[#bcc4b0] bg-[#fffdf7] px-3 py-2 text-base font-normal focus-visible:outline-2 focus-visible:outline-[#526448]"
          />
        </label>
        <button
          type="submit"
          disabled={!data || !!loadError || pending || !name.trim()}
          className="rounded-md bg-[#526448] px-4 py-2 text-base font-medium text-white hover:bg-[#43543a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526448] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Create collection
        </button>
      </form>
      {actionError && <p role="alert" className="mt-3 text-sm text-[#793f37]">{actionError}</p>}

      <section aria-labelledby="saved-collections" className="mt-8 sm:mt-10">
        <h2 id="saved-collections" className="font-serif text-2xl">
          Your collections
        </h2>
        <p className="mt-1 mb-5 text-sm text-[#595c51]">
          Assign saved books from{" "}
          <Link
            href="/library"
            prefetch={false}
            className="font-medium text-[#33432c] underline underline-offset-4"
          >
            My Library
          </Link>
          .
        </p>

        {loadError ? (
          <div className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-4">
            <p role="alert" className="text-[#793f37]">{loadError}</p>
            <button type="button" onClick={retry} className="mt-2 text-sm font-medium underline">
              Try again
            </button>
          </div>
        ) : !data ? (
          <p role="status" className="text-[#595c51]">Loading collections…</p>
        ) : collections.length === 0 ? (
          <p className="rounded-lg border border-[#e6e2d7] bg-[#fffdf7] px-5 py-8 text-[#4e5548]">
            You haven’t created any collections yet.
          </p>
        ) : (
          <ul className="grid items-start gap-5 lg:grid-cols-2">
            {collections.map((collection) => {
              const books = library.filter(
                (entry) => entry.collectionId === collection.id,
              );

              return (
                <li
                  key={collection.id}
                  className="overflow-hidden rounded-xl border border-[#e6e2d7] bg-[#fffdf7]"
                >
                  <div className="flex items-start justify-between gap-4 bg-[#f0ede3] px-5 py-4">
                    <h3 className="min-w-0 font-serif text-xl leading-snug font-bold [overflow-wrap:anywhere]">
                      {collection.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => void deleteCollection(collection.id)}
                      disabled={pending}
                      className="shrink-0 rounded-sm py-1 text-sm font-medium text-[#793f37] underline underline-offset-4 hover:text-[#542923] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                    >
                      Delete<span className="sr-only"> {collection.name}</span>
                    </button>
                  </div>
                  {books.length === 0 ? (
                    <p className="px-5 py-4 text-sm text-[#595c51]">
                      No books in this collection yet.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#e6e2d7] px-5">
                      {books.map(({ book }) => (
                        <li key={book.id} className="py-3">
                          <p className="font-medium">{book.title}</p>
                          <p className="text-sm text-[#595c51]">{book.author}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
