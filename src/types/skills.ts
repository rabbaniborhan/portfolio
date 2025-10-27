import { Document } from "mongoose";

export type SkillCategory =
  | "frontend"
  | "backend"
  | "database"
  | "tools"
  | "design"
  | "other";

export interface ISkill extends Document {
  name: string;
  category: SkillCategory;
  proficiency: number; // 0-100
  icon?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
