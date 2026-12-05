import { client } from "./client"

// Offset pagination: skip = (page - 1) * limit
export async function fetchProducts({ limit = 12, skip = 0, signal } = {}) {
  const { data } = await client.get("/products", {
    params: { limit, skip, select: "title,price,thumbnail,category" },
    signal,
  })
  return data // { products, total, skip, limit }
}
