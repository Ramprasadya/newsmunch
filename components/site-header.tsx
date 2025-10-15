"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { categories } from "@/lib/data"

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="font-semibold">
            <span className="sr-only">Home</span>
            <span className="text-lg">NewsMunch</span>
          </Link>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-4">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/category/${c.slug}`}
                    className={cn(
                      "text-sm hover:underline underline-offset-4",
                      pathname?.startsWith(`/category/${c.slug}`) && "text-primary",
                    )}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              {/* <li>
                <Link
                  href="/admin"
                  className={cn("text-sm hover:underline underline-offset-4", pathname === "/admin" && "text-primary")}
                >
                  Admin
                </Link>
              </li> */}
            </ul>
          </nav>
          {/* <Link href="/admin" className="md:hidden text-sm underline underline-offset-4">
            Admin
          </Link> */}
        </div>
      </div>
    </header>
  )
}
