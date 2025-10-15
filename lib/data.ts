export const categories = [
  { slug: "india", name: "India" },
  { slug: "world", name: "World" },
  { slug: "business", name: "Business" },
  { slug: "entertainment", name: "Entertainment" },
  { slug: "sports", name: "Sports" },
  { slug: "tech", name: "Tech" },
] as const

export type CategorySlug = (typeof categories)[number]["slug"]
