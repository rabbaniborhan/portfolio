import { Request, Response } from "express";
import Testimonial from "../models/Testimonials";
import { uploadIfBase64 } from "../utils/uploadHelper";

// Get all testimonials
export const getTestimonials = async (req: Request, res: Response) => {
  try {
    const { featured } = req.query;
    const filter: any = featured ? { featured: featured === "true" } : {};
    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: testimonials });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single testimonial
export const getTestimonialById = async (req: Request, res: Response) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res
        .status(404)
        .json({ success: false, message: "Testimonial not found" });
    }
    res.json({ success: true, data: testimonial });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create testimonial
export const createTestimonial = async (req: Request, res: Response) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.id;

    if (payload.avatar) {
      payload.avatar = await uploadIfBase64(payload.avatar, "testimonials");
    }
    if (payload.image) {
      payload.avatar = await uploadIfBase64(payload.image, "testimonials");
    }

    const testimonial = new Testimonial(payload);
    await testimonial.save();
    res.status(201).json({ success: true, data: testimonial });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update testimonial
export const updateTestimonial = async (req: Request, res: Response) => {
  try {
    const payload = { ...req.body };
    if (payload.avatar) {
      payload.avatar = await uploadIfBase64(payload.avatar, "testimonials");
    }
    if (payload.image) {
      payload.avatar = await uploadIfBase64(payload.image, "testimonials");
    }

    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      payload,
      { new: true, runValidators: true }
    );
    if (!testimonial) {
      return res
        .status(404)
        .json({ success: false, message: "Testimonial not found" });
    }
    res.json({ success: true, data: testimonial });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete testimonial
export const deleteTestimonial = async (req: Request, res: Response) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      return res
        .status(404)
        .json({ success: false, message: "Testimonial not found" });
    }
    res.json({ success: true, message: "Testimonial deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
