import mongoose, { Schema } from "mongoose";

const courseModuleSchema = new Schema(
  {
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

courseModuleSchema.index({ courseId: 1, order: 1 });

export default mongoose.model("CourseModule", courseModuleSchema);
