import { Response } from "express";
import { AuthenticatedRequest } from "../middlewares/auth";
import Order from "../models/Order";
import Enrollment from "../models/Enrollment";
import Product from "../models/Product";
import Course from "../models/Course";

export const createCheckoutSession = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { items, shippingAddress, billingAddress } = req.body;
    const userId = req.user!.id;

    if (!items || items.length === 0) {
      res.status(400).json({ success: false, message: "No items in cart" });
      return;
    }

    let totalAmount = 0;
    const resolvedItems = [];

    // Verify pricing and details
    for (const item of items) {
      if (item.itemType === "Product") {
        const prod = await Product.findById(item.itemId);
        if (!prod) {
          res.status(404).json({ success: false, message: `Product ${item.itemId} not found` });
          return;
        }
        const price = prod.discountPrice || prod.price;
        totalAmount += price * (item.quantity || 1);
        resolvedItems.push({
          itemId: prod._id,
          itemType: "Product",
          title: prod.title,
          price,
          quantity: item.quantity || 1,
        });

        // Deduct stock for physical books
        if (prod.type === "book" && prod.stockQuantity !== undefined) {
          prod.stockQuantity = Math.max(0, prod.stockQuantity - (item.quantity || 1));
          await prod.save();
        }
      } else if (item.itemType === "Course") {
        const course = await Course.findById(item.itemId);
        if (!course) {
          res.status(404).json({ success: false, message: `Course ${item.itemId} not found` });
          return;
        }
        const price = course.discountPrice || course.price;
        totalAmount += price;
        resolvedItems.push({
          itemId: course._id,
          itemType: "Course",
          title: course.title,
          price,
          quantity: 1,
        });
      }
    }

    // Create order with PAID status automatically to mock successful payment
    const order = await Order.create({
      userId,
      items: resolvedItems,
      totalAmount,
      paymentStatus: "PAID",
      orderStatus: "confirmed",
      shippingAddress,
      billingAddress,
      paymentId: "mock_txn_" + Math.random().toString(36).substr(2, 9),
      paymentMethod: "Stripe (Mock)",
    });

    // Grant Access: Create Course Enrollments
    for (const resolvedItem of resolvedItems) {
      if (resolvedItem.itemType === "Course") {
        await Enrollment.findOneAndUpdate(
          { userId, courseId: resolvedItem.itemId },
          { userId, courseId: resolvedItem.itemId, completedLessons: [], progress: 0, completed: false },
          { upsert: true, new: true }
        );
      }
    }

    res.status(201).json({
      success: true,
      message: "Order placed successfully! Access granted.",
      order,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyOrders = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const orders = await Order.find({ userId: req.user!.id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAdminOrders = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const orders = await Order.find().populate("userId", "name email").sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { orderStatus, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404).json({ success: false, message: "Order not found" });
      return;
    }

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();
    res.json({ success: true, order });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
