import { NextResponse } from "next/server"
import { getAllArticles, createArticle } from "@/lib/store"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category") || undefined
  const q = searchParams.get("q")?.toLowerCase() || undefined

  let items = await getAllArticles()
  if (category) items = items.filter((a) => a.category === category)
  if (q) {
    items = items.filter((a) => a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q))
  }

  return NextResponse.json({ items })
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body?.title || !body?.content || !body?.category) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }
  const article = await createArticle({
    title: body.title,
    content: body.content,
    category: body.category,
    imageUrl: body.imageUrl,
  })
  return NextResponse.json(article, { status: 201 })
}
