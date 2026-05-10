const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protectStudent, protectAdmin } = require('../middleware/auth');

// @GET /api/students/profile  — Student: get own profile
router.get('/profile', protectStudent, async (req, res) => {
  res.json({ success: true, student: req.user });
});

// @PUT /api/students/profile  — Student: update profile
router.put('/profile', protectStudent, async (req, res) => {
  try {
    const { name, phone } = req.body;
    const student = await Student.findByIdAndUpdate(req.user._id, { name, phone }, { new: true, runValidators: true });
    res.json({ success: true, message: 'Profile updated!', student });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// @GET /api/students/all  — Admin: get all students
router.get('/all', protectAdmin, async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/students/add  — Admin: add student
router.post('/add', protectAdmin, async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, message: 'Student added!', student });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// @DELETE /api/students/:id  — Admin: delete student
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Student deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
