import * as Order from "../models/order.model.js";
import { HttpError } from "../utils/HttpError.js";

export async function create(req, res) {
  // userId luôn lấy từ token, không bao giờ lấy từ body client gửi lên
  const order = await Order.create({ ...req.valid.body, userId: req.user.id });
  res.status(201).json(order);
}

export async function getMine(req, res) {
  res.json(await Order.findByUser(req.user.id));
}

export async function getById(req, res) {
  const order = await Order.findById(req.valid.params.id);
  // Xem đơn của người khác: trả 404 thay vì 403 để không lộ đơn đó có tồn tại
  if (!order || (order.userId !== req.user.id && req.user.role !== "admin")) {
    throw new HttpError(404, "Không tìm thấy đơn hàng");
  }
  res.json(order);
}

// Bài tập về nhà 1
export async function getAll(req, res) {
  res.json(await Order.findAll(req.valid.query));
}

// Bài tập về nhà 2 + 3
export async function updateStatus(req, res) {
  res.json(await Order.updateStatus(req.valid.params.id, req.valid.body.status));
}
