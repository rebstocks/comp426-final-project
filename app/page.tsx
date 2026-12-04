import { Suspense } from "react";
import { getAuthUserId } from "@/lib/supabase/server";
import Catalog from "./Catalog";

async function AccountCatalog() {
  const userId = await getAuthUserId();
  return <Catalog key={userId} signedIn={userId !== null} />;
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<p role="status">Loading catalog…</p>}>
      <AccountCatalog />
    </Suspense>
  );
}
