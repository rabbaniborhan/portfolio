import { Router } from "express";
import {
  createCheckoutSession,
  getMyOrders,
  getAdminOrders,
  updateOrderStatus,
} from "../controllers/OrderController";
import { authenticate, requireAdmin } from "../middlewares/auth";

const router = Router();

router.post("/checkout", authenticate as any, createCheckoutSession as any);
router.get("/my-orders", authenticate as any, getMyOrders as any);
router.get("/admin-orders", authenticate as any, requireAdmin as any, getAdminOrders as any);
router.put("/:id/status", authenticate as any, requireAdmin as any, updateOrderStatus as any);

export default router;
