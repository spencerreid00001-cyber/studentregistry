const express = require('express');
express.json()
const router = express.Router();
const Student = require("../Model/studentModel");


// Logger middleware

router.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`[${req.method}] ${req.originalUrl} - ${Date.now() - start}ms`);
  });
  next();
});


// POST /api/students

router.post('/', async (req, res) => {
  try {
    const { id, name, age, courses } = req.body;
    if (!id || !name || !age) return res.status(400).json({ message: "id, name, and age are required" });

    const existingStudent = await Student.findOne({ id });
    if (existingStudent) return res.status(400).json({ message: "Duplicate student ID" });

    const newStudent = new Student({ id, name, age, courses: courses || [] });
    await newStudent.save();
    res.status(201).json({ message: "Student created successfully", student: newStudent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating student", error: err.message });
  }
});


// GET /api/students

router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving students", error: err.message });
  }
});


// GET /api/students/:id
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findOne({ id: req.params.id });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving student", error: err.message });
  }
});


// PUT /api/students/:id
router.put('/:id', async (req, res) => {
  try {
    const { name, age, courses } = req.body;
    if (!name || !age) return res.status(400).json({ message: "name and age are required" });

    const updatedStudent = await Student.findOneAndUpdate(
      { id: req.params.id },
      { name, age, courses: courses || [] },
      { new: true, overwrite: true }
    );
    if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student updated successfully", student: updatedStudent });
  } catch (err) {
    res.status(500).json({ message: "Error updating student", error: err.message });
  }
});

// PATCH /api/students/:id
router.patch('/:id', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Name field is required" });

    const student = await Student.findOneAndUpdate(
      { id: req.params.id },
      { name },
      { new: true }
    );
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student name updated successfully", student });
  } catch (err) {
    res.status(500).json({ message: "Error updating student", error: err.message });
  }
});

// DELETE /api/students/:id
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({ id: req.params.id });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: `Student deleted successfully`, student });
  } catch (err) {
    res.status(500).json({ message: "Error deleting student", error: err.message });
  }
});

module.exports = router;
