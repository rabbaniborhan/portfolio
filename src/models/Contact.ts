import mongoose, { Schema } from "mongoose";
import { IContact } from "../types/contacts";

const contactSchema = new Schema<IContact>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    subject: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Message is required"],
    },
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
    ipAddress: String,
  },
  {
    timestamps: true,
  }
);

// Index for fast queries by status and latest messages
contactSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model<IContact>("Contact", contactSchema);
