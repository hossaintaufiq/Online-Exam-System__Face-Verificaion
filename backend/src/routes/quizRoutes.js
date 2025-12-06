const express = require('express');
const router = express.Router();
const { createQuiz } = require('../controllers/quizController');

// POST /createQuiz/:id - Create a new quiz for a course
router.post('/createQuiz/:id', createQuiz);

module.exports = router;

