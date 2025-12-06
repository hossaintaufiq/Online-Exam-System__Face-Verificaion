const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { connectDB } = require('./src/config/database');

// Import routes
const userRoutes = require('./src/routes/userRoutes');
const courseRoutes = require('./src/routes/courseRoutes');
const courseContentRoutes = require('./src/routes/courseContentRoutes');
const quizRoutes = require('./src/routes/quizRoutes');
const submissionRoutes = require('./src/routes/submissionRoutes');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors({
  origin: [
    "http://localhost:5173",
    process.env.FRONTEND_URL
  ].filter(Boolean),
  credentials: true
}));

// Health check route
app.get('/', (req, res) => {
  res.send('Proctor X server is running...');
});

// API Routes
app.use('/api', userRoutes);
app.use('/api', courseRoutes);
app.use('/api', courseContentRoutes);
app.use('/api', quizRoutes);
app.use('/api', submissionRoutes);

// Legacy route support (without /api prefix for backward compatibility)
app.use(userRoutes);
app.use(courseRoutes);
app.use(courseContentRoutes);
app.use(quizRoutes);
app.use(submissionRoutes);

// Initialize database connection and start server
async function startServer() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
