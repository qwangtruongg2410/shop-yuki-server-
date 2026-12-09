import { products, generateId } from "../data/products.js";

// Số hợp lệ cho giá / tồn kho: kiểu number, là số nguyên, không âm
const isValidAmount = (value) => Number.isInteger(value) && value >= 0;

// GET /api/products?keyword=akko&category=Bàn phím
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = keyword.toLowerCase();
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(kw) && (!category || p.category === category)
  );
  res.json(result);
}

// GET /api/products/:id
export function getById(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// POST /api/products
export function create(req, res) {
  // Express 5: không gửi body thì req.body là undefined, nên thêm "?? {}"
  const { name, price, category, stock = 0 } = req.body ?? {};
  if (!name || typeof price !== "number" || price < 0 || !category) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  const product = { id: generateId(), name, price, category, stock };
  products.push(product);
  res.status(201).json(product); // 201 Created
}

// PUT /api/products/:id
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const body = req.body ?? {};
  // Bài tập về nhà 3: kiểm tra dữ liệu giống create (chỉ kiểm tra trường có gửi lên)
  if (body.name !== undefined && (typeof body.name !== "string" || !body.name.trim())) {
    return res.status(400).json({ message: "name không được để trống" });
  }
  if (body.price !== undefined && (typeof body.price !== "number" || body.price < 0)) {
    return res.status(400).json({ message: "price phải là số không âm" });
  }
  if (body.stock !== undefined && !isValidAmount(body.stock)) {
    return res.status(400).json({ message: "stock phải là số nguyên không âm" });
  }
  if (body.category !== undefined && !body.category) {
    return res.status(400).json({ message: "category không được để trống" });
  }
  products[index] = { ...products[index], ...body, id: products[index].id };
  res.json(products[index]);
}

// Bài tập về nhà 1 – PATCH /api/products/:id/stock, body { "stock": số }
export function updateStock(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const { stock } = req.body ?? {};
  if (!isValidAmount(stock)) {
    return res.status(400).json({ message: "stock phải là số nguyên không âm" });
  }
  product.stock = stock;
  res.json(product);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  products.splice(index, 1);
  res.status(204).end(); // 204 No Content
}
