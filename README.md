
# SkillBazaar

Connect with talented professionals who can help you grow. From web development to design, writing to marketing – find experts ready to deliver exceptional results.

## Overview
SkillBazaar is a modern freelance marketplace built with the MERN stack (MongoDB, Express, React, Node.js). It enables users to browse, hire, and collaborate with top professionals across various fields.

## Features
- Browse and search services by category
- View detailed professional profiles
- Place orders and contact professionals
- Leave reviews and ratings
- Secure payment and money-back guarantee

## Tech Stack
- **Frontend:** React + Vite + TypeScript + Tailwind CSS
- **Backend:** Node.js + Express + Mongoose
- **Database:** MongoDB
- **API:** RESTful endpoints

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- MongoDB instance (local or cloud)

### 1. Clone the Repository
```bash
git clone https://github.com/ssparshaa/skillbazaar.git
cd skillbazaar
```

### 2. Install Dependencies
#### Frontend
```bash
npm install
```
#### Backend
```bash
cd backend
npm install
```

### 3. Environment Variables
Create a `.env` file in the `backend` folder:
```
MONGO_URI=your_mongodb_connection_string
PORT=8000
JWT_SECRET=your_jwt_secret
```
Create a `.env` file in the root folder for Vite:
```
VITE_API_URL=http://localhost:8000/api
```

### 4. Seed the Database (Optional)
Run the seed scripts to populate initial data:
```bash
cd backend
node scripts/seedUsers.js
node scripts/seedServices.js
node scripts/seedCategories.js
node scripts/seedReviews.js
```

### 5. Start the Backend Server
```bash
npm start
```

### 6. Start the Frontend Dev Server
```bash
cd ..
npm run dev
```

### 7. Access the App
Open [http://localhost:5173](http://localhost:5173) in your browser.

## Contact
For questions or support, contact the developer at [ssparshaaa@gmail.com](mailto:ssparshaaa@gmail.com).

---
SkillBazaar © 2025
