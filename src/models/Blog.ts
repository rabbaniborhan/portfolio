import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    comment: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const blogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    content: { type: String, required: true },
    author: { type: String, default: "Software Developer" },
    bannerImage: { type: String },
    categories: [{ type: String }],
    tags: [{ type: String }],
    readTime: { type: String }, // e.g. "5 mins"
    viewsCount: { type: Number, default: 0 },
    reactions: {
      likes: { type: Number, default: 0 },
      loves: { type: Number, default: 0 },
      claps: { type: Number, default: 0 },
    },
    comments: [commentSchema],
    seo: {
      title: { type: String },
      description: { type: String },
      keywords: [{ type: String }],
    },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);
