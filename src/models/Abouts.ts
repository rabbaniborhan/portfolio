import mongoose, { Schema } from "mongoose";
import { IAbout } from "../types/about";

const aboutSchema = new Schema<IAbout>(
  {
    name: {
      type: String,
      default: "Borhan Rabbani",
    },
    bio: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: "Full Stack Developer",
    },
    profileImage: String,
    resume: String,
    social: {
      github: String,
      linkedin: String,
      twitter: String,
      email: String,
      website: String,
    },
    experience: [
      {
        company: String,
        position: String,
        duration: String,
        description: String,
      },
    ],
    education: [
      {
        institution: String,
        degree: String,
        duration: String,
        description: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IAbout>("About", aboutSchema);
