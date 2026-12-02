import { Suspense } from "react";
import { requireAuth } from "@/lib/supabase/server";
import Collections from "./Collections";

async function PersonalCollections() {
  await requireAuth();
  return <Collections />;
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={<p>Loading collections…</p>}>
      <PersonalCollections />
    </Suspense>
  );
}
