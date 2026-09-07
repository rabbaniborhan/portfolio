import { Request, Response } from "express";
import Skill from "../models/Skills";
import { uploadIfBase64 } from "../utils/uploadHelper";

//  Get all skills
export const getSkills = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    const filter: any = category ? { category } : {};
    const skills = await Skill.find(filter).sort({ category: 1, order: 1 }).lean();
    res.json({ success: true, data: skills });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get single skill
export const getSkillById = async (req: Request, res: Response) => {
  try {
    const skill = await Skill.findById(req.params.id).lean();
    if (!skill) {
      return res
        .status(404)
        .json({ success: false, message: "Skill not found" });
    }
    res.json({ success: true, data: skill });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Create skill
export const createSkill = async (req: Request, res: Response) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.id;

    if (payload.icon) {
      payload.icon = await uploadIfBase64(payload.icon, "skills");
    }

    const skill = new Skill(payload);
    await skill.save();
    res.status(201).json({ success: true, data: skill });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Update skill
export const updateSkill = async (req: Request, res: Response) => {
  try {
    const payload = { ...req.body };
    if (payload.icon) {
      payload.icon = await uploadIfBase64(payload.icon, "skills");
    }

    const skill = await Skill.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!skill) {
      return res
        .status(404)
        .json({ success: false, message: "Skill not found" });
    }
    res.json({ success: true, data: skill });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Delete skill
export const deleteSkill = async (req: Request, res: Response) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res
        .status(404)
        .json({ success: false, message: "Skill not found" });
    }
    res.json({ success: true, message: "Skill deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
