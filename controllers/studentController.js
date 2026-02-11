const Student = require("../models/Student");
const Task = require("../models/Task");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const student = await Student.findOne({ email });
  if (!student) return res.status(404).json({ message: "Student not found" });

  const isMatch = await bcrypt.compare(password, student.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign(
    { id: student._id, role: "student" },
    process.env.JWT_SECRET
  );

 res.status(201).json({
      message: "Login successful",
      token
    });
};



exports.getTasks = async (req, res) => {
  try {
    const studentId = req.user.id;  

    const tasks = await Task.find({ student: studentId });

    
    const updatedTasks = tasks.map(task => {
      let status = task.status;

      if (
        task.status === "pending" &&
        new Date(task.dueDate) < new Date()
      ) {
        status = "overdue";
      }

      return {
        ...task._doc,
        status
      };
    });

    res.status(200).json(updatedTasks);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status: "completed" },
    { new: true }
  );

  res.json(task);
};
