import { Request, Response } from "express";
import Certificate from "../models/Certificates";

//  Create certificate
export const createCertificate = async (req: Request, res: Response) => {
  try {
    const certificate = new Certificate(req.body);
    await certificate.save();
    res.status(201).json({ success: true, data: certificate });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Get all certificates
export const getCertificates = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    const filter: any = category ? { category } : {};
    const certificates = await Certificate.find(filter).sort({ issueDate: -1 });
    res.json({ success: true, data: certificates });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single certificate by ID
export const getCertificateById = async (req: Request, res: Response) => {
  try {
    const certificate = await Certificate.findById(req.params.id);
    if (!certificate) {
      return res
        .status(404)
        .json({ success: false, message: "Certificate not found" });
    }
    res.json({ success: true, data: certificate });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update certificate
export const updateCertificate = async (req: Request, res: Response) => {
  try {
    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!certificate) {
      return res
        .status(404)
        .json({ success: false, message: "Certificate not found" });
    }
    res.json({ success: true, data: certificate });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Delete certificate
export const deleteCertificate = async (req: Request, res: Response) => {
  try {
    const certificate = await Certificate.findByIdAndDelete(req.params.id);
    if (!certificate) {
      return res
        .status(404)
        .json({ success: false, message: "Certificate not found" });
    }
    res.json({ success: true, message: "Certificate deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
