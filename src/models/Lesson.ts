import mongoose, { Schema } from "mongoose";

const lessonSchema = new Schema(
  {
    moduleId: { type: Schema.Types.ObjectId, ref: "CourseModule", required: true },
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    title: { type: String, required: true, trim: true },
    content: { type: String }, // Written content or explanation
    videoUrl: { type: String }, // YouTube/Vimeo/Cloudinary video link
    duration: { type: String }, // e.g. "10 mins"
    isFree: { type: Boolean, default: false }, // Allow free preview before enrollment
    resources: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

lessonSchema.index({ moduleId: 1, order: 1 });
lessonSchema.index({ courseId: 1 });

export default mongoose.model("Lesson", lessonSchema);
