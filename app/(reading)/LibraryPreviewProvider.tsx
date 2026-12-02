"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Collection, LibraryBook, LibraryBookDetails } from "@/lib/library";
import { mockCollections, mockLibrary } from "@/lib/mock-library";

type PreviewData = {
  library: LibraryBook[];
  collections: Collection[];
};

type PreviewContext = PreviewData & {
  updateBook: (id: string, changes: Partial<LibraryBookDetails>) => void;
  removeBook: (id: string) => void;
  createCollection: (name: string) => void;
  deleteCollection: (id: string) => void;
};

const LibraryPreviewContext = createContext<PreviewContext | null>(null);

export default function LibraryPreviewProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PreviewData>({
    library: mockLibrary,
    collections: mockCollections,
  });

  function updateBook(id: string, changes: Partial<LibraryBookDetails>) {
    setData((current) => {
      if (
        changes.collectionId &&
        !current.collections.some((collection) => collection.id === changes.collectionId)
      ) {
        return current;
      }

      return {
        ...current,
        library: current.library.map((entry) =>
          entry.book.id === id ? { ...entry, ...changes } : entry,
        ),
      };
    });
  }

  function removeBook(id: string) {
    setData((current) => ({
      ...current,
      library: current.library.filter((entry) => entry.book.id !== id),
    }));
  }

  function createCollection(name: string) {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const collection = { id: crypto.randomUUID(), name: trimmedName };
    setData((current) => ({
      ...current,
      collections: [...current.collections, collection],
    }));
  }

  function deleteCollection(id: string) {
    setData((current) => ({
      collections: current.collections.filter((collection) => collection.id !== id),
      library: current.library.map((entry) =>
        entry.collectionId === id ? { ...entry, collectionId: null } : entry,
      ),
    }));
  }

  return (
    <LibraryPreviewContext.Provider
      value={{ ...data, updateBook, removeBook, createCollection, deleteCollection }}
    >
      {children}
    </LibraryPreviewContext.Provider>
  );
}

export function useLibraryPreview() {
  const preview = useContext(LibraryPreviewContext);
  if (!preview) throw new Error("Library preview requires its shared provider.");
  return preview;
}
