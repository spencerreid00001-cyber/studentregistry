// Load environment variables
require('dotenv').config();
const express = require("express");
const connectDB = require("./config/connectDB");

const app = express();

app.use(express.json()); 
connectDB();

// Import routes
const studentRoutes = require('./Routes/student');
const courseRoutes = require('./Routes/course');

// Mount routes
app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);

// Config
const PORT = process.env.PORT || 6000;
const APP_NAME = process.env.APP_NAME || "Student Registry";

// Start server
app.listen(PORT, () => {
  console.log(`${APP_NAME} is running on port ${PORT}`);
});
