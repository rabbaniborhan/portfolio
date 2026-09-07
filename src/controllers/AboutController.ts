import { Request, Response } from "express";
import About from "../models/Abouts";

//  Get about info
export const getAbout = async (req: Request, res: Response) => {
  try {
    const about = await About.findOne().lean();
    res.json({ success: true, data: about });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Create or update about info
export const createOrUpdateAbout = async (req: Request, res: Response) => {
  try {
    let about = await About.findOne();

    if (about) {
      about = await About.findByIdAndUpdate(about._id, req.body, { new: true });
    } else {
      about = new About(req.body);
      await about.save();
    }

    res.json({ success: true, data: about });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Delete about info
export const deleteAbout = async (req: Request, res: Response) => {
  try {
    const about = await About.findOne();
    if (!about) {
      return res
        .status(404)
        .json({ success: false, message: "About info not found" });
    }
    await About.findByIdAndDelete(about._id);
    res.json({ success: true, message: "About info deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const editAbout = async (req: Request, res: Response) => {
  try {
    const about = await About.findOne();
    if (!about) {
      return res.status(404).json({
        success: false,
        message: "About info not found",
      });
    }

    // Use Mongoose's set method to update only provided fields
    about.set(req.body);
    await about.save();

    res.json({ success: true, data: about });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
