import mongoose, { Schema } from "mongoose";

const orderItemSchema = new Schema({
  itemId: { type: Schema.Types.ObjectId, required: true },
  itemType: { type: String, enum: ["Product", "Course"], required: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
});

const orderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED", "CANCELLED", "REFUNDED"],
      default: "PENDING",
    },
    orderStatus: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "delivered"],
      default: "pending",
    },
    shippingAddress: {
      fullName: String,
      addressLine1: String,
      addressLine2: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
      phone: String,
    },
    billingAddress: {
      fullName: String,
      email: String,
      addressLine1: String,
      city: String,
      postalCode: String,
      country: String,
    },
    paymentId: { type: String }, // Session/Transaction ID from Stripe
    paymentMethod: { type: String, default: "Stripe" },
  },
  { timestamps: true }
);

orderSchema.index({ userId: 1 });
orderSchema.index({ paymentStatus: 1 });

export default mongoose.model("Order", orderSchema);
