const mongoose = require("mongoose"); //common js

const studentSchema = new mongoose.Schema({
 id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  courses: [{ type: [Number], default: [] }]
});
const Student = mongoose.model('Student', studentSchema);

module.exports = Student;