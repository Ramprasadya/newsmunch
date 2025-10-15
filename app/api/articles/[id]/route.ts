import { NextResponse } from "next/server"
import { getArticleById, updateArticle, deleteArticle } from "@/lib/store"

type Params = { params: { id: string } }

export async function GET(_: Request, { params }: Params) {
  const a = await getArticleById(params.id)
  if (!a) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(a)
}

export async function PATCH(request: Request, { params }: Params) {
  const patch = await request.json().catch(() => ({}))
  const updated = await updateArticle(params.id, patch)
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(updated)
}

export async function DELETE(_: Request, { params }: Params) {
  const ok = await deleteArticle(params.id)
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json({ ok: true })
}
