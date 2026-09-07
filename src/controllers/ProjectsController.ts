import { Request, Response } from "express";
import mongoose from "mongoose";
import Project from "../models/Projects";
import { uploadIfBase64, uploadArrayIfBase64 } from "../utils/uploadHelper";

export const getAllProjects = async (req: Request, res: Response) => {
  try {
    console.time("PROJECTS_TOTAL");

    const { category, featured } = req.query;
    const filter: any = {};

    if (category) filter.category = category;
    if (featured) filter.featured = featured === "true";

    console.time("PROJECTS_DB_QUERY");

    const projects = await Project.find(filter)
      .sort({
        order: 1,
        createdAt: -1,
      })
      .lean();

    console.timeEnd("PROJECTS_DB_QUERY");

    console.log("Project count:", projects.length);

    res.json({
      success: true,
      data: projects,
    });

    console.timeEnd("PROJECTS_TOTAL");
  } catch (error: any) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get single project
export const getProjectById = async (req: Request, res: Response) => {
  try {
    const project = await Project.findById(req.params.id).lean();
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create project
export const createProject = async (req: Request, res: Response) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.id;

    if (payload.thumbnail) {
      payload.thumbnail = await uploadIfBase64(payload.thumbnail, "projects");
    }
    if (payload.images) {
      payload.images = await uploadArrayIfBase64(payload.images, "projects");
    }

    const project = new Project(payload);
    await project.save();
    res.status(201).json({ success: true, data: project });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update project
export const updateProject = async (req: Request, res: Response) => {
  try {
    const payload = { ...req.body };
    if (payload.thumbnail) {
      payload.thumbnail = await uploadIfBase64(payload.thumbnail, "projects");
    }
    if (payload.images) {
      payload.images = await uploadArrayIfBase64(payload.images, "projects");
    }

    const project = await Project.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    res.json({ success: true, data: project });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete project
export const deleteProject = async (req: Request, res: Response) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    res.json({ success: true, message: "Project deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
