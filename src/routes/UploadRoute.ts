import express from "express";
import multer from "multer";
import { uploadImage } from "../controllers/UploadController";

const router = express.Router();

// Memory storage for multer
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

router.post("/", upload.single("file"), uploadImage);

export default router;
