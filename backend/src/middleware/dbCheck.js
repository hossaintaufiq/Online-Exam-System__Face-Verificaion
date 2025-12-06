const { getDB } = require('../config/database');

/**
 * Middleware to check if database is connected
 */
function checkDatabaseConnection(req, res, next) {
  try {
    getDB();
    next();
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(503).json({ 
      message: 'Database not connected. Please try again later.',
      insertedId: null,
      error: error.message 
    });
  }
}

module.exports = {
  checkDatabaseConnection
};

