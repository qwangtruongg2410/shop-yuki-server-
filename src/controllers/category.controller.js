import { products } from "../data/products.js";

// Bài tập về nhà 2 – GET /api/categories: tên danh mục, không trùng
export function getAll(req, res) {
  res.json([...new Set(products.map((p) => p.category))]);
}
