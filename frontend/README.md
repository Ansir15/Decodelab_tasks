# Student Management API Frontend

React-based frontend for the Student Management System.

## Setup

1. Navigate to frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start development server:
   ```
   npm start
   ```

The application will run on `http://localhost:3000`

## Features

- User authentication (Register/Login)
- Student management (Create, Read, Update, Delete)
- JWT-based authorization
- Responsive design

## Components

- **Login/Register**: Authentication pages
- **Dashboard**: Main application interface
- **StudentList**: Display all students in a table
- **AddStudent**: Form to add new students
- **EditStudent**: Form to edit student details

## Configuration

The API endpoint is configured in `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

Change this if your backend runs on a different URL.
