const express = require('express');
const router = express.Router();
const {
  getAllCourses,
  getCourseDetails,
  addCourse
} = require('../controllers/courseController');

// GET /getAllCourses - Get all courses
router.get('/getAllCourses', getAllCourses);

// GET /getCourseDetails/:id - Get course details by ID
router.get('/getCourseDetails/:id', getCourseDetails);

// POST /addCourse - Add a new course
router.post('/addCourse', addCourse);

module.exports = router;

