import { SiteHeader } from "@/components/site-header"
import { CategoryNav } from "@/components/category-nav"
import { ArticleList } from "@/components/article-list"
import { categories } from "@/lib/data"
import { getArticlesByCategory } from "@/lib/store"
import type { Metadata } from "next"

type Params = { slug: string }

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const cat = categories.find((c) => c.slug === params.slug)
  return {
    title: cat ? `${cat.name} News` : "Category",
    description: `Latest ${cat?.name ?? ""} news and updates`,
  }
}

export default async function CategoryPage({ params }: { params: Params }) {
  const cat = categories.find((c) => c.slug === params.slug)
  const list = await getArticlesByCategory(params.slug)

  return (
    <>
      <SiteHeader />
      <CategoryNav />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="text-balance text-2xl font-bold md:text-3xl">{cat?.name ?? "Category"}</h1>
        <p className="mt-2 text-muted-foreground">
          {list.length} article{list.length === 1 ? "" : "s"}
        </p>
        <div className="mt-6">
          <ArticleList articles={list} />
        </div>
      </main>
    </>
  )
}
