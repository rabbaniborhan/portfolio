import { Router } from "express";
import {
  getBlogs,
  getBlogBySlug,
  reactToBlog,
  addBlogComment,
  deleteBlogComment,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/BlogController";
import { authenticate, requireAdmin } from "../middlewares/auth";

const router = Router();

router.get("/", getBlogs as any);
router.get("/slug/:slug", getBlogBySlug as any);
router.post("/:id/react", reactToBlog as any);
router.post("/:id/comment", addBlogComment as any);
router.delete("/:id/comment/:commentId", authenticate as any, requireAdmin as any, deleteBlogComment as any);

router.post("/", authenticate as any, requireAdmin as any, createBlog as any);
router.put("/:id", authenticate as any, requireAdmin as any, updateBlog as any);
router.delete("/:id", authenticate as any, requireAdmin as any, deleteBlog as any);

export default router;
