# Student Management API System

A full-stack student management system with:
- **Backend**: Node.js/Express REST API with MongoDB
- **Frontend**: React application for student CRUD operations
- **Authentication**: JWT-based authentication
- **Database**: MongoDB with Mongoose ODM

## Project Structure
- `/backend` - Express API server with routes, models, and controllers
- `/frontend` - React frontend application
- `/docs` - API documentation

## Setup Instructions

### Backend Setup
1. Navigate to `backend` directory
2. Install dependencies: `npm install`
3. Create `.env` file with required variables
4. Start server: `npm start` or `npm run dev`

### Frontend Setup
1. Navigate to `frontend` directory
2. Install dependencies: `npm install`
3. Start development server: `npm start`

## Technology Stack
- **Backend**: Express.js, MongoDB, Mongoose, JWT
- **Frontend**: React, Axios, React Router
- **Tools**: Node.js, npm, VS Code

## API Endpoints
- POST /api/students - Create student
- GET /api/students - Get all students
- GET /api/students/:id - Get student by ID
- PUT /api/students/:id - Update student
- DELETE /api/students/:id - Delete student
- POST /api/auth/register - User registration
- POST /api/auth/login - User login
