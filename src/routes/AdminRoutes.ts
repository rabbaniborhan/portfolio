import { Router } from "express";
import {
  getAdminAnalytics,
  getUsers,
  updateUserRole,
  deleteUser,
} from "../controllers/AdminController";
import { authenticate, requireAdmin } from "../middlewares/auth";

const router = Router();

router.get("/analytics", authenticate as any, requireAdmin as any, getAdminAnalytics as any);
router.get("/users", authenticate as any, requireAdmin as any, getUsers as any);
router.put("/users/:id/role", authenticate as any, requireAdmin as any, updateUserRole as any);
router.delete("/users/:id", authenticate as any, requireAdmin as any, deleteUser as any);

export default router;
