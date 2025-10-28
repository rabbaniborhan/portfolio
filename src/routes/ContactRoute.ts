import express from "express";
import {
  createContact,
  deleteContact,
  getContactById,
  getContacts,
  updateContactStatus,
} from "../controllers/ContactController";

const router = express.Router();

router.post("/", createContact);
router.get("/", getContacts);
router.get("/:id", getContactById);
router.patch("/:id", updateContactStatus);
router.delete("/:id", deleteContact);

export default router;
