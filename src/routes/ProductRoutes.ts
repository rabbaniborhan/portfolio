import { Router } from "express";
import {
  getProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
} from "../controllers/ProductController";
import { authenticate, requireAdmin } from "../middlewares/auth";

const router = Router();

router.get("/", getProducts as any);
router.get("/slug/:slug", getProductBySlug as any);
router.get("/id/:id", getProductById as any);

router.post("/", authenticate as any, requireAdmin as any, createProduct as any);
router.put("/:id", authenticate as any, requireAdmin as any, updateProduct as any);
router.delete("/:id", authenticate as any, requireAdmin as any, deleteProduct as any);

router.post("/:id/reviews", authenticate as any, addReview as any);

export default router;
