const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    default: false 
  },

  userId: String
});

module.exports = mongoose.model("Task", taskSchema);