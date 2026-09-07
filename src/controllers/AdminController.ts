import { Response } from "express";
import { AuthenticatedRequest } from "../middlewares/auth";
import User from "../models/User";
import Product from "../models/Product";
import Course from "../models/Course";
import Project from "../models/Projects";
import Order from "../models/Order";
import Enrollment from "../models/Enrollment";
import Contact from "../models/Contact";
import Blog from "../models/Blog";
import Testimonial from "../models/Testimonials";

export const getAdminAnalytics = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const totalUsers = await User.countDocuments({ role: "CUSTOMER" });
    const totalProducts = await Product.countDocuments();
    const totalCourses = await Course.countDocuments();
    const totalProjects = await Project.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalBlogs = await Blog.countDocuments();
    const totalTestimonials = await Testimonial.countDocuments();
    const totalContacts = await Contact.countDocuments();
    const unreadContacts = await Contact.countDocuments({ status: "New" });

    // Calculate total revenue
    const paidOrders = await Order.find({ paymentStatus: "PAID" });
    const totalRevenue = paidOrders.reduce((sum, order) => sum + order.totalAmount, 0);

    const totalEnrollments = await Enrollment.countDocuments();

    const recentOrders = await Order.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    const recentUsers = await User.find({ role: "CUSTOMER" })
      .select("name email createdAt")
      .sort({ createdAt: -1 })
      .limit(5);

    const recentContacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      analytics: {
        totalUsers,
        totalProducts,
        totalCourses,
        totalProjects,
        totalOrders,
        totalRevenue,
        totalEnrollments,
        totalBlogs,
        totalTestimonials,
        totalContacts,
        unreadContacts,
        recentOrders,
        recentUsers,
        recentContacts,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUsers = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || "";
    const roleFilter = (req.query.role as string) || "";

    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    if (roleFilter && roleFilter !== "all") {
      query.role = roleFilter.toUpperCase();
    }

    const totalUsers = await User.countDocuments(query);
    const totalPages = Math.ceil(totalUsers / limit) || 1;

    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      success: true,
      users,
      pagination: {
        totalUsers,
        totalPages,
        currentPage: page,
        limit,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateUserRole = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!["ADMIN", "CUSTOMER"].includes(role)) {
      res.status(400).json({ success: false, message: "Invalid role" });
      return;
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select("-password");
    res.json({ success: true, user });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ success: true, message: "User deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
