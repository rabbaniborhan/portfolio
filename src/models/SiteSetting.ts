import mongoose, { Schema } from "mongoose";

const siteSettingSchema = new Schema(
  {
    siteName: { type: String, default: "Developer Portfolio" },
    logo: { type: String },
    seo: {
      defaultTitle: { type: String },
      defaultDescription: { type: String },
      keywords: [{ type: String }],
    },
    socialLinks: {
      github: String,
      linkedin: String,
      twitter: String,
      youtube: String,
      instagram: String,
    },
    footerText: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("SiteSetting", siteSettingSchema);
