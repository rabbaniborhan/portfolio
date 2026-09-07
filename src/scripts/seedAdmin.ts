import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../models/User";
import About from "../models/Abouts";
import { hashPassword } from "../utils/crypto";
import * as dns from "node:dns";

// Override Node.js DNS servers for resolving MongoDB Atlas domain
dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "adminpassword123";

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env file");
  process.exit(1);
}

async function seedAdmin() {
  try {
    await mongoose.connect(MONGO_URI!);
    console.log("✅ MongoDB connected successfully!");

    const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });
    if (!existingAdmin) {
      const hashedPassword = hashPassword(ADMIN_PASSWORD);
      await User.create({
        name: "System Admin",
        email: ADMIN_EMAIL,
        password: hashedPassword,
        role: "ADMIN",
      });
      console.log("✅ Admin user seeded successfully!");
    } else {
      console.log(`ℹ️ Admin user already exists: ${ADMIN_EMAIL}`);
    }

    // Seed default About info
    const existingAbout = await About.findOne();
    if (!existingAbout) {
      await About.create({
        name: "Borhan Rabbani",
        title: "Full Stack Engineer",
        bio: "Passionate full-stack developer with 3+ years of experience building scalable digital products. I specialize in the MERN stack, Next.js, and modern backend architectures, crafting clean, maintainable systems that are built to grow.",
        social: {
          github: "https://github.com/rabbaniborhan",
          linkedin: "https://linkedin.com",
          twitter: "https://twitter.com",
          email: "brborhan70@gmail.com",
          website: "http://localhost:3000",
        },
        experience: [
          {
            company: "Tech Solutions",
            position: "Full Stack Developer",
            duration: "2023 - Present",
            description: "Developed and maintained full-stack MERN web applications.",
          }
        ],
        education: [
          {
            institution: "Rajshahi University",
            degree: "B.Sc in Computer Science",
            year: "2019 - 2023",
          }
        ],
        skills: [
          { name: "React", level: 90 },
          { name: "Next.js", level: 85 },
          { name: "Node.js", level: 85 },
          { name: "TypeScript", level: 80 },
          { name: "MongoDB", level: 85 },
        ]
      });
      console.log("✅ Default About info seeded!");
    } else {
      existingAbout.social = {
        ...existingAbout.social,
        email: ADMIN_EMAIL,
      };
      await existingAbout.save();
      console.log(`✅ Existing About info updated with email: ${ADMIN_EMAIL}!`);
    }

    console.log("=========================================");
    console.log("✅ Admin user seeded successfully!");
    console.log(`📧 Email: ${ADMIN_EMAIL}`);
    console.log(`🔑 Password: ${ADMIN_PASSWORD}`);
    console.log("=========================================");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seedAdmin();
