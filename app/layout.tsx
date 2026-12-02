import type { Metadata } from "next";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import { getAuthUserId } from "@/lib/supabase/server";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bookmarked",
  description: "Discover books and keep track of what you read with Bookmarked.",
};

async function AccountNav() {
  return <Nav signedIn={Boolean(await getAuthUserId())} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-[#f8f6ee] text-[#272c25]">
        <Suspense fallback={<Nav />}>
          <AccountNav />
        </Suspense>
        <main className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-8 sm:pt-12">
          {children}
        </main>
      </body>
    </html>
  );
}
