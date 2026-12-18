import pool from "../config/db.js";
import { HttpError } from "../utils/HttpError.js";

// Tạo đơn hàng trong một TRANSACTION: hoặc tất cả thành công, hoặc không có gì thay đổi
export async function create({ customerName, phone, address, items, userId = null }) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    let total = 0;
    const lines = [];
    for (const { productId, quantity } of items) {
      // FOR UPDATE: khóa dòng sản phẩm cho tới khi commit, tránh hai người mua cùng lúc
      const [rows] = await conn.query(
        "SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE",
        [productId]
      );
      const product = rows[0];
      if (!product) throw new HttpError(400, `Sản phẩm #${productId} không tồn tại`);
      if (product.stock < quantity) {
        throw new HttpError(409, `"${product.name}" chỉ còn ${product.stock} sản phẩm`);
      }
      total += product.price * quantity; // giá lấy từ CSDL, không tin giá client gửi lên
      lines.push({ ...product, quantity });
    }

    const [result] = await conn.query(
      `INSERT INTO orders (user_id, customer_name, phone, address, total)
       VALUES (?, ?, ?, ?, ?)`,
      [userId, customerName, phone, address, total]
    );
    const orderId = result.insertId;

    for (const line of lines) {
      await conn.query(
        "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [orderId, line.id, line.quantity, line.price]
      );
      await conn.query("UPDATE products SET stock = stock - ? WHERE id = ?", [line.quantity, line.id]);
    }

    await conn.commit();
    return findById(orderId);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

export async function findById(id) {
  const [orders] = await pool.query(
    `SELECT id, user_id AS userId, customer_name AS customerName, phone, address,
            total, status, created_at AS createdAt
     FROM orders WHERE id = ?`,
    [id]
  );
  const order = orders[0];
  if (!order) return undefined;

  const [items] = await pool.query(
    `SELECT oi.product_id AS productId, p.name, oi.quantity, oi.unit_price AS unitPrice
     FROM order_items oi JOIN products p ON p.id = oi.product_id
     WHERE oi.order_id = ?`,
    [id]
  );
  return { ...order, items };
}

// Lab 8: đơn hàng của một người dùng
export async function findByUser(userId) {
  const [rows] = await pool.query(
    `SELECT id, total, status, created_at AS createdAt
     FROM orders WHERE user_id = ? ORDER BY id DESC`,
    [userId]
  );
  return rows;
}

// Bài tập về nhà 1: danh sách đơn, lọc theo trạng thái (nếu có)
export async function findAll({ status }) {
  const where = status ? "WHERE status = ?" : "";
  const [rows] = await pool.query(
    `SELECT id, customer_name AS customerName, phone, total, status, created_at AS createdAt
     FROM orders ${where}
     ORDER BY id DESC`,
    status ? [status] : []
  );
  return rows;
}

// Bài tập về nhà 2 + 3: đổi trạng thái đơn; chuyển sang "cancelled" thì cộng lại tồn kho.
// Làm trong một transaction để đơn và tồn kho luôn khớp nhau.
export async function updateStatus(id, status) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Khóa dòng đơn hàng: hai người cùng hủy một đơn thì chỉ cộng kho một lần
    const [rows] = await conn.query("SELECT id, status FROM orders WHERE id = ? FOR UPDATE", [id]);
    const order = rows[0];
    if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");

    if (order.status !== status) {
      if (order.status === "cancelled") {
        throw new HttpError(409, "Đơn đã hủy, không đổi trạng thái được nữa");
      }
      if (order.status === "done" && status === "cancelled") {
        throw new HttpError(409, "Đơn đã giao xong, không hủy được");
      }

      if (status === "cancelled") {
        const [items] = await conn.query(
          "SELECT product_id, quantity FROM order_items WHERE order_id = ?",
          [id]
        );
        for (const item of items) {
          await conn.query("UPDATE products SET stock = stock + ? WHERE id = ?", [
            item.quantity,
            item.product_id,
          ]);
        }
      }

      await conn.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
    }

    await conn.commit();
    return findById(id);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}
