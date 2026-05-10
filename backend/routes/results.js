const express = require('express');
const router = express.Router();
const multer = require('multer');
const { parse } = require('csv-parse');
const fs = require('fs');
const path = require('path');
const Result = require('../models/Result');
const Student = require('../models/Student');
const { protectStudent, protectAdmin } = require('../middleware/auth');

// Multer setup for CSV uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, `results_${Date.now()}.csv`)
});
const upload = multer({ storage, fileFilter: (req, file, cb) => {
  if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) cb(null, true);
  else cb(new Error('Only CSV files allowed'));
}});

// @GET /api/results/my  — Student: get own results
router.get('/my', protectStudent, async (req, res) => {
  try {
    const results = await Result.find({
      student: req.user._id,
      isPublished: true
    }).sort({ semester: 1 });
    res.json({ success: true, count: results.length, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @GET /api/results/my/:semester  — Student: get result by semester
router.get('/my/:semester', protectStudent, async (req, res) => {
  try {
    const result = await Result.findOne({
      student: req.user._id,
      semester: req.params.semester,
      isPublished: true
    });
    if (!result) return res.status(404).json({ success: false, message: 'Result not found for this semester.' });
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @GET /api/results/all  — Admin: get all results
router.get('/all', protectAdmin, async (req, res) => {
  try {
    const { semester, examYear, result } = req.query;
    const filter = {};
    if (semester) filter.semester = semester;
    if (examYear) filter.examYear = examYear;
    if (result) filter.result = result;
    const results = await Result.find(filter).populate('student', 'name rollNumber email').sort({ createdAt: -1 });
    res.json({ success: true, count: results.length, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/results/add  — Admin: add single result
router.post('/add', protectAdmin, async (req, res) => {
  try {
    const { rollNumber, semester, examYear, examMonth, subjects } = req.body;
    const student = await Student.findOne({ rollNumber: rollNumber.toUpperCase() });
    if (!student) return res.status(404).json({ success: false, message: `Student with roll number ${rollNumber} not found.` });

    const existing = await Result.findOne({ student: student._id, semester, examYear });
    if (existing) return res.status(400).json({ success: false, message: 'Result already exists for this semester and year.' });

    const result = await Result.create({
      student: student._id,
      rollNumber: student.rollNumber,
      semester, examYear, examMonth, subjects,
      isPublished: true
    });
    res.status(201).json({ success: true, message: 'Result added successfully!', result });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// @PUT /api/results/:id/publish  — Admin: toggle publish
router.put('/:id/publish', protectAdmin, async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);
    if (!result) return res.status(404).json({ success: false, message: 'Result not found.' });
    result.isPublished = !result.isPublished;
    await result.save();
    res.json({ success: true, message: `Result ${result.isPublished ? 'published' : 'unpublished'}.`, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @DELETE /api/results/:id  — Admin: delete result
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    await Result.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Result deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/results/upload-csv  — Admin: bulk upload via CSV
router.post('/upload-csv', protectAdmin, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'Please upload a CSV file.' });

  const results = [];
  const errors = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, skip_empty_lines: true, trim: true }))
    .on('data', (row) => results.push(row))
    .on('error', (err) => res.status(400).json({ success: false, message: 'CSV parse error: ' + err.message }))
    .on('end', async () => {
      let created = 0;
      for (const row of results) {
        try {
          const student = await Student.findOne({ rollNumber: row.rollNumber?.toUpperCase() });
          if (!student) { errors.push(`Roll ${row.rollNumber}: Student not found`); continue; }

          const subjects = [{
            subjectCode: row.subjectCode || 'SUB01',
            subjectName: row.subjectName || 'Subject',
            maxMarks: parseInt(row.maxMarks) || 100,
            marksObtained: parseInt(row.marksObtained) || 0,
            credits: parseInt(row.credits) || 4
          }];

          await Result.create({
            student: student._id,
            rollNumber: student.rollNumber,
            semester: parseInt(row.semester),
            examYear: parseInt(row.examYear),
            examMonth: row.examMonth || 'May/June',
            subjects,
            isPublished: true
          });
          created++;
        } catch (e) {
          errors.push(`Roll ${row.rollNumber}: ${e.message}`);
        }
      }
      fs.unlinkSync(req.file.path);
      res.json({
        success: true,
        message: `${created} results uploaded successfully.`,
        errors: errors.length > 0 ? errors : undefined
      });
    });
});

module.exports = router;
