import { Suspense } from "react";
import { requireAuth } from "@/lib/supabase/server";

async function Collections() {
  await requireAuth();

  return (
    <div className="rounded-xl border border-[#dedfd0] bg-[#eeefe4] p-6 sm:p-10">
      <h1 className="font-serif text-4xl tracking-tight">Collections</h1>
      <p className="mt-3 max-w-prose text-[#4e5548]">
        You’ll be able to create and delete collections and organize your saved
        books in them.
      </p>
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={<p>Loading collections…</p>}>
      <Collections />
    </Suspense>
  );
}
