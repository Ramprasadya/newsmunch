import { SiteHeader } from "@/components/site-header"
import { CategoryNav } from "@/components/category-nav"
import { ArticleList } from "@/components/article-list"
import { getAllArticles } from "@/lib/store"
import Link from "next/link"

export default async function HomePage() {
  const articles = await (await getAllArticles()).slice(0, 9)
 console.log(articles)
  return (
    <>
      <SiteHeader />
      <CategoryNav />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <section aria-labelledby="hero" className="mb-8">
          <h1 id="hero" className="text-balance text-2xl font-bold md:text-3xl">
            Trusted news across categories
          </h1>
          <p className="mt-2 max-w-2xl text-pretty text-muted-foreground">
            Breaking stories, deep context, and clear headlines. Explore by category or check the latest below.
          </p>
        </section>

        <section aria-labelledby="latest" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="latest" className="text-xl font-semibold">
              Latest
            </h2>
            <Link href="/category/india" className="text-sm underline underline-offset-4">
              Browse categories
            </Link>
          </div>
          <ArticleList articles={articles} />
        </section>
      </main>
    </>
  )
}
