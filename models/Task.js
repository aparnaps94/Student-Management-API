const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },
  dueDate: { type: Date, required: true },
   description: {
    type: String
  },
  status: {
    type: String,
    enum: ["pending", "completed","overdue"],
    default: "pending"
  }
});

module.exports = mongoose.model("Task", taskSchema);
