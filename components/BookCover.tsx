"use client";

import Image from "next/image";
import { useState } from "react";
import type { Book } from "@/lib/books";

export default function BookCover({
  book,
  className = "w-30 sm:w-32",
}: {
  book: Book;
  className?: string;
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const coverUrl = book.cover_url;
  const showCover = coverUrl && coverUrl !== failedUrl && (
    (coverUrl.startsWith("/") && !coverUrl.startsWith("//")) ||
    (/^https?:\/\//i.test(coverUrl) && URL.canParse(coverUrl))
  );

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[2/3] max-w-full overflow-hidden rounded-r-sm bg-[#435443] p-2 pl-3 text-[#fcf1ce] shadow-md ring-1 ring-black/10 ${className}`}
    >
      {showCover ? (
        <Image
          src={coverUrl}
          alt=""
          fill
          unoptimized
          sizes="128px"
          className="object-cover"
          onError={() => setFailedUrl(coverUrl)}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 border border-current/35 px-1 text-center">
          <span className="h-3 w-3 rotate-45 border border-current/70" />
          <span className="font-serif text-base leading-tight font-bold">
            {book.title}
          </span>
          <span className="text-[0.625rem] leading-tight uppercase tracking-wide">
            {book.author}
          </span>
        </div>
      )}
    </div>
  );
}
