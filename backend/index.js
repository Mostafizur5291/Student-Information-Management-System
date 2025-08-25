// index.js - Student Information Management System Backend

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// --- Middleware ---
app.use(cors());
app.use(bodyParser.json());

let students = [
];

// --- Routes ---

// Home Route
app.get("/", (req, res) => {
  res.send("🎓 Welcome to Student Information Management System Backend API");
});

// Get All Students
app.get("/students", (req, res) => {
  res.json(students);
});

// Get Single Student by ID
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  student ? res.json(student) : res.status(404).json({ message: "Student not found" });
});

// Add Student
app.post("/students", (req, res) => {
  const newStudent = req.body;
  // Generate sequential ID
  newStudent.id = (parseInt(students[students.length - 1]?.id || "100") + 1).toString();
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Update Student
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (student) {
    Object.assign(student, req.body);
    res.json(student);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

// Delete Student
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);
  if (index !== -1) {
    const deleted = students.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 SIMS Backend running at http://localhost:${PORT}`);
});
