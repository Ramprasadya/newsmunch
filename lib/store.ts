import type { Article } from "./types"
import type { CategorySlug } from "./data"
import { getDb } from "./mongodb"
import { revalidatePath } from "next/cache"

const COLLECTION = "articles"

let seeded = false

async function ensureIndexes() {
  const db = await getDb()
  const col = db.collection(COLLECTION)
  await Promise.all([
    col.createIndex({ id: 1 }, { unique: true }),
    col.createIndex({ createdAt: -1 }),
    col.createIndex({ category: 1, createdAt: -1 }),
    // col.createIndex({ title: "text", content: "text" }),
  ])
}

async function ensureSeed() {
  if (seeded) return
  const db = await getDb()
  const col = db.collection<Article>(COLLECTION)
  const count = await col.countDocuments()
  if (count > 0) {
    seeded = true
    return
  }

  const now = Date.now()
  const sample = [
    {
      title: "Parliament passes key reform bill",
      content:
        "In a landmark session, Parliament passed a comprehensive reform bill aimed at improving governance and transparency across ministries.",
      category: "india",
    },
    {
      title: "Global markets react to central bank cues",
      content:
        "Stocks fluctuated as global investors assessed the latest policy signals from major central banks amid inflation concerns.",
      category: "business",
    },
    {
      title: "Tech innovators unveil AI breakthroughs",
      content:
        "At a leading conference, startups showcased practical AI applications transforming healthcare, education, and public services.",
      category: "tech",
    },
    {
      title: "National team clinches dramatic victory",
      content:
        "A nail-biting finish saw the national side edge out opponents in a thriller, sparking celebrations across the stadium.",
      category: "sports",
    },
    {
      title: "Critically acclaimed film tops weekend box office",
      content:
        "The new release drew packed theatres nationwide, buoyed by strong word-of-mouth and standout performances.",
      category: "entertainment",
    },
    {
      title: "Global summit addresses climate adaptation",
      content: "Leaders committed to actionable steps for resilient infrastructure and equitable funding mechanisms.",
      category: "world",
    },
  ] as Array<{ title: string; content: string; category: CategorySlug }>

  const docs: Article[] = sample.map((s, i) => ({
    id: String(now - i),
    title: s.title,
    content: s.content,
    excerpt: s.content.slice(0, 140) + "...",
    category: s.category,
    imageUrl: "/news-cover.jpg",
    createdAt: now - i * 60000,
  }))

  await col.insertMany(docs, { ordered: true })
  seeded = true
}

export async function getAllArticles(): Promise<Article[]> {
  await ensureIndexes()
  await ensureSeed()
  const db = await getDb()
  revalidatePath("/")
  return db.collection<Article>(COLLECTION).find({}).sort({ createdAt: -1 }).toArray()
}

export async function getArticlesByCategory(category: string): Promise<Article[]> {
  await ensureIndexes()
  await ensureSeed()
  const db = await getDb()
  return db.collection<Article>(COLLECTION).find({ category }).sort({ createdAt: -1 }).toArray()
}

export async function getArticleById(id: string): Promise<Article | undefined> {
  await ensureIndexes()
  await ensureSeed()
  const db = await getDb()
  const doc = await db.collection<Article>(COLLECTION).findOne({ id })
  return doc || undefined
}

export async function createArticle(input: {
  title: string
  content: string
  category: string
  imageUrl?: string
}): Promise<Article> {
  await ensureIndexes()
  await ensureSeed()
  const db = await getDb()
  const now = Date.now()
  const article: Article = {
    id: String(now),
    title: input.title,
    content: input.content,
    excerpt: input.content.slice(0, 140) + "...",
    category: input.category,
    imageUrl: input.imageUrl,
    createdAt: now,
  }
  await db.collection<Article>(COLLECTION).insertOne(article)
  return article
}

export async function updateArticle(id: string, patch: Partial<Article>): Promise<Article | undefined> {
  await ensureIndexes()
  await ensureSeed()
  const db = await getDb()

  const toSet: Partial<Article> = { ...patch }
  if (patch.content && !patch.excerpt) {
    toSet.excerpt = patch.content.slice(0, 140) + "..."
  }

  await db.collection<Article>(COLLECTION).updateOne({ id }, { $set: toSet })
  const updated = await db.collection<Article>(COLLECTION).findOne({ id })
  revalidatePath("/")
  return updated || undefined
}

export async function deleteArticle(id: string): Promise<boolean> {
  await ensureIndexes()
  await ensureSeed()
  const db = await getDb()
  const res = await db.collection<Article>(COLLECTION).deleteOne({ id })
  return res.deletedCount === 1
}
