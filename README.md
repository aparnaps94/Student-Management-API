# 📚 Student Management System API

## 📌 Project Overview

This is a RESTful Student Management System API built using:

- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication

The system allows:

- Admin to manage students and assign tasks
- Students to log in and manage their tasks
- Task status tracking (pending, overdue, completed)

All APIs use JSON format for request and response.
No sessions or cookies are used (JWT authentication only).

## 🌍 Base URL

http://localhost:5000


## ⚙️ Environment Variables (.env)
Create a `.env` file in the root folder:

PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/studentdb
JWT_SECRET=yourSecretKey


## 📂 Project Structure

student-management-api/
│
├── controllers/
│ ├── adminController.js
│ └── studentController.js
│
├── models/
│ ├── Admin.js
│ ├── Student.js
│ └── Task.js
│
├── routes/
│ ├── adminRoutes.js
│ └── studentRoutes.js
│
├── middleware/
│ └── auth.js
│
├── .env
├── .gitignore
├── README.md
├── package.json
└── index.js

## 🔐 Authentication

JWT-based authentication is implemented.

Token must be sent in header:

# 📌 API Documentation


## 🔹 1. Admin Register

**POST** `/admin/register`

### Request Body:

```json
{
  "name": "Admin1",
  "email": "admin@gmail.com",
  "password": "123456"
}

🔹 2. Admin Login

POST /admin/login

Request Body:
{
  "email": "admin@gmail.com",
  "password": "123456"
}

Response:
{
  "token": "jwt_token_here"
}

3. Add Student (Admin Only)

POST http://localhost:5000/admin/addStudent

Header:
Authorization: Bearer <admin_token>

Body:
{
  "name": "Aparna",
  "email": "student@gmail.com",
  "department": "Computer Science",
  "password": "123456"
}

🔹 4. Assign Task (Admin Only)

POST http://localhost:5000/admin/assignTask

Header:
Authorization: Bearer <admin_token>

Body:
{
  "studentId": "student_object_id",
  "title": "Complete Project",
  "description": "Finish backend API",
  "dueDate": "2026-02-20"
}

🔹 5. Student Login

POST /student/login

Body:
{
  "email": "student@gmail.com",
  "password": "123456"
}

🔹 6. Get Assigned Tasks (Student)

GET /student/getTasks

Header:
Authorization: Bearer <student_token>

Response Example:
[
  {
    "_id": "task_id",
    "title": "Complete Project",
    "description": "Finish backend API",
    "dueDate": "2026-02-20",
    "status": "pending"
  }
]


Task Status Values:

pending

overdue

completed

🔹 7. Update Task Status

PUT /student/updateTask/:id

Header:
Authorization: Bearer <student_token>

Body:
{
  "status": "completed"
}




🚀 How To Run Project

Clone repository

Install dependencies:

npm install


Create .env file

Run server:

node index.js


Server will run on:

http://localhost:5000

✅ Features Implemented

✔ Admin Authentication
✔ Student Authentication
✔ JWT Authorization
✔ Role-based Access
✔ Task Assignment
✔ Task Status Update
✔ Overdue Logic
✔ MongoDB Atlas Integration
✔ JSON-only API

📦 Tools Used

Express.js

Mongoose

JWT

Bcrypt

MongoDB Atlas

Postman












