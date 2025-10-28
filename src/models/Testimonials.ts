import mongoose, { Schema } from "mongoose";
import { ITestimonial } from "../types/testimonials";

const testimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, trim: true },
    company: { type: String, trim: true },
    message: { type: String, required: true },
    avatar: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<ITestimonial>("Testimonial", testimonialSchema);
