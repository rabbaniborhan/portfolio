import { Request, Response } from "express";
import cloudinary from "../config/cloudinary";
import { uploadIfBase64 } from "../utils/uploadHelper";

export const uploadImage = async (req: Request, res: Response) => {
  try {
    const base64Data = req.body?.file || req.body?.image || req.body?.data;

    // 1. Handle Base64 string payload
    if (base64Data && typeof base64Data === "string" && base64Data.startsWith("data:")) {
      const secureUrl = await uploadIfBase64(base64Data, "uploads");
      return res.json({
        success: true,
        url: secureUrl,
      });
    }

    // 2. Handle Multer file buffer upload
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image file or base64 data provided" });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "portfolio_uploads",
        resource_type: "auto",
      },
      (error, result) => {
        if (error || !result) {
          console.error("Cloudinary Upload Error:", error);
          return res.status(500).json({ success: false, message: error?.message || "Cloudinary upload failed" });
        }

        res.json({
          success: true,
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );

    uploadStream.end(req.file.buffer);
  } catch (error: any) {
    console.error("Upload Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
