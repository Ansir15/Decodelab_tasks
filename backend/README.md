# Student Management API Backend

Node.js/Express backend for the Student Management System.

## Setup

1. Navigate to backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables in `.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/student-management
   JWT_SECRET=your_jwt_secret_key_change_this_in_production
   NODE_ENV=development
   ```

4. Start the server:
   ```
   npm start
   ```
   
   Or for development with auto-reload:
   ```
   npm run dev
   ```

The server will run on `http://localhost:5000`

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or remote connection string)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Students (requires authentication)
- `POST /api/students` - Create a new student
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Health Check
- `GET /api/health` - Check server status

## Models

### User Model
- username (String, unique)
- email (String, unique)
- password (String, hashed)
- role (String: admin, teacher, student)

### Student Model
- firstName, lastName
- email (unique)
- phone
- enrollmentNumber (unique)
- dateOfBirth
- address, city, state, zipCode
- department
- semester
- gpa
- status (active, inactive, graduated)
- timestamps

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

## Error Handling

All endpoints return standardized error responses with appropriate HTTP status codes.
