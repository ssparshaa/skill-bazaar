import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import Category from "../src/models/Category.js";

const categories = [
  {
    id: 'web-development',
    name: 'Web Development',
    icon: '💻',
    description: 'Full-stack development, frontend, backend, and more',
    serviceCount: 1250
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    icon: '🎨',
    description: 'Logo design, branding, UI/UX, and visual content',
    serviceCount: 890
  },
  {
    id: 'writing',
    name: 'Writing & Translation',
    icon: '✍️',
    description: 'Content writing, copywriting, technical writing',
    serviceCount: 670
  },
  {
    id: 'marketing',
    name: 'Digital Marketing',
    icon: '📈',
    description: 'SEO, social media, advertising, and growth strategies',
    serviceCount: 540
  },
  {
    id: 'business',
    name: 'Business Consulting',
    icon: '💼',
    description: 'Strategy, operations, financial planning, and analysis',
    serviceCount: 320
  },
  {
    id: 'video',
    name: 'Video & Animation',
    icon: '🎬',
    description: 'Video editing, motion graphics, animation, and production',
    serviceCount: 450
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Category.insertMany(categories);
  console.log("Categories seeded!");
  mongoose.disconnect();
}

seed();
