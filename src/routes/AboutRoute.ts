import express from "express";
import {
  createOrUpdateAbout,
  deleteAbout,
  editAbout,
  getAbout,
} from "../controllers/AboutController";

const router = express.Router();

router.get("/", getAbout);
router.put("/", createOrUpdateAbout); // full replace/upsert
router.patch("/", editAbout); // <-- new partial update route
router.delete("/", deleteAbout);

export default router;
