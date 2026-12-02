"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Catalog" },
  { href: "/library", label: "My Library" },
  { href: "/collections", label: "Collections" },
  { href: "/login", label: "Login" },
];

export default function Nav() {
  const pathname = usePathname();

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
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="block rounded-md px-2.5 py-2 text-sm font-medium whitespace-nowrap text-[#4e5548] hover:bg-[#e9ede1] aria-[current=page]:bg-[#e9ede1] aria-[current=page]:text-[#33432c] sm:px-3"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
