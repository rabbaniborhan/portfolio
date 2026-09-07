import { Document } from "mongoose";

export interface IProjectImage {
  url: string;
  alt: string;
}

export type ProjectCategory = "web" | "mobile" | "design" | "other";
export type ProjectStatus = "completed" | "running" | "planning" | "ongoing" | "archived";

export interface IProject extends Document {
  title: string;
  slug?: string;
  description: string;
  shortDescription?: string;
  technologies: string[];
  images: IProjectImage[];
  thumbnail: string;
  demoUrl?: string;
  githubUrl?: string;
  category: ProjectCategory;
  featured: boolean;
  contribution?: string;
  challenges?: string;
  status: ProjectStatus;
  startDate?: Date;
  endDate?: Date;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
