const Student = require('../models/Student');
const { validationResult } = require('express-validator');

// Create Student
exports.createStudent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      enrollmentNumber,
      dateOfBirth,
      address,
      city,
      state,
      zipCode,
      department,
      semester,
      gpa,
      status,
    } = req.body;

    let student = await Student.findOne({ $or: [{ email }, { enrollmentNumber }] });
    if (student) {
      return res.status(400).json({ message: 'Student with this email or enrollment number already exists' });
    }

    student = new Student({
      firstName,
      lastName,
      email,
      phone,
      enrollmentNumber,
      dateOfBirth,
      address,
      city,
      state,
      zipCode,
      department,
      semester,
      gpa,
      status: status || 'active',
    });

    await student.save();

    res.status(201).json({
      message: 'Student created successfully',
      student,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating student', error: error.message });
  }
};

// Get All Students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json({
      message: 'Students retrieved successfully',
      count: students.length,
      students,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving students', error: error.message });
  }
};

// Get Student by ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({
      message: 'Student retrieved successfully',
      student,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving student', error: error.message });
  }
};

// Update Student
exports.updateStudent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    let student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const updatedData = req.body;
    student = await Student.findByIdAndUpdate(req.params.id, updatedData, { new: true });

    res.json({
      message: 'Student updated successfully',
      student,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating student', error: error.message });
  }
};

// Delete Student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({
      message: 'Student deleted successfully',
      student,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting student', error: error.message });
  }
};
