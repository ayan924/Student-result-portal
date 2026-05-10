const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  subjectCode: { type: String, required: true },
  subjectName: { type: String, required: true },
  maxMarks: { type: Number, default: 100 },
  marksObtained: { type: Number, required: true },
  practicalMarks: { type: Number, default: 0 },
  internalMarks: { type: Number, default: 0 },
  grade: String,
  gradePoints: Number,
  credits: { type: Number, default: 4 },
  status: { type: String, enum: ['Pass', 'Fail'], default: 'Pass' }
});

const resultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  rollNumber: { type: String, required: true },
  semester: { type: Number, required: true, min: 1, max: 6 },
  examYear: { type: Number, required: true },
  examMonth: { type: String, required: true }, // "May/June" or "Nov/Dec"
  subjects: [subjectSchema],
  totalMarks: Number,
  obtainedMarks: Number,
  percentage: Number,
  sgpa: Number,  // Semester GPA
  cgpa: Number,  // Cumulative GPA
  result: {
    type: String,
    enum: ['Pass', 'Fail', 'Compartment', 'Absent'],
    default: 'Pass'
  },
  division: {
    type: String,
    enum: ['First Division', 'Second Division', 'Third Division', 'Fail', '']
  },
  rank: Number,
  publishedAt: { type: Date, default: Date.now },
  isPublished: { type: Boolean, default: false }
}, { timestamps: true });

// Auto-calculate grades and GPA before saving
resultSchema.pre('save', function(next) {
  const gradeMap = (percentage) => {
    if (percentage >= 90) return { grade: 'O', points: 10 };
    if (percentage >= 80) return { grade: 'A+', points: 9 };
    if (percentage >= 70) return { grade: 'A', points: 8 };
    if (percentage >= 60) return { grade: 'B+', points: 7 };
    if (percentage >= 50) return { grade: 'B', points: 6 };
    if (percentage >= 40) return { grade: 'C', points: 5 };
    return { grade: 'F', points: 0 };
  };

  let totalObtained = 0;
  let totalMax = 0;
  let totalCredits = 0;
  let totalGradePoints = 0;
  let hasFail = false;

  this.subjects.forEach(sub => {
    const total = sub.marksObtained + (sub.practicalMarks || 0) + (sub.internalMarks || 0);
    const pct = (total / sub.maxMarks) * 100;
    const { grade, points } = gradeMap(pct);
    sub.grade = grade;
    sub.gradePoints = points;
    sub.status = pct >= 40 ? 'Pass' : 'Fail';
    if (sub.status === 'Fail') hasFail = true;

    totalObtained += total;
    totalMax += sub.maxMarks;
    totalCredits += sub.credits;
    totalGradePoints += points * sub.credits;
  });

  this.obtainedMarks = totalObtained;
  this.totalMarks = totalMax;
  this.percentage = parseFloat(((totalObtained / totalMax) * 100).toFixed(2));
  this.sgpa = parseFloat((totalGradePoints / totalCredits).toFixed(2));

  if (hasFail) {
    this.result = 'Fail';
    this.division = 'Fail';
  } else {
    this.result = 'Pass';
    if (this.percentage >= 60) this.division = 'First Division';
    else if (this.percentage >= 50) this.division = 'Second Division';
    else if (this.percentage >= 40) this.division = 'Third Division';
  }

  next();
});

module.exports = mongoose.model('Result', resultSchema);
