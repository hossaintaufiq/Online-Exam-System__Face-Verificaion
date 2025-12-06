const { getDB } = require('../config/database');

// Get collection references with error handling
function getUsersCollection() {
  try {
    return getDB().collection("users");
  } catch (error) {
    console.error('Error getting users collection:', error);
    throw new Error('Database not connected. Please ensure the server is running properly.');
  }
}

function getCoursesCollection() {
  try {
    return getDB().collection("Courses");
  } catch (error) {
    console.error('Error getting courses collection:', error);
    throw new Error('Database not connected. Please ensure the server is running properly.');
  }
}

function getCourseContentCollection() {
  try {
    return getDB().collection("courseContent");
  } catch (error) {
    console.error('Error getting course content collection:', error);
    throw new Error('Database not connected. Please ensure the server is running properly.');
  }
}

function getResultCollection() {
  try {
    return getDB().collection("resultCollection");
  } catch (error) {
    console.error('Error getting result collection:', error);
    throw new Error('Database not connected. Please ensure the server is running properly.');
  }
}

module.exports = {
  getUsersCollection,
  getCoursesCollection,
  getCourseContentCollection,
  getResultCollection
};

