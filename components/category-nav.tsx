import Link from "next/link"
import { categories } from "@/lib/data"

export function CategoryNav() {
  return (
    <nav aria-label="Categories" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4">
        <ul className="flex gap-4 overflow-x-auto py-2">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <Link href={`/category/${c.slug}`} className="text-sm text-foreground/80 hover:text-foreground">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
