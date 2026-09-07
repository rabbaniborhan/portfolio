import { Response } from "express";
import { AuthenticatedRequest } from "../middlewares/auth";
import Product from "../models/Product";
import { uploadIfBase64, uploadArrayIfBase64 } from "../utils/uploadHelper";

export const getProducts = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { category, type, search } = req.query;
    const filter: any = { published: true };

    if (category && category !== "All") {
      filter.categories = category;
    }
    if (type) {
      filter.type = type;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { subtitle: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductBySlug = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.json({ success: true, product });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.json({ success: true, product });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createProduct = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.id;

    if (payload.coverImage) {
      payload.coverImage = await uploadIfBase64(payload.coverImage, "products");
    }
    if (payload.gallery) {
      payload.gallery = await uploadArrayIfBase64(payload.gallery, "products");
    }

    if (!payload.title || !payload.title.trim()) {
      payload.title = "Untitled Product";
    }
    if (!payload.slug) {
      payload.slug = payload.title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-") + "-" + Date.now();
    }
    if (!payload.description) {
      payload.description = "No description provided.";
    }
    if (payload.price === undefined || payload.price === null || payload.price === "") {
      payload.price = 0;
    } else {
      payload.price = Number(payload.price) || 0;
    }
    if (payload.discountPrice !== undefined && payload.discountPrice !== null && payload.discountPrice !== "") {
      payload.discountPrice = Number(payload.discountPrice) || 0;
    } else {
      delete payload.discountPrice;
    }

    const product = await Product.create(payload);
    res.status(201).json({ success: true, product });
  } catch (error: any) {
    console.error("Create Product Error:", error);
    res.status(400).json({ success: false, message: error.message || "Failed to create product" });
  }
};

export const updateProduct = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const payload = { ...req.body };
    if (payload.coverImage) {
      payload.coverImage = await uploadIfBase64(payload.coverImage, "products");
    }
    if (payload.gallery) {
      payload.gallery = await uploadArrayIfBase64(payload.gallery, "products");
    }
    if (payload.price !== undefined && payload.price !== null && payload.price !== "") {
      payload.price = Number(payload.price) || 0;
    }
    if (payload.discountPrice !== undefined && payload.discountPrice !== null && payload.discountPrice !== "") {
      payload.discountPrice = Number(payload.discountPrice) || 0;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.json({ success: true, product });
  } catch (error: any) {
    console.error("Update Product Error:", error);
    res.status(400).json({ success: false, message: error.message || "Failed to update product" });
  }
};

export const deleteProduct = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addReview = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }

    const review = {
      userId: req.user!.id as any,
      userName: req.user!.email.split("@")[0], // Mock display name from email
      rating: Number(rating),
      comment,
    };

    product.reviews.push(review);
    await product.save();
    res.json({ success: true, product });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
