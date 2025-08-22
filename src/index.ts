import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDB } from "./db/connect";

dotenv.config();

const app = express();

// Security & middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());

// Rate limit example
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Example test route
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// TODO: add more routes
// app.use("/api/services", servicesRouter);

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI!);
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error("❌ Failed to start server:", err);
  }
};

start();
