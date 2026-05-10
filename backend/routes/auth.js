const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Admin = require('../models/Admin');

const signToken = (id, role = 'student') => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// @POST /api/auth/student/register
router.post('/student/register', async (req, res) => {
  try {
    const { rollNumber, name, email, password, course, semester, batch, phone } = req.body;
    const existing = await Student.findOne({ $or: [{ email }, { rollNumber }] });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Student with this email or roll number already exists.' });
    }
    const student = await Student.create({ rollNumber, name, email, password, course, semester, batch, phone });
    const token = signToken(student._id, 'student');
    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      token,
      student: { id: student._id, name: student.name, email: student.email, rollNumber: student.rollNumber }
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// @POST /api/auth/student/login
router.post('/student/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }
    const student = await Student.findOne({ email }).select('+password');
    if (!student || !(await student.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    const token = signToken(student._id, 'student');
    res.json({
      success: true,
      message: 'Login successful!',
      token,
      student: { id: student._id, name: student.name, email: student.email, rollNumber: student.rollNumber, semester: student.semester }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/auth/admin/login
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }
    const token = signToken(admin._id, admin.role);
    res.json({
      success: true,
      message: 'Admin login successful!',
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/auth/admin/create  — Run once to create initial admin
router.post('/admin/create', async (req, res) => {
  try {
    const { name, email, password, secretKey } = req.body;
    if (secretKey !== 'BCA_ADMIN_SECRET_2024') {
      return res.status(403).json({ success: false, message: 'Invalid secret key.' });
    }
    const admin = await Admin.create({ name, email, password, role: 'superadmin' });
    res.status(201).json({ success: true, message: 'Admin created!', admin: { name: admin.name, email: admin.email } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
