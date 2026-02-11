const Admin = require("../models/Admin");
const Student = require("../models/Student");
const Task = require("../models/Task");
const bcrypt=require("bcryptjs");
const jwt=require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await Admin.create({
      name,
      email,
      password: hashedPassword
    });
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      message: "Admin registered successfully",
      token
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



exports.login = async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(404).json({ message: "Admin not found" });

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign(
    { id: admin._id, role: "admin" },
    process.env.JWT_SECRET
  );

  res.status(201).json({
      message: "Login successful",
      token
    });
};
exports.addStudent = async (req, res) => {
  const { name, email, department, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const student = await Student.create({
    name,
    email,
    department,
    password: hashedPassword
  });

  res.json(student);
};


exports.assignTask = async (req, res) => {
  try {
    const { studentId, title, description, dueDate } = req.body;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const task = new Task({
      student: studentId,
      title,
      description,
      dueDate
    });

    await task.save();

    res.status(201).json({
      message: "Task assigned successfully",
      task
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
