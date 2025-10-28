import { Document } from "mongoose";

/* ---------- Certificates ---------- */
export interface ICertificate extends Document {
  title: string;
  issuer: string;
  issueDate: Date;
  expirationDate?: Date;
  credentialId?: string;
  credentialUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
