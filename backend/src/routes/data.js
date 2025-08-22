import multer from "multer";
import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Service from "../models/Service.js";
import Review from "../models/Review.js";
import Category from "../models/Category.js";

const router = express.Router();

// GET /api/users/me
router.get("/users/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }
    const token = authHeader.replace("Bearer ", "");
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key");
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ user });
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid token" });
  }
});

// GET /api/categories
router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
});

// GET /api/users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

// GET /api/services
router.get("/services", async (req, res) => {
  try {
    const services = await Service.find().populate("owner");
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch services" });
  }
});

// GET /api/services/:id
router.get("/services/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate("owner");
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch service" });
  }
});

// GET /api/reviews
router.get("/reviews", async (req, res) => {
  try {
    const reviews = await Review.find().populate("service author");
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
});

// PATCH /api/users/:id
router.patch("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update profile" });
  }
});

const upload = multer({ storage: multer.memoryStorage() });
// POST /api/users/:id/avatar
router.post("/users/:id/avatar", upload.single("avatar"), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    // For demo: store image as base64 string in avatarUrl
    user.avatarUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    await user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ success: false, message: "Avatar upload failed" });
  }
});

export default router;
