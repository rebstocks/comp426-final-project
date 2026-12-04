import { Suspense, type ReactNode } from "react";
import LibraryProvider from "./LibraryProvider";
import { getAuthUserId } from "@/lib/supabase/server";

async function AccountLibrary({ children }: { children: ReactNode }) {
  const userId = await getAuthUserId();
  return <LibraryProvider key={userId}>{children}</LibraryProvider>;
}

export default function ReadingLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<p role="status">Loading your account…</p>}>
      <AccountLibrary>{children}</AccountLibrary>
    </Suspense>
  );
}
