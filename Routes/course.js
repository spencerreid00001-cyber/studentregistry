const express = require('express');
const {title} = require('process')
const router = express.Router();

const students = [
  { "id": 1, "name": "John Doe", "age": 20, "courseId": 101 },
  { "id": 2, "name": "Jane Smith", "age": 22, "courseId": 102 },
  { "id": 3, "name": "Alice Johnson", "age": 19, "courseId": 103 }
];


const courses = [
  { id: 1, courseId: 101, title: "Node.js", unit: 3 },
  { id: 2, courseId: 102, title: "Database", unit: 4 }
];

const routeCounts = {};
// Get all students
router.get('/allStudents', (req, res) => {
  res.json(students);
});

// Route count middleware
router.use((req, res, next) => {
  const route = req.method + ' ' + req.path;
  routeCounts[route] = (routeCounts[route] || 0) + 1;
  next();
});

// Logging middleware
router.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} - ${duration}ms`);
  });
  next();
});

// Show how many times routes were hit
router.get('/start', (req, res) => {
  res.json(routeCounts);
});

// Get all courses
router.get('/', (req, res) => {
  res.json(courses);
});

// Validate key middleware
function validateKey(req, res, next) {
  const key = req.query.key;
  if (key === process.env.KEY) {
    next();
  } else {
    res.status(403).json({ message: 'error unauthorized' });
  }
}


let Student = [
  { id: 1, name: "John Doe", age: 20, courses: [101] }
];

function validateStudent(req, res, next) {
  const { name, age } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "Student must have a valid name" });
  }

  if (!age || typeof age !== "number") {
    return res.status(400).json({ message: "Student must have a valid age" });
  }

  next();
}

// Create a new student
router.post('/api/students', validateStudent, (req, res) => {
  const { name, age, courses = [] } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    courses
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Get all students
router.get('/api/students', (req, res) => {
  res.json(students);
});



// Middleware to validate a course
function validateCourse(req, res, next) {
  const { title, unit } = req.body;

  if (!title || typeof title !== "string") {
    return res.status(400).json({ message: "Course must have a valid title" });
  }

  if (unit === undefined || typeof unit !== "number") {
    return res.status(400).json({ message: "Course must have a valid unit (number)" });
  }

  next();
}

// Create a new course
router.post('/api/courses', validateCourse, (req, res) => {
  const { title, unit } = req.body;

  const newCourse = {
    id: courses.length + 101, // auto-generate course id
    title,
    unit
  };

  courses.push(newCourse);
  res.status(201).json(newCourse);
});





function validateKey(req, res, next) {
  const key = req.query.key; // e.g. /api/courses?key=devcent123

  if (key === process.env.KEY) {
    next(); // valid → continue
  } else {
    res.status(403).json({ message: 'Error: Unauthorized' });
  }
}




router.use('/api/courses', validateKey);

// Create a new course
router.post('/api/courses', (req, res) => {
  const { title, unit } = req.body;
  const newCourse = { id: courses.length + 101, title, unit };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

// Get all courses
router.get('/api/courses', (req, res) => {
  res.json(courses);
});




module.exports = validateKey;


































module.exports = router;
;


