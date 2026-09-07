import { Router } from "express";
import { register, login, logout, getMe, forgotPassword, resetPassword, changePassword } from "../controllers/AuthController";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.post("/register", register as any);
router.post("/login", login as any);
router.post("/logout", logout as any);
router.get("/me", authenticate as any, getMe as any);
router.post("/forgot-password", forgotPassword as any);
router.post("/reset-password", resetPassword as any);
router.post("/change-password", authenticate as any, changePassword as any);

export default router;
