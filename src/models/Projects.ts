import mongoose, { Schema } from "mongoose";
import { IProject } from "../types/projects";

const projectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
    },
    shortDescription: {
      type: String,
      maxlength: 200,
    },
    technologies: [
      {
        type: String,
        required: true,
      },
    ],
    images: [
      {
        url: String,
        alt: String,
      },
    ],
    thumbnail: {
      type: String,
      required: true,
    },
    demoUrl: String,
    githubUrl: String,
    category: {
      type: String,
      enum: ["web", "mobile", "design", "other"],
      default: "web",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["completed", "ongoing", "archived"],
      default: "completed",
    },
    startDate: Date,
    endDate: Date,
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
projectSchema.index({ featured: 1, order: 1 });
projectSchema.index({ category: 1 });

export default mongoose.model<IProject>("Project", projectSchema);
