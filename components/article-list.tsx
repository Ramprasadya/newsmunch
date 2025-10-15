import type { Article } from "@/lib/types"
import { ArticleCard } from "./article-card"

export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  )
}
