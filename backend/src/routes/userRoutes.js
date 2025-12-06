const express = require('express');
const router = express.Router();
const {
  getUsers,
  addUser,
  verifyFace,
  getUserFaceData
} = require('../controllers/userController');
const { checkDatabaseConnection } = require('../middleware/dbCheck');

// GET /getUsers - Get all users
router.get('/getUsers', checkDatabaseConnection, getUsers);

// POST /addUser - Add a new user with face descriptor
router.post('/addUser', checkDatabaseConnection, addUser);

// POST /verifyFace - Verify face during exam
router.post('/verifyFace', checkDatabaseConnection, verifyFace);

// GET /getUserFaceData/:email - Get user face data by email
router.get('/getUserFaceData/:email', checkDatabaseConnection, getUserFaceData);

module.exports = router;

