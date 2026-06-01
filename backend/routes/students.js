const express = require('express');
const { body } = require('express-validator');
const authMiddleware = require('../middleware/auth');
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

const router = express.Router();

// Create Student
router.post(
  '/',
  authMiddleware,
  [
    body('firstName').isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
    body('lastName').isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
    body('email').isEmail().withMessage('Email is invalid'),
    body('phone').isLength({ min: 10 }).withMessage('Phone must be at least 10 characters'),
    body('enrollmentNumber').exists().withMessage('Enrollment number is required'),
    body('dateOfBirth').isISO8601().withMessage('Date of birth must be a valid date'),
    body('address').isLength({ min: 5 }).withMessage('Address must be at least 5 characters'),
    body('city').exists().withMessage('City is required'),
    body('state').exists().withMessage('State is required'),
    body('zipCode').exists().withMessage('Zip code is required'),
    body('department').exists().withMessage('Department is required'),
    body('semester').isNumeric().withMessage('Semester must be a number'),
  ],
  createStudent
);

// Get All Students
router.get('/', authMiddleware, getAllStudents);

// Get Student by ID
router.get('/:id', authMiddleware, getStudentById);

// Update Student
router.put('/:id', authMiddleware, updateStudent);

// Delete Student
router.delete('/:id', authMiddleware, deleteStudent);

module.exports = router;
