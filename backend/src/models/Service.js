import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String },
  tags: [String],
  price: { type: Number, required: true },
  currency: { type: String, default: "USD" },
  deliveryTimeDays: { type: Number },
  images: [String],
  level: { type: String },
  averageRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  completedOrders: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Service", ServiceSchema);
