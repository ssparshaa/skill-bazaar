import mongoose from "mongoose";
import dotenv from "dotenv";
import Service from "../src/models/Service.js";
import User from "../src/models/User.js";
dotenv.config();

const mockServices = [
  {
    title: 'I will build a modern React web application with TypeScript',
    description: 'Get a professional, responsive web application built with the latest React technologies. I specialize in creating scalable, maintainable code with TypeScript, modern UI libraries, and best practices.',
    category: 'Web Development',
    subcategory: 'Frontend Development',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
    price: 1500,
    currency: 'USD',
    deliveryTimeDays: 14,
    images: ['https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop'],
    level: 'Expert',
    averageRating: 4.9,
    reviewCount: 42,
    completedOrders: 156,
    createdAt: '2024-01-15T00:00:00.000Z'
  },
  {
    title: 'I will design a stunning brand identity and logo package',
    description: 'Transform your business with a professional brand identity. This package includes logo design, color palette, typography guide, and brand guidelines to help your business stand out.',
    category: 'Graphic Design',
    subcategory: 'Logo Design',
    tags: ['Logo Design', 'Brand Identity', 'Adobe Illustrator', 'Brand Guidelines'],
    price: 800,
    currency: 'USD',
    deliveryTimeDays: 7,
    images: ['https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop'],
    level: 'Expert',
    averageRating: 4.8,
    reviewCount: 38,
    completedOrders: 89,
    createdAt: '2024-01-20T00:00:00.000Z'
  },
  {
    title: 'I will write engaging blog content and SEO articles',
    description: 'Boost your online presence with high-quality, SEO-optimized content. I create engaging articles that rank well in search engines and resonate with your target audience.',
    category: 'Writing & Translation',
    subcategory: 'Content Writing',
    tags: ['SEO Writing', 'Blog Posts', 'Content Strategy', 'Copywriting'],
    price: 250,
    currency: 'USD',
    deliveryTimeDays: 5,
    images: ['https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=400&fit=crop'],
    level: 'Intermediate',
    averageRating: 4.7,
    reviewCount: 65,
    completedOrders: 124,
    createdAt: '2024-01-25T00:00:00.000Z'
  },
  {
    title: 'I will provide comprehensive business strategy consulting',
    description: 'Get expert guidance to grow your business. I offer strategic planning, market analysis, competitive research, and actionable recommendations to achieve your business goals.',
    category: 'Business Consulting',
    subcategory: 'Strategy Consulting',
    tags: ['Business Strategy', 'Market Analysis', 'Growth Planning', 'Consulting'],
    price: 2000,
    currency: 'USD',
    deliveryTimeDays: 10,
    images: ['https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop'],
    level: 'Expert',
    averageRating: 4.9,
    reviewCount: 28,
    completedOrders: 78,
    createdAt: '2024-02-01T00:00:00.000Z'
  },
  {
    title: 'I will create a full-stack MERN application with authentication',
    description: 'Complete web application development using MongoDB, Express, React, and Node.js. Includes user authentication, database design, API development, and deployment.',
    category: 'Web Development',
    subcategory: 'Full Stack Development',
    tags: ['MERN Stack', 'Authentication', 'API Development', 'Database Design'],
    price: 3000,
    currency: 'USD',
    deliveryTimeDays: 21,
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop'],
    level: 'Expert',
    averageRating: 4.9,
    reviewCount: 35,
    completedOrders: 67,
    createdAt: '2024-02-05T00:00:00.000Z'
  },
  {
    title: 'I will design a modern UI/UX for your mobile app',
    description: 'Create intuitive and beautiful mobile app designs. Includes user research, wireframing, prototyping, and high-fidelity mockups optimized for iOS and Android.',
    category: 'Graphic Design',
    subcategory: 'UI/UX Design',
    tags: ['Mobile Design', 'UI/UX', 'Prototyping', 'User Research'],
    price: 1200,
    currency: 'USD',
    deliveryTimeDays: 12,
    images: ['https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop'],
    level: 'Expert',
    averageRating: 4.8,
    reviewCount: 29,
    completedOrders: 45,
    createdAt: '2024-02-10T00:00:00.000Z'
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  // Fetch users from DB
  const users = await User.find().sort({ createdAt: 1 });

  // Assign owner to each service (round-robin)
  mockServices.forEach((service, idx) => {
    service.owner = users[idx % users.length]._id;
  });

  await Service.insertMany(mockServices);
  console.log("Services seeded!");
  mongoose.disconnect();
}

seed();
