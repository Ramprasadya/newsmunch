import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import type { Article } from "@/lib/types"

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/news/${article.id}`} className="block">
        <img
          src={article.imageUrl || "/placeholder.svg?height=180&width=320&query=news%20cover"}
          alt={article.title}
          className="h-40 w-full object-cover"
        />
        <CardContent className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{article.category}</p>
          <h3 className="mt-1 line-clamp-2 text-base font-semibold">{article.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{article.excerpt || article.content}</p>
        </CardContent>
      </Link>
    </Card>
  )
}
