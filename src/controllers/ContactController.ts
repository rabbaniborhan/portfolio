import { Request, Response } from "express";
import Contact from "../models/Contact";

//  Create contact message
export const createContact = async (req: Request, res: Response) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.id;

    const contact = new Contact({
      ...payload,
      ipAddress: req.ip,
    });
    await contact.save();
    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: contact,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Get all contact messages
export const getContacts = async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    const filter: any = status ? { status } : {};
    const messages = await Contact.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get single contact message
export const getContactById = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.json({ success: true, data: contact });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Update contact status
export const updateContactStatus = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.json({ success: true, data: contact });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Delete contact message
export const deleteContact = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.json({ success: true, message: "Message deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
