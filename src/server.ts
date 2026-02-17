import cors from "cors";
import dotenv from "dotenv";
import express, { Application, NextFunction, Request, Response } from "express";
import { connectDB } from "./config/db";
import aboutRoutes from "./routes/AboutRoute";
import certificateRoutes from "./routes/CertificateRoute";
import contactRoutes from "./routes/ContactRoute";
import projectRoutes from "./routes/ProjectsRoutes";
import skillRoutes from "./routes/SkillsRoutes";
import testimonialRoutes from "./routes/TestimonialRoute";
dotenv.config();
const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
connectDB();

// Routes
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/certificate", certificateRoutes);
app.use("/api/testimonial", testimonialRoutes);

// Health check
app.get("/", (req: Request, res: Response) => {
  res.json("Portfolio API is running");
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
