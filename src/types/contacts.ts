import { Document } from "mongoose";

export type ContactStatus = "new" | "read" | "replied" | "archived";

export interface IContact extends Document {
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: ContactStatus;
  ipAddress?: string;
  createdAt: Date;
  updatedAt: Date;
}
