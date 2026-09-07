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

const productSchema = new Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    slug: { type: String, trim: true },
    subtitle: { type: String, trim: true },
    description: { type: String, required: [true, "Description is required"] },
    type: {
      type: String,
      default: "template",
    },
    categories: [{ type: String }],
    price: { type: Number, required: [true, "Price is required"] },
    discountPrice: { type: Number },
    coverImage: { type: String, default: "" },
    gallery: [{ type: String }],
    fileUrl: { type: String },
    stockQuantity: { type: Number, default: 0 },
    features: [{ type: String }],
    tableOfContents: { type: String },
    pages: { type: Number },
    reviews: [reviewSchema],
    faq: [
      {
        question: { type: String },
        answer: { type: String },
      },
    ],
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

productSchema.index({ type: 1 });

export default mongoose.model("Product", productSchema);
