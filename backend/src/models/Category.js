import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  icon: { type: String },
  description: { type: String },
  serviceCount: { type: Number, default: 0 }
});

export default mongoose.model("Category", CategorySchema);
