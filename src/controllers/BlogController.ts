import { Response } from "express";
import { AuthenticatedRequest } from "../middlewares/auth";
import Blog from "../models/Blog";
import { uploadIfBase64 } from "../utils/uploadHelper";

export const getBlogs = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { category, search, all } = req.query;
    const filter: any = {};

    // Only filter published: true if all !== "true"
    if (all !== "true") {
      filter.published = true;
    }

    if (category && category !== "All") {
      filter.categories = category;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const posts = await Blog.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, posts });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getBlogBySlug = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const post = await Blog.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { viewsCount: 1 } },
      { new: true }
    );
    if (!post) {
      res.status(404).json({ success: false, message: "Blog post not found" });
      return;
    }
    res.json({ success: true, post });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const reactToBlog = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { type } = req.body; // "likes" | "loves" | "claps"
    const validTypes = ["likes", "loves", "claps"];
    const reactionType = validTypes.includes(type) ? type : "likes";

    const updateField = `reactions.${reactionType}`;
    const post = await Blog.findByIdAndUpdate(
      id,
      { $inc: { [updateField]: 1 } },
      { new: true }
    );

    if (!post) {
      res.status(404).json({ success: false, message: "Blog post not found" });
      return;
    }

    res.json({ success: true, reactions: post.reactions });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addBlogComment = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, comment } = req.body;

    if (!name || !comment) {
      res.status(400).json({ success: false, message: "Name and comment are required" });
      return;
    }

    const post = await Blog.findByIdAndUpdate(
      id,
      {
        $push: {
          comments: {
            name: name.trim(),
            comment: comment.trim(),
            createdAt: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!post) {
      res.status(404).json({ success: false, message: "Blog post not found" });
      return;
    }

    res.json({ success: true, comments: post.comments });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBlogComment = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id, commentId } = req.params;
    const post = await Blog.findByIdAndUpdate(
      id,
      { $pull: { comments: { _id: commentId } } },
      { new: true }
    );

    if (!post) {
      res.status(404).json({ success: false, message: "Blog post not found" });
      return;
    }

    res.json({ success: true, comments: post.comments });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBlog = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.id;

    if (payload.bannerImage) {
      payload.bannerImage = await uploadIfBase64(payload.bannerImage, "blogs");
    }

    const post = await Blog.create(payload);
    res.status(201).json({ success: true, post });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateBlog = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const payload = { ...req.body };
    if (payload.bannerImage) {
      payload.bannerImage = await uploadIfBase64(payload.bannerImage, "blogs");
    }

    const post = await Blog.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!post) {
      res.status(404).json({ success: false, message: "Blog post not found" });
      return;
    }
    res.json({ success: true, post });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteBlog = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const post = await Blog.findByIdAndDelete(req.params.id);
    if (!post) {
      res.status(404).json({ success: false, message: "Blog post not found" });
      return;
    }
    res.json({ success: true, message: "Blog post deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
