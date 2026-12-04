"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ApiError, requestErrorMessage, requestJson } from "@/lib/api-client";
import type { RecordId } from "@/lib/books";
import { toLibraryBook, type Collection, type LibraryBook, type LibraryBookDetails, type LibraryRow } from "@/lib/library";

type LibraryData = {
  library: LibraryBook[];
  collections: Collection[];
};

type LibraryContextValue = {
  data: LibraryData | null;
  loadError: string | null;
  actionError: string | null;
  pending: boolean;
  retry: () => void;
  updateBook: (id: RecordId, changes: Partial<LibraryBookDetails>) => Promise<boolean>;
  removeBook: (id: RecordId) => Promise<boolean>;
  createCollection: (name: string) => Promise<boolean>;
  deleteCollection: (id: RecordId) => Promise<boolean>;
};

const LibraryContext = createContext<LibraryContextValue | null>(null);

export default function LibraryProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [data, setData] = useState<LibraryData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const mutationInProgress = useRef(false);
  const dataVersion = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const versionAtStart = dataVersion.current;

    async function load() {
      try {
        const [saved, groups] = await Promise.all([
          requestJson<{ books: LibraryRow[] }>("/api/library", { signal }),
          requestJson<{ collections: Collection[] }>("/api/collections", { signal }),
        ]);
        if (signal.aborted || versionAtStart !== dataVersion.current) return;
        setData({ library: saved.books.map(toLibraryBook), collections: groups.collections });
        setLoadError(null);
      } catch (error) {
        if (signal.aborted || versionAtStart !== dataVersion.current) return;
        if (error instanceof ApiError && error.status === 401) {
          router.replace("/login");
          return;
        }
        setLoadError(requestErrorMessage(error, "Could not load your library and collections."));
      }
    }

    void load();
    return () => controller.abort();
  }, [loadAttempt, router]);

  function retry() {
    setLoadError(null);
    setData(null);
    setLoadAttempt((attempt) => attempt + 1);
  }

  async function runMutation(
    action: () => Promise<(current: LibraryData) => LibraryData>,
    fallback: string,
  ) {
    if (mutationInProgress.current) return false;

    mutationInProgress.current = true;
    setPending(true);
    setActionError(null);
    try {
      const update = await action();
      dataVersion.current += 1;
      setData((current) => current && update(current));
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        router.replace("/login");
      } else {
        setActionError(requestErrorMessage(error, fallback));
      }
      return false;
    } finally {
      mutationInProgress.current = false;
      setPending(false);
    }
  }

  function updateBook(id: RecordId, changes: Partial<LibraryBookDetails>) {
    return runMutation(async () => {
      const { collectionId, ...fields } = changes;
      await requestJson(`/api/library/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: { ...fields, collection_id: collectionId },
      });
      return (current) => ({
        ...current,
        library: current.library.map((entry) =>
          entry.id === id ? { ...entry, ...changes } : entry,
        ),
      });
    }, "Could not update this book.");
  }

  function removeBook(id: RecordId) {
    return runMutation(async () => {
      await requestJson(`/api/library/${encodeURIComponent(id)}`, { method: "DELETE" });
      return (current) => ({
        ...current,
        library: current.library.filter((entry) => entry.id !== id),
      });
    }, "Could not remove this book.");
  }

  function createCollection(name: string) {
    return runMutation(async () => {
      const collection = await requestJson<Collection>("/api/collections", {
        method: "POST",
        body: { name: name.trim() },
      });
      return (current) => ({
        ...current,
        collections: [...current.collections, collection],
      });
    }, "Could not create this collection.");
  }

  function deleteCollection(id: RecordId) {
    return runMutation(async () => {
      await requestJson(`/api/collections/${encodeURIComponent(id)}`, { method: "DELETE" });
      return (current) => ({
        collections: current.collections.filter((collection) => collection.id !== id),
        library: current.library.map((entry) =>
          entry.collectionId === id ? { ...entry, collectionId: null } : entry,
        ),
      });
    }, "Could not delete this collection.");
  }

  return (
    <LibraryContext.Provider
      value={{ data, loadError, actionError, pending, retry, updateBook, removeBook, createCollection, deleteCollection }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("Library pages require the shared library provider.");
  return context;
}
