import { Router } from "express";
import {
  getCourses,
  getCourseBySlug,
  getCourseCurriculum,
  createCourse,
  updateCourse,
  deleteCourse,
  createModule,
  updateModule,
  deleteModule,
  createLesson,
  updateLesson,
  deleteLesson,
  getMyEnrollments,
  getCourseProgress,
  toggleLessonComplete,
} from "../controllers/CourseController";
import { authenticate, optionalAuthenticate, requireAdmin } from "../middlewares/auth";

const router = Router();

// Public routes
router.get("/", getCourses as any);
router.get("/slug/:slug", getCourseBySlug as any);
router.get("/id/:id/curriculum", optionalAuthenticate as any, getCourseCurriculum as any);

// Enrollments and progress
router.get("/my-enrollments", authenticate as any, getMyEnrollments as any);
router.get("/id/:id/progress", authenticate as any, getCourseProgress as any);
router.post("/id/:id/lessons/:lessonId/complete", authenticate as any, toggleLessonComplete as any);

// Admin course management
router.post("/", authenticate as any, requireAdmin as any, createCourse as any);
router.put("/:id", authenticate as any, requireAdmin as any, updateCourse as any);
router.delete("/:id", authenticate as any, requireAdmin as any, deleteCourse as any);

// Admin modules management
router.post("/:id/modules", authenticate as any, requireAdmin as any, createModule as any);
router.put("/modules/:moduleId", authenticate as any, requireAdmin as any, updateModule as any);
router.delete("/modules/:moduleId", authenticate as any, requireAdmin as any, deleteModule as any);

// Admin lessons management
router.post("/:id/modules/:moduleId/lessons", authenticate as any, requireAdmin as any, createLesson as any);
router.put("/lessons/:lessonId", authenticate as any, requireAdmin as any, updateLesson as any);
router.delete("/lessons/:lessonId", authenticate as any, requireAdmin as any, deleteLesson as any);

export default router;
