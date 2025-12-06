const { getCourseContentCollection } = require('../models/collections');

/**
 * Get course contents by course ID
 */
async function getCourseContents(req, res) {
  try {
    const { id } = req.params;
    const courseContentCollection = getCourseContentCollection();
    const query = { courseId: id };
    const result = await courseContentCollection.findOne(query);
    
    if (!result) {
      return res.status(404).json({ message: 'Course content not found' });
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error fetching course contents:', error);
    res.status(500).json({ 
      message: 'Error fetching course contents', 
      error: error.message 
    });
  }
}

/**
 * Add course content (lectures) to a course
 */
async function addCourseContent(req, res) {
  try {
    const { lectures } = req.body;
    const { id } = req.params;
    const courseContentCollection = getCourseContentCollection();

    if (!lectures || !Array.isArray(lectures)) {
      return res.status(400).json({ 
        message: 'Lectures must be an array' 
      });
    }

    const course = await courseContentCollection.findOneAndUpdate(
      { courseId: id },
      { $push: { lectures: { $each: lectures } } },
      { new: true, upsert: true }
    );

    res.status(201).json({
      message: "Content added successfully",
      course,
    });
  } catch (error) {
    console.error("Error saving course content:", error);
    res.status(500).json({ 
      message: "Error saving course content", 
      error: error.message 
    });
  }
}

module.exports = {
  getCourseContents,
  addCourseContent
};

