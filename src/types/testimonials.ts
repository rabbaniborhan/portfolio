import { Document } from "mongoose";

/* ---------- Testimonials ---------- */
export interface ITestimonial extends Document {
  name: string;
  role?: string;
  company?: string;
  message: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}
