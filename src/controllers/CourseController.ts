import { Response } from "express";
import { AuthenticatedRequest } from "../middlewares/auth";
import Course from "../models/Course";
import CourseModule from "../models/CourseModule";
import Lesson from "../models/Lesson";
import Enrollment from "../models/Enrollment";

// Course Public Fetch
export const getCourses = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const courses = await Course.find({ published: true }).sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCourseBySlug = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const course = await Course.findOne({ slug: req.params.slug });
    if (!course) {
      res.status(404).json({ success: false, message: "Course not found" });
      return;
    }
    res.json({ success: true, course });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCourseCurriculum = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    let isEnrolled = false;
    if (userId) {
      const enrollment = await Enrollment.findOne({ userId, courseId: id });
      if (enrollment) isEnrolled = true;
    }

    const modules = await CourseModule.find({ courseId: id }).sort({ order: 1 }).lean();
    const rawLessons = await Lesson.find({ courseId: id }).sort({ order: 1 }).lean();

    // Security Protection: Allow first 2 lessons as Free Demo Previews! If student is NOT enrolled, mask videoUrl for remaining locked lessons!
    const lessons = rawLessons.map((les, index) => {
      const isDemoLesson = index < 2 || les.isFree === true;

      if (isEnrolled || isDemoLesson) {
        return { ...les, isFree: isDemoLesson, isLocked: false };
      }
      return {
        ...les,
        videoUrl: "",
        content: "Enroll in this course to unlock full video lesson and notes.",
        isLocked: true,
      };
    });

    res.json({ success: true, modules, lessons, isEnrolled });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

import { uploadIfBase64 } from "../utils/uploadHelper";

// Course Admin CRUD
export const createCourse = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.id;

    if (payload.coverImage) {
      payload.coverImage = await uploadIfBase64(payload.coverImage, "courses");
    }

    const course = await Course.create(payload);
    res.status(201).json({ success: true, course });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCourse = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const payload = { ...req.body };
    if (payload.coverImage) {
      payload.coverImage = await uploadIfBase64(payload.coverImage, "courses");
    }

    const course = await Course.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!course) {
      res.status(404).json({ success: false, message: "Course not found" });
      return;
    }
    res.json({ success: true, course });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCourse = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await Course.findByIdAndDelete(id);
    await CourseModule.deleteMany({ courseId: id });
    await Lesson.deleteMany({ courseId: id });
    res.json({ success: true, message: "Course and its syllabus deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Module Admin CRUD
export const createModule = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { title, order } = req.body;
    const courseId = req.params.id;
    const module = await CourseModule.create({ courseId, title, order });
    res.status(201).json({ success: true, module });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateModule = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const module = await CourseModule.findByIdAndUpdate(req.params.moduleId, req.body, {
      new: true,
    });
    res.json({ success: true, module });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteModule = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { moduleId } = req.params;
    await CourseModule.findByIdAndDelete(moduleId);
    await Lesson.deleteMany({ moduleId });
    res.json({ success: true, message: "Module and lessons deleted" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Lesson Admin CRUD
export const createLesson = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { title, content, videoUrl, duration, resources, isFree, order } = req.body;
    const { id, moduleId } = req.params; // id is courseId
    const lesson = await Lesson.create({
      courseId: id,
      moduleId,
      title,
      content,
      videoUrl,
      duration,
      resources,
      isFree: Boolean(isFree),
      order,
    });
    res.status(201).json({ success: true, lesson });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateLesson = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const lesson = await Lesson.findByIdAndUpdate(req.params.lessonId, req.body, { new: true });
    res.json({ success: true, lesson });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteLesson = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    await Lesson.findByIdAndDelete(req.params.lessonId);
    res.json({ success: true, message: "Lesson deleted" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Student Progress
export const getMyEnrollments = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const enrollments = await Enrollment.find({ userId: req.user!.id }).populate("courseId");
    res.json({ success: true, enrollments });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCourseProgress = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const enrollment = await Enrollment.findOne({
      userId: req.user!.id,
      courseId: req.params.id,
    });
    if (!enrollment) {
      res.status(404).json({ success: false, message: "Not enrolled in this course" });
      return;
    }
    res.json({ success: true, enrollment });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleLessonComplete = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id, lessonId } = req.params;
    const userId = req.user!.id;

    let enrollment = await Enrollment.findOne({ userId, courseId: id });
    if (!enrollment) {
      res.status(404).json({ success: false, message: "Enrollment not found" });
      return;
    }

    const index = enrollment.completedLessons.indexOf(lessonId as any);
    if (index > -1) {
      // Mark incomplete
      enrollment.completedLessons.splice(index, 1);
    } else {
      // Mark complete
      enrollment.completedLessons.push(lessonId as any);
    }

    // Calculate progress percentage
    const totalLessonsCount = await Lesson.countDocuments({ courseId: id });
    enrollment.progress = totalLessonsCount > 0 
      ? Math.round((enrollment.completedLessons.length / totalLessonsCount) * 100)
      : 0;

    if (enrollment.progress >= 100) {
      enrollment.completed = true;
    } else {
      enrollment.completed = false;
    }

    await enrollment.save();
    res.json({ success: true, enrollment });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
