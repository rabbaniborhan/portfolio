import { Document } from "mongoose";

/* Social links */
export interface ISocial {
  github?: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
  website?: string;
}

/* Work experience */
export interface IExperience {
  company: string;
  position: string;
  duration: string;
  description: string;
}

/* Education */
export interface IEducation {
  institution: string;
  degree: string;
  duration: string;
  description: string;
}

/* About document */
export interface IAbout extends Document {
  name: string;
  bio: string;
  title: string;
  profileImage?: string;
  resume?: string;
  social: ISocial;
  experience: IExperience[];
  education: IEducation[];
  createdAt: Date;
  updatedAt: Date;
}
