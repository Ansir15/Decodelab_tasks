const express = require('express');
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');

const router = express.Router();

// Register Route
router.post(
  '/register',
  [
    body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    body('email').isEmail().withMessage('Email is invalid'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  register
);

// Login Route
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email is invalid'),
    body('password').exists().withMessage('Password is required'),
  ],
  login
);

module.exports = router;
