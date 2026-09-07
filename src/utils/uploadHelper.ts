import cloudinary from "../config/cloudinary";

/**
 * Uploads a Base64 image string or URL to Cloudinary if it is Base64 data.
 * Returns the short Cloudinary HTTPS URL string.
 */
export async function uploadIfBase64(imageStr: string | undefined, folder: string = "portfolio"): Promise<string> {
  if (!imageStr || typeof imageStr !== "string") return imageStr || "";

  // If already a standard http/https URL, return it directly without re-uploading
  if (imageStr.startsWith("http://") || imageStr.startsWith("https://")) {
    return imageStr;
  }

  // If it's a Base64 data URL
  if (imageStr.startsWith("data:") || imageStr.length > 500) {
    try {
      const result = await cloudinary.uploader.upload(imageStr, {
        folder: `portfolio_${folder}`,
        resource_type: "auto",
      });
      return result.secure_url;
    } catch (error) {
      console.error("Cloudinary Base64 Auto-Upload Failed:", error);
      // Return empty string instead of raw 64-bit base64 data to keep DB lightweight
      return "";
    }
  }

  return imageStr;
}

/**
 * Helper to process arrays of image strings (URLs or Base64).
 */
export async function uploadArrayIfBase64(images: any[], folder: string = "portfolio"): Promise<any[]> {
  if (!Array.isArray(images)) return [];
  const processed = await Promise.all(
    images.map(async (item) => {
      if (typeof item === "string") {
        return await uploadIfBase64(item, folder);
      } else if (item && typeof item === "object" && item.url) {
        const uploadedUrl = await uploadIfBase64(item.url, folder);
        return { ...item, url: uploadedUrl };
      }
      return item;
    })
  );
  return processed;
}
