# Quick Start Guide

## Student Management API System

A complete full-stack application for managing student records with authentication, CRUD operations, and a responsive UI.

## 🚀 Getting Started

### Prerequisites
- **Node.js** v14+ ([Download](https://nodejs.org/))
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **npm** or **yarn**

### Installation & Setup

#### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file with configuration
# Edit .env and add your MongoDB URI and JWT secret
```

**Backend .env file:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-management
JWT_SECRET=your_super_secret_key_change_in_production
NODE_ENV=development
```

**Start backend:**
```bash
npm start              # Production mode
# OR
npm run dev           # Development mode with auto-reload
```

Backend will run on: `http://localhost:5000`

#### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will run on: `http://localhost:3000`

## 📋 Features

### Backend Features
- ✅ User registration & login with JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes
- ✅ Full CRUD operations for students
- ✅ Input validation with express-validator
- ✅ Error handling middleware
- ✅ MongoDB integration with Mongoose
- ✅ CORS enabled for frontend communication

### Frontend Features
- ✅ Modern React UI with React Router
- ✅ User authentication pages (Login/Register)
- ✅ Student management dashboard
- ✅ Add, edit, delete, and view students
- ✅ Responsive design for mobile and desktop
- ✅ Real-time form validation
- ✅ Error and success notifications
- ✅ Clean, professional UI with CSS3

## 🔐 Authentication

### Register
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepass123",
  "role": "student"  // admin, teacher, or student
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}
```

Response includes JWT token - use in Authorization header for protected routes.

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Students (All require JWT token)
- `POST /api/students` - Create new student
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Health Check
- `GET /api/health` - Server status

## 📁 Project Structure

```
student-management-api/
├── backend/
│   ├── models/              # MongoDB schemas (User, Student)
│   ├── controllers/         # Business logic (auth, students)
│   ├── routes/              # API routes
│   ├── middleware/          # JWT authentication middleware
│   ├── server.js            # Express server entry point
│   ├── package.json         # Node dependencies
│   ├── .env                 # Environment variables
│   └── .gitignore
├── frontend/
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components (Login, Dashboard)
│   │   ├── services/        # API service layer
│   │   ├── styles/          # CSS files
│   │   ├── App.js           # Main React component
│   │   └── index.js         # React entry point
│   ├── package.json         # React dependencies
│   └── .gitignore
├── README.md                # Full documentation
└── .gitignore
```

## 🔧 Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Token-based authentication
- **bcryptjs** - Password encryption
- **CORS** - Cross-origin resource sharing
- **Express-validator** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling and responsive design

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB connection error | Ensure MongoDB is running and connection string is correct |
| CORS error | Check that frontend and backend URLs match in api.js |
| Port already in use | Change PORT in .env or kill process using that port |
| Token expired | User needs to login again to get a new token |
| Dependencies not installing | Delete node_modules and package-lock.json, then run npm install again |

## 📝 Sample Data

To test the application, you can register a new account:

1. Go to `http://localhost:3000/register`
2. Create an account with email and password
3. Login with your credentials
4. Add student records through the dashboard

## 🚀 Deployment

### Backend (Heroku, Railway, Render)
1. Push code to Git repository
2. Connect to deployment platform
3. Set environment variables (MongoDB URI, JWT_SECRET)
4. Deploy

### Frontend (Vercel, Netlify)
1. Update API_URL in `src/services/api.js` to production backend
2. Run `npm run build`
3. Deploy build folder

## 📞 Support

For detailed documentation, see:
- Backend: `backend/README.md`
- Frontend: `frontend/README.md`
- Full docs: `README.md`

## 📄 License

ISC

---

**Happy coding! 🎉**
