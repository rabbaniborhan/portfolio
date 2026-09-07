import express from "express";
import {
  createContact,
  deleteContact,
  getContactById,
  getContacts,
  updateContactStatus,
} from "../controllers/ContactController";
import { authenticate, requireAdmin } from "../middlewares/auth";

const router = express.Router();

router.post("/", createContact);
router.get("/", authenticate as any, requireAdmin as any, getContacts as any);
router.get("/:id", authenticate as any, requireAdmin as any, getContactById as any);
router.patch("/:id", authenticate as any, requireAdmin as any, updateContactStatus as any);
router.put("/:id", authenticate as any, requireAdmin as any, updateContactStatus as any);
router.delete("/:id", authenticate as any, requireAdmin as any, deleteContact as any);

export default router;

