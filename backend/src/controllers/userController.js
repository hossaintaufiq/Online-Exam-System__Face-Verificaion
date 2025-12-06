const { getUsersCollection } = require('../models/collections');
const { calculateDistance, isFaceMatch } = require('../utils/faceRecognition');
const { ObjectId } = require('mongodb');

/**
 * Get all users
 */
async function getUsers(req, res) {
  try {
    const usersCollection = getUsersCollection();
    const result = await usersCollection.find().toArray();
    res.json(result);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
}

/**
 * Add a new user with face descriptor
 */
async function addUser(req, res) {
  try {
    const person = req.body;
    const { email, descriptor } = person;
    
    // Validate required fields
    if (!email || !descriptor) {
      return res.status(400).json({ 
        message: 'Email and face descriptor are required', 
        insertedId: null 
      });
    }

    const usersCollection = getUsersCollection();

    // Check if email already exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        message: 'User already exists', 
        insertedId: null 
      });
    }

    // Check if face descriptor matches any existing descriptors
    const tolerance = 0.4;
    const allUsers = await usersCollection.find().toArray();

    const isDuplicate = allUsers.some(user => {
      if (user.descriptor && Array.isArray(user.descriptor) && Array.isArray(descriptor)) {
        try {
          const distance = calculateDistance(user.descriptor, descriptor);
          return distance < tolerance;
        } catch (err) {
          console.error('Error calculating distance:', err);
          return false;
        }
      }
      return false;
    });

    if (isDuplicate) {
      return res.status(400).json({ 
        message: 'You are previously registered', 
        insertedId: null 
      });
    }

    // Save new user if no duplicate found
    const result = await usersCollection.insertOne(person);
    res.status(201).json(result);
  } catch (error) {
    console.error('Error adding user:', error);
    res.status(500).json({ 
      message: 'Error adding user', 
      error: error.message,
      insertedId: null 
    });
  }
}

/**
 * Verify face during exam
 */
async function verifyFace(req, res) {
  try {
    const { email, descriptor } = req.body;
    const usersCollection = getUsersCollection();
    const tolerance = 0.4;

    const userData = await usersCollection.findOne({ email });

    if (!userData || !userData.descriptor) {
      return res.status(404).json({ 
        message: 'User data not found', 
        match: null 
      });
    }

    const distance = calculateDistance(userData.descriptor, descriptor);
    const isSimilarFace = distance < tolerance;

    if (isSimilarFace) {
      return res.json({ 
        message: 'Student is attending exam', 
        match: true 
      });
    } else {
      return res.json({ 
        message: 'Wrong person attending exam', 
        match: null 
      });
    }
  } catch (error) {
    console.error('Error verifying face:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
}

/**
 * Get user face data by email
 */
async function getUserFaceData(req, res) {
  try {
    const { email } = req.params;
    const usersCollection = getUsersCollection();
    const user = await usersCollection.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user face data:', error);
    res.status(500).json({ 
      message: 'Error fetching user face data', 
      error: error.message 
    });
  }
}

module.exports = {
  getUsers,
  addUser,
  verifyFace,
  getUserFaceData
};

