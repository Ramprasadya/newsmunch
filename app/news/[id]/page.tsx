import { SiteHeader } from "@/components/site-header"
import { CategoryNav } from "@/components/category-nav"
import { getArticleById } from "@/lib/store"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

type Params = { id: string }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const a = await getArticleById(params.id)
  return {
    title: a ? `${a.title} - NewsMunch` : "NewsMunch Article",
    description: a?.excerpt || a?.content.slice(0, 140),
  }
}

export default async function ArticlePage({ params }: { params: Params }) {
  const article = await getArticleById(params.id)
  if (!article) return notFound()

  return (
    <>
      <SiteHeader />
      <CategoryNav />
      <main className="mx-auto max-w-3xl px-4 py-6">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{article.category}</p>
        <h1 className="mt-1 text-balance text-3xl font-bold">{article.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{new Date(article.createdAt).toLocaleString()}</p>
        <img
          src={article.imageUrl || "/placeholder.svg?height=300&width=800&query=article%20image"}
          alt={article.title}
          className="mt-6 h-64 w-full rounded-md object-cover"
        />
        <article className="prose mt-6 max-w-none prose-p:leading-relaxed">
          <p className="text-pretty">{article.content}</p>
        </article>
      </main>
    </>
  )
}
