import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.js";
import { orderQuerySchema, orderSchema, orderStatusSchema } from "../validators/order.schema.js";
import { idParamSchema } from "../validators/product.schema.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";

const router = Router();

// Lab 8: mọi route đơn hàng cần đăng nhập
router.use(requireAuth);

// Xem tất cả đơn và đổi trạng thái (bài về nhà Lab 6): chỉ admin
router.get(
  "/",
  requireRole("admin"),
  validate(orderQuerySchema, "query"),
  orderController.getAll
);
router.post("/", validate(orderSchema), orderController.create);
router.get("/my", orderController.getMine); // phải đứng trước /:id
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);
router.patch(
  "/:id/status",
  requireRole("admin"),
  validate(idParamSchema, "params"),
  validate(orderStatusSchema),
  orderController.updateStatus
); // bài về nhà 2 + 3

export default router;
