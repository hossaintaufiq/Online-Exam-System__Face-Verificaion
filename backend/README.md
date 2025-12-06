# Backend API - Proctor X

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection configuration
│   ├── controllers/
│   │   ├── userController.js    # User-related operations
│   │   ├── courseController.js  # Course-related operations
│   │   ├── courseContentController.js  # Course content operations
│   │   ├── quizController.js    # Quiz operations
│   │   └── submissionController.js  # Quiz submission operations
│   ├── models/
│   │   └── collections.js       # Database collection references
│   ├── routes/
│   │   ├── userRoutes.js        # User routes
│   │   ├── courseRoutes.js      # Course routes
│   │   ├── courseContentRoutes.js  # Course content routes
│   │   ├── quizRoutes.js        # Quiz routes
│   │   └── submissionRoutes.js  # Submission routes
│   └── utils/
│       └── faceRecognition.js   # Face recognition utilities
├── index.js                     # Main application entry point
├── package.json
└── .env                         # Environment variables (create from .env.example)
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
FRONTEND_URL=http://localhost:5173
```

3. Start the server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## API Endpoints

### User Routes
- `GET /getUsers` - Get all users
- `POST /addUser` - Register a new user with face descriptor
- `POST /verifyFace` - Verify face during exam
- `GET /getUserFaceData/:email` - Get user face data by email

### Course Routes
- `GET /getAllCourses` - Get all courses
- `GET /getCourseDetails/:id` - Get course details by ID
- `POST /addCourse` - Add a new course

### Course Content Routes
- `GET /getCourseContents/:id` - Get course contents by course ID
- `POST /addCourseContent/:id` - Add course content (lectures) to a course

### Quiz Routes
- `POST /createQuiz/:id` - Create a new quiz for a course

### Submission Routes
- `POST /addSubmission/:email` - Add or update quiz submission

## Architecture

The backend follows MVC (Model-View-Controller) architecture:

- **Models**: Database collection references
- **Controllers**: Business logic and request handling
- **Routes**: API endpoint definitions
- **Utils**: Utility functions (face recognition calculations)
- **Config**: Configuration files (database connection)

## Notes

- All routes support both `/api` prefix and direct access for backward compatibility
- Face recognition uses Euclidean distance calculation with a tolerance of 0.4
- MongoDB connection is managed through a singleton pattern

