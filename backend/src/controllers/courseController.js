const { getCoursesCollection } = require('../models/collections');
const { ObjectId } = require('mongodb');

/**
 * Get all courses
 */
async function getAllCourses(req, res) {
  try {
    const courseCollection = getCoursesCollection();
    const result = await courseCollection.find().toArray();
    res.json(result);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ 
      message: 'Error fetching courses', 
      error: error.message 
    });
  }
}

/**
 * Get course details by ID
 */
async function getCourseDetails(req, res) {
  try {
    const { id } = req.params;
    const courseCollection = getCoursesCollection();
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid course ID' });
    }

    const query = { _id: new ObjectId(id) };
    const result = await courseCollection.findOne(query);
    
    if (!result) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error fetching course details:', error);
    res.status(500).json({ 
      message: 'Error fetching course details', 
      error: error.message 
    });
  }
}

/**
 * Add a new course
 */
async function addCourse(req, res) {
  try {
    const courseCollection = getCoursesCollection();
    const result = await courseCollection.insertOne(req.body);
    res.status(201).json(result);
  } catch (error) {
    console.error('Error adding course:', error);
    res.status(500).json({ 
      message: 'Error adding course', 
      error: error.message 
    });
  }
}

module.exports = {
  getAllCourses,
  getCourseDetails,
  addCourse
};

