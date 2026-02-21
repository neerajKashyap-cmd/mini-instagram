# Feedly – Mini Social Media Application

Feedly is a full-stack social media web application built using Node.js, Express, MongoDB, and EJS.  
It allows users to register, login securely, create posts with image uploads, and view posts in an Instagram-style feed layout.

This project demonstrates backend authentication, authorization, file uploads, database integration, and frontend templating.

---

## 📌 Project Objective

The purpose of this project is to:

- Understand authentication using JWT
- Implement secure password hashing using bcrypt
- Handle file uploads using Multer
- Work with MongoDB Atlas and Mongoose
- Build protected routes using middleware
- Design server-side rendered views using EJS
- Implement pagination
- Structure a scalable Node.js application

---

## 🚀 Features

### 👤 User Authentication
- User Registration
- Secure Password Hashing
- Login using Email & Password
- JWT-based Authentication
- HTTP-only Cookie Storage
- Protected Routes Middleware

### 📝 Post Management
- Create Post
- Upload Image with Post
- View Posts in Feed
- Pagination (4 posts per page)
- Delete Own Posts Only

### 🎨 Frontend
- EJS Templating
- Instagram-style Feed UI
- Responsive Card Layout
- Clean Form Design

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Multer
- dotenv

### Frontend
- EJS
- CSS3

---

## 📁 Project Structure
Feedly/
│
├── models/
│ ├── User.js
│ └── Post.js
│
├── routes/
│ ├── authRoutes.js
│ └── postRoutes.js
│
├── middleware/
│ └── auth.js
│
├── views/
│ ├── register.ejs
│ ├── login.ejs
│ ├── feed.ejs
│ └── createPost.ejs
│
├── public/
│ └── style.css
│
├── uploads/
│
├── .env
├── app.js
└── package.json



---

## 🔐 Authentication Flow

1. User registers → Password is hashed using bcrypt
2. User logs in → JWT token is generated
3. Token is stored in HTTP-only cookie
4. Middleware verifies token before accessing protected routes
5. Only authenticated users can create/delete posts

---

## 📸 Post Flow

- Authenticated user creates a post
- Image is stored in `/uploads` directory
- Post data saved in MongoDB
- Feed displays posts with:
  - Username
  - Image
  - Content
  - Delete option (if owner)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
