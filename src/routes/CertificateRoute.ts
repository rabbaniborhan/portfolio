import express from "express";
import {
  createCertificate,
  deleteCertificate,
  getCertificateById,
  getCertificates,
  updateCertificate,
} from "../controllers/CertificateController";

const router = express.Router();

// Routes
router.post("/", createCertificate);
router.get("/", getCertificates);
router.get("/:id", getCertificateById);
router.put("/:id", updateCertificate);
router.delete("/:id", deleteCertificate);

export default router;
