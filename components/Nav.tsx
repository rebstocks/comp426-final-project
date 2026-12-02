"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState } from "react";
import { signOut } from "@/app/login/actions";

const links = [
  { href: "/", label: "Catalog" },
  { href: "/library", label: "My Library", prefetch: false },
  { href: "/collections", label: "Collections", prefetch: false },
  { href: "/login", label: "Login" },
];

const linkStyle =
  "block rounded-md px-2.5 py-2 text-sm font-medium whitespace-nowrap text-[#4e5548] hover:bg-[#e9ede1] aria-[current=page]:bg-[#e9ede1] aria-[current=page]:text-[#33432c] sm:px-3";

export default function Nav({ signedIn = false }: { signedIn?: boolean }) {
  const pathname = usePathname();
  const [error, logout, pending] = useActionState(signOut, "");

  return (
    <header className="border-b border-[#e6e2d7] bg-[#fffdf7]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8"
      >
        <Link
          href="/"
          className="flex w-fit items-center gap-2.5 font-serif text-2xl font-bold tracking-tight text-[#282d25]"
        >
          <span
            aria-hidden="true"
            className="h-6 w-4 bg-[#526448] [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]"
          />
          Bookmarked
        </Link>

        <ul className="flex flex-wrap items-center gap-x-1 gap-y-2 sm:gap-x-2">
          {links
            .filter(({ href }) => !signedIn || href !== "/login")
            .map(({ href, label, prefetch }) => (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={prefetch}
                  aria-current={pathname === href ? "page" : undefined}
                  className={linkStyle}
                >
                  {label}
                </Link>
              </li>
            ))}
          {signedIn && (
            <li>
              <form action={logout}>
                <button type="submit" disabled={pending} className={linkStyle}>
                  {pending ? "Logging out…" : "Logout"}
                </button>
              </form>
              {error && (
                <p role="alert" className="text-sm text-[#793f37]">{error}</p>
              )}
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
