import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../src/models/User.js";
dotenv.config();

const mockUsers = [
  {
    id: '1',
    name: 'Sparsha Shrestha',
    email: 'sparsha@gmail.com',
    password: 'Example@123',
    role: 'professional',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    bio: 'Full-stack developer with 8+ years of experience in React, Node.js, and cloud technologies. Passionate about creating scalable, user-friendly applications that solve real-world problems.',
    location: 'San Francisco, CA',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB', 'Docker', 'GraphQL'],
    yearsExperience: 8,
    averageRating: 4.9,
    reviewCount: 156,
    createdAt: '2023-01-15T00:00:00.000Z',
    age: 29,
    certificates: [
      'AWS Certified Solutions Architect',
      'MongoDB Professional Certification',
      'React Advanced Patterns Certification',
      'Google Cloud Professional Developer'
    ],
    education: 'BS Computer Science - Stanford University',
    languages: ['English (Native)', 'Mandarin (Fluent)', 'Japanese (Conversational)']
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus@example.com',
    password: 'Example@123',
    role: 'professional',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Creative graphic designer specializing in brand identity and UI/UX design. I help businesses create memorable visual experiences that connect with their audience.',
    location: 'New York, NY',
    skills: ['Figma', 'Adobe Creative Suite', 'UI/UX Design', 'Branding', 'Illustration', 'Prototyping'],
    yearsExperience: 6,
    averageRating: 4.8,
    reviewCount: 89,
    createdAt: '2023-03-10T00:00:00.000Z',
    age: 32,
    certificates: [
      'Adobe Certified Expert (ACE)',
      'Google UX Design Professional Certificate',
      'Figma Expert Certification',
      'Nielsen Norman Group UX Certification'
    ],
    education: 'MFA Graphic Design - Parsons School of Design',
    languages: ['English (Native)', 'Spanish (Fluent)']
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    email: 'emma@example.com',
    password: 'Example@123',
    role: 'professional',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Content writer and digital marketing strategist with expertise in SEO and social media. I create compelling content that drives engagement and conversions.',
    location: 'Austin, TX',
    skills: ['Content Writing', 'SEO', 'Social Media Marketing', 'Copywriting', 'Analytics', 'Email Marketing'],
    yearsExperience: 5,
    averageRating: 4.7,
    reviewCount: 124,
    createdAt: '2023-02-20T00:00:00.000Z',
    age: 28,
    certificates: [
      'Google Analytics Certified',
      'HubSpot Content Marketing Certification',
      'Facebook Social Media Marketing Professional',
      'SEMrush SEO Fundamentals'
    ],
    education: 'BA Marketing - University of Texas at Austin',
    languages: ['English (Native)', 'Spanish (Native)', 'French (Intermediate)']
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david@example.com',
    password: 'Example@123',
    role: 'professional',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Business consultant helping startups and SMEs optimize their operations and strategy. Former McKinsey consultant with expertise in digital transformation.',
    location: 'Seattle, WA',
    skills: ['Business Strategy', 'Operations', 'Financial Planning', 'Market Research', 'Digital Transformation', 'Process Optimization'],
    yearsExperience: 12,
    averageRating: 4.9,
    reviewCount: 78,
    createdAt: '2022-11-05T00:00:00.000Z',
    age: 38,
    certificates: [
      'McKinsey Problem Solving Certification',
      'PMP (Project Management Professional)',
      'Lean Six Sigma Black Belt',
      'Google Cloud Business Transformation'
    ],
    education: 'MBA - Harvard Business School, BS Economics - MIT',
    languages: ['English (Native)', 'Korean (Fluent)', 'Mandarin (Intermediate)']
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  for (const user of mockUsers) {
    await User.updateOne(
      { email: user.email }, // Match by email
      { $set: user },
      { upsert: true }
    );
  }
  console.log("Users upserted!");
  mongoose.disconnect();
}

seed();
