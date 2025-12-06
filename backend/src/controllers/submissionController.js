const { getResultCollection, getUsersCollection } = require('../models/collections');

/**
 * Add or update quiz submission
 */
async function addSubmission(req, res) {
  try {
    const { courseId, quizName, answers, score, isCheating } = req.body;
    const { email } = req.params;
    const allResultCollection = getResultCollection();
    const usersCollection = getUsersCollection();

    if (!courseId || !quizName || !answers || score === undefined) {
      return res.status(400).json({ 
        message: 'Missing required fields: courseId, quizName, answers, score' 
      });
    }

    // Determine cheating status (default to false if not provided)
    const cheatingStatus = isCheating === true || isCheating === 'true';

    // Step 1: Check if the result already exists in 'allResults' and update or insert
    let result = await allResultCollection.findOne({ courseId, quizName, email });

    if (result) {
      // Update the existing document
      await allResultCollection.updateOne(
        { _id: result._id },
        { $set: { answers, score, isCheating: cheatingStatus, submittedAt: new Date() } }
      );
      result = { ...result, answers, score, isCheating: cheatingStatus };
    } else {
      // Insert a new document
      const newResult = { 
        courseId, 
        quizName, 
        answers, 
        score, 
        email, 
        isCheating: cheatingStatus,
        submittedAt: new Date()
      };
      const insertResult = await allResultCollection.insertOne(newResult);
      result = { ...newResult, _id: insertResult.insertedId };
    }

    // Step 2: Update the user's results field in 'userCollection'
    let user = await usersCollection.findOne({ email });

    if (!user) {
      // If user does not exist, create a new user with the result ID
      await usersCollection.insertOne({ email, results: [result._id] });
    } else {
      // Ensure the 'results' field exists
      if (!Array.isArray(user.results)) {
        user.results = [];
      }

      // Check if the result ID is already in the user's results
      const resultIdString = result._id.toString();
      const hasResult = user.results.some(id => {
        const idString = id.toString ? id.toString() : String(id);
        return idString === resultIdString;
      });

      if (!hasResult) {
        await usersCollection.updateOne(
          { email },
          { $push: { results: result._id } }
        );
      }
    }

    // Send a success response with the result document and appropriate message
    const message = cheatingStatus 
      ? 'Quiz submitted but flagged as cheating' 
      : 'Quiz completed successfully';
    
    res.status(200).json({ 
      message,
      isCheating: cheatingStatus,
      result 
    });
  } catch (error) {
    console.error('Error adding submission:', error);
    res.status(500).json({ 
      message: 'An error occurred', 
      error: error.message 
    });
  }
}

module.exports = {
  addSubmission
};

