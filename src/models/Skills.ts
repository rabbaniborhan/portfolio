import mongoose, { Schema } from "mongoose";
import { ISkill } from "../types/skills";

const skillSchema = new Schema<ISkill>(
  {
    name: {
      type: String,
      required: [true, "Skill name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["frontend", "backend", "database", "tools", "design", "other"],
    },
    proficiency: {
      type: Number,
      min: 0,
      max: 100,
      default: 50,
    },
    icon: String,
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for fast queries
skillSchema.index({ category: 1, order: 1 });

export default mongoose.model<ISkill>("Skill", skillSchema);
