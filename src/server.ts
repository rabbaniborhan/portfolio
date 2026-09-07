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
import authRoutes from "./routes/AuthRoutes";
import productRoutes from "./routes/ProductRoutes";
import courseRoutes from "./routes/CourseRoutes";
import blogRoutes from "./routes/BlogRoutes";
import orderRoutes from "./routes/OrderRoutes";
import adminRoutes from "./routes/AdminRoutes";
import uploadRoutes from "./routes/UploadRoute";
import * as dns from 'node:dns';

// Fix Windows MongoDB Atlas SRV resolution & IPv6 delay
dns.setServers(['8.8.8.8', '8.8.4.4']);
dns.setDefaultResultOrder('ipv4first');

dotenv.config();
const app: Application = express();

// Performance logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`⚡ [API] ${req.method} ${req.originalUrl} - ${Date.now() - start}ms`);
  });
  next();
});

// Middleware
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Database Connection
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/products", productRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/certificate", certificateRoutes);
app.use("/api/testimonial", testimonialRoutes);
app.use("/api/upload", uploadRoutes);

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

