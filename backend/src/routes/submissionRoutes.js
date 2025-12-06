const express = require('express');
const router = express.Router();
const { addSubmission } = require('../controllers/submissionController');

// POST /addSubmission/:email - Add or update quiz submission
router.post('/addSubmission/:email', addSubmission);

module.exports = router;

