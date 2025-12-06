const express = require('express');
const router = express.Router();
const {
  getCourseContents,
  addCourseContent
} = require('../controllers/courseContentController');

// GET /getCourseContents/:id - Get course contents by course ID
router.get('/getCourseContents/:id', getCourseContents);

// POST /addCourseContent/:id - Add course content (lectures) to a course
router.post('/addCourseContent/:id', addCourseContent);

module.exports = router;

