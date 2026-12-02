import { Suspense } from "react";
import { requireAuth } from "@/lib/supabase/server";
import Library from "./Library";

async function PersonalLibrary() {
  await requireAuth();
  return <Library />;
}

export default function LibraryPage() {
  return (
    <Suspense fallback={<p>Loading your library…</p>}>
      <PersonalLibrary />
    </Suspense>
  );
}
