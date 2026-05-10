const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Result = require('../models/Result');
const { protectAdmin } = require('../middleware/auth');

// @GET /api/admin/dashboard  — Dashboard stats
router.get('/dashboard', protectAdmin, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalResults = await Result.countDocuments();
    const publishedResults = await Result.countDocuments({ isPublished: true });
    const passCount = await Result.countDocuments({ result: 'Pass', isPublished: true });
    const failCount = await Result.countDocuments({ result: 'Fail', isPublished: true });

    // Average percentage
    const avgResult = await Result.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: null, avgPercentage: { $avg: '$percentage' }, avgSgpa: { $avg: '$sgpa' } } }
    ]);

    // Semester-wise pass rate
    const semesterStats = await Result.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: '$semester', total: { $sum: 1 }, pass: { $sum: { $cond: [{ $eq: ['$result', 'Pass'] }, 1, 0] } } } },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalResults,
        publishedResults,
        passCount,
        failCount,
        passRate: totalResults > 0 ? ((passCount / publishedResults) * 100).toFixed(1) : 0,
        avgPercentage: avgResult[0]?.avgPercentage?.toFixed(2) || 0,
        avgSgpa: avgResult[0]?.avgSgpa?.toFixed(2) || 0,
        semesterStats
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @GET /api/admin/topper/:semester  — Get topper of a semester
router.get('/topper/:semester', protectAdmin, async (req, res) => {
  try {
    const topper = await Result.findOne({ semester: req.params.semester, isPublished: true })
      .sort({ percentage: -1 })
      .populate('student', 'name rollNumber email');
    res.json({ success: true, topper });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
