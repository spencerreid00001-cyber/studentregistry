// Controllers/studentController.js
const Student = require("../Model/studentModel");

// Create new student
const createStudent = async (req, res) => {
  try {
    const { id, name, age, courses } = req.body;

    if (!id || !name || !age) {
      return res.status(400).json({ error: "id, name, and age are required" });
    }

    const newStudent = new Student({
      id,
      name,
      age,
      courses: courses || []
    });

    await newStudent.save();

    res.status(201).json({
      message: "Student created successfully",
      student: newStudent
    });
  } catch (err) {
    console.error("Error creating student:", err);

    // Handle duplicate key error (id already exists)
    if (err.code === 11000) {
      return res.status(400).json({
        message: "Duplicate id detected",
        error: err.keyValue
      });
    }

    res.status(500).json({
      message: "Error creating student",
      error: err.message
    });
  }
};

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    console.error("Error retrieving students:", err);
    res.status(500).json({
      message: "Error retrieving students",
      error: err.message
    });
  }
};

// Get student by id
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findOne({ id: req.params.id });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (err) {
    console.error("Error retrieving student:", err);
    res.status(500).json({
      message: "Error retrieving student",
      error: err.message
    });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById
};



