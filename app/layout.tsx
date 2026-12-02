import type { Metadata } from "next";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bookmarked",
  description: "Discover books and keep track of what you read with Bookmarked.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-[#f8f6ee] text-[#272c25]">
        <Nav />
        <main className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-8 sm:pt-12">
          {children}
        </main>
      </body>
    </html>
  );
}
