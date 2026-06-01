# Student Management API System

A complete full-stack student management system with Node.js/Express backend, React frontend, MongoDB database, and JWT authentication.

## Project Structure

```
student-management-api/
├── backend/                 # Express.js server
│   ├── models/             # MongoDB schemas
│   ├── controllers/        # Business logic
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── server.js           # Entry point
│   ├── package.json        # Dependencies
│   ├── .env                # Environment variables
│   └── README.md           # Backend documentation
├── frontend/               # React application
│   ├── public/             # Static files
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── styles/         # CSS files
│   │   ├── App.js          # Main component
│   │   └── index.js        # Entry point
│   ├── package.json        # Dependencies
│   └── README.md           # Frontend documentation
└── README.md               # This file
```

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests
- **Express-validator** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   npm install
   ```

2. Create `.env` file:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/student-management
   JWT_SECRET=your_secret_key_here
   NODE_ENV=development
   ```

3. Start the server:
   ```bash
   npm start
   # or for development
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open browser to `http://localhost:3000`

## Features

### Authentication
- User registration with role selection (Student, Teacher, Admin)
- Secure login with JWT tokens
- Password hashing with bcryptjs
- Protected API routes

### Student Management
- **Create**: Add new student records with comprehensive information
- **Read**: View all students or specific student details
- **Update**: Modify student information
- **Delete**: Remove student records
- **Filter**: Search and filter students

### User Interface
- Clean, responsive design
- Real-time form validation
- Error handling and notifications
- User-friendly navigation
- Mobile-friendly layout

## API Endpoints

### Authentication
```
POST /api/auth/register    - Register new user
POST /api/auth/login       - Login user
```

### Students
```
POST   /api/students       - Create student (protected)
GET    /api/students       - Get all students (protected)
GET    /api/students/:id   - Get student by ID (protected)
PUT    /api/students/:id   - Update student (protected)
DELETE /api/students/:id   - Delete student (protected)
```

### Health
```
GET /api/health            - Check server status
```

## Example API Requests

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securepass123",
    "role": "student"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

### Create Student
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@university.edu",
    "phone": "1234567890",
    "enrollmentNumber": "STU001",
    "dateOfBirth": "2000-01-15",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "department": "Computer Science",
    "semester": 3,
    "gpa": 3.8,
    "status": "active"
  }'
```

## Environment Variables

### Backend (.env)
```
PORT=5000                                              # Server port
MONGODB_URI=mongodb://localhost:27017/student-mgmt    # MongoDB connection
JWT_SECRET=your_secret_key_for_jwt                    # JWT signing key
NODE_ENV=development                                  # Environment mode
```

### Frontend
Configure in `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

## Deployment

### Backend Deployment (Heroku, Railway, etc.)
1. Create production `.env` file
2. Use MongoDB Atlas for database
3. Deploy with production-level JWT secret
4. Update CORS settings for frontend URL

### Frontend Deployment (Vercel, Netlify, etc.)
1. Build: `npm run build`
2. Update API_URL to production backend
3. Deploy built files

## Security Considerations

- ✅ Passwords are hashed with bcryptjs
- ✅ JWT tokens expire after 7 days
- ✅ Protected routes require authentication
- ✅ Input validation on both client and server
- ✅ CORS enabled for secure cross-origin requests
- ⚠️ Change JWT_SECRET in production
- ⚠️ Use HTTPS in production
- ⚠️ Implement rate limiting for production

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or connection string is correct
- Check network connectivity for cloud MongoDB

### CORS Error
- Frontend and backend must have matching origins
- Update CORS settings in server.js if needed

### Token Expired
- User needs to login again to get a new token
- Token expiry is set to 7 days

### Port Already in Use
- Change PORT in `.env` or kill process using the port

## Development Tips

1. Use Postman or Insomnia to test API endpoints
2. Check browser console for frontend errors
3. Use `npm run dev` for backend with auto-reload
4. React DevTools browser extension helpful for debugging
5. MongoDB Compass useful for database visualization

## Contributing

1. Follow the existing code structure
2. Use meaningful commit messages
3. Test your changes before pushing
4. Keep code clean and documented

## License

ISC

## Support

For issues or questions, please check the documentation or create an issue in the repository.
