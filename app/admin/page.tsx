"use client"

import useSWR from "swr"
import { useState } from "react"
import { fetcher } from "@/lib/fetcher"
import type { Article } from "@/lib/types"
import { ArticleForm } from "@/components/admin/article-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function AdminPage() {
  const { data, isLoading, error, mutate } = useSWR<{ items: Article[] }>("/api/articles", fetcher)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function onDelete(id: string) {
    setDeletingId(id)
    await fetch(`/api/articles/${id}`, { method: "DELETE" })
    await mutate()
    setDeletingId(null)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold">Admin Panel</h1>
      <p className="mt-1 text-muted-foreground">Create, manage, and remove articles.</p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Publish new article</CardTitle>
          </CardHeader>
          <CardContent>
            <ArticleForm />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>All articles</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
            {error && <p className="text-sm text-destructive">Failed to load.</p>}
            <ul className="space-y-3">
              {data?.items.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 rounded-md border border-border p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{a.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {a.category} • {new Date(a.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Link href={`/news/${a.id}`} className="text-sm underline underline-offset-4">
                      View
                    </Link>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => onDelete(a.id)}
                      disabled={deletingId === a.id}
                    >
                      {deletingId === a.id ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
