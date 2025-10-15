"use client"

import type React from "react"

import { useState } from "react"
import useSWR from "swr"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { fetcher } from "@/lib/fetcher"
import { categories } from "@/lib/data"
import type { Article } from "@/lib/types"

export function ArticleForm() {
  const router = useRouter()
  const { mutate } = useSWR<{ items: Article[] }>("/api/articles", fetcher)

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState(categories[0]?.slug || "india")
  const [imageUrl, setImageUrl] = useState("")

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch("/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        content,
        category,
        imageUrl: imageUrl || undefined,
      }),
    })
    if (res.ok) {
      setTitle("")
      setContent("")
      setImageUrl("")
      setCategory(categories[0]?.slug || "india")
      await mutate()
      router.refresh()
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-2">
        <label className="text-sm" htmlFor="title">
          Title
        </label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter headline"
        />
      </div>
      <div className="grid gap-2">
        <label className="text-sm" htmlFor="category">
          Category
        </label>
        <select
          id="category"
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          value={category}
          onChange={(e:any) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <label className="text-sm" htmlFor="imageUrl">
          Image URL (optional)
        </label>
        <Input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
      </div>
      <div className="grid gap-2">
        <label className="text-sm" htmlFor="content">
          Content
        </label>
        <Textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={6}
          placeholder="Write the story..."
        />
      </div>
      <Button type="submit" className="w-full">
        Publish
      </Button>
    </form>
  )
}
