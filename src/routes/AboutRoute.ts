import express from "express";
import {
  createOrUpdateAbout,
  deleteAbout,
  getAbout,
} from "../controllers/AboutController";

const router = express.Router();

router.get("/", getAbout);
router.post("/", createOrUpdateAbout);
router.delete("/", deleteAbout);

export default router;
