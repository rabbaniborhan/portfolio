import mongoose, { Schema } from "mongoose";

const reviewSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const courseSchema = new Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    subtitle: { type: String, trim: true },
    description: { type: String, required: true },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },
    duration: { type: String }, // e.g. "12 hours"
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    coverImage: { type: String },
    instructor: { type: String, default: "Software Developer" },
    faq: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    reviews: [reviewSchema],
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

courseSchema.index({ slug: 1 });

export default mongoose.model("Course", courseSchema);
