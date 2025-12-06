const { getCourseContentCollection } = require('../models/collections');

/**
 * Create a new quiz for a course
 */
async function createQuiz(req, res) {
  try {
    const { id } = req.params;
    const { quizName, quizQuestions } = req.body;
    const courseContentCollection = getCourseContentCollection();

    if (!quizName || !quizQuestions) {
      return res.status(400).json({ 
        message: 'Quiz name and questions are required' 
      });
    }

    const newQuiz = {
      quizName,
      quizQuestions,
    };

    const course = await courseContentCollection.findOneAndUpdate(
      { courseId: id },
      { $push: { quizes: newQuiz } },
      { new: true, upsert: true }
    );

    res.status(201).json({
      message: "Quiz added successfully",
      course,
    });
  } catch (error) {
    console.error("Error saving Quiz:", error);
    res.status(500).json({ 
      message: "Error saving Quiz", 
      error: error.message 
    });
  }
}

module.exports = {
  createQuiz
};

