const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/college")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Import Model
const Student = require("./models/Student");
// GET API
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      message: "Students fetched successfully",
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// PUT API
app.put("/students/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );

    if (!updatedStudent) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// Start Server
app.listen(29000, () => {
  console.log("Server running on port 29000");
});
