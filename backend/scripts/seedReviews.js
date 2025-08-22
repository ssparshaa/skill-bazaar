import mongoose from "mongoose";
import dotenv from "dotenv";
import Review from "../src/models/Review.js";
import Service from "../src/models/Service.js";
import User from "../src/models/User.js";
dotenv.config();

const mockReviews = [
  {
    rating: 5,
    comment: 'Outstanding work! Sarah delivered exactly what I needed and more. The code quality is excellent and the application is both beautiful and functional.',
    createdAt: '2024-02-15T00:00:00.000Z'
  },
  {
    rating: 5,
    comment: 'Marcus created an amazing brand identity for my startup. The logo is perfect and the brand guidelines are comprehensive. Highly recommend!',
    createdAt: '2024-02-20T00:00:00.000Z'
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  // Fetch services and users from DB
  const services = await Service.find().sort({ createdAt: 1 });
  const users = await User.find().sort({ createdAt: 1 });

  // Assign service and author to each review (round-robin)
  mockReviews.forEach((review, idx) => {
    review.service = services[idx % services.length]._id;
    review.author = users[idx % users.length]._id;
  });

  await Review.insertMany(mockReviews);
  console.log("Reviews seeded!");
  mongoose.disconnect();
}

seed();
