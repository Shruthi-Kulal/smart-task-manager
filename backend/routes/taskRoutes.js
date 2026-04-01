const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET all tasks (FROM MONGODB)
router.get("/", async (req, res) => {
  const tasks = await Task.find({
    userId: "user1"
  });

  res.json(tasks);
});

// ADD task
router.post("/", async (req, res) => {
  const newTask = new Task({
    text: req.body.text,

    // 👇 ADD THIS (temporary)
    userId: "user1"
  });

  await newTask.save();
  res.json(newTask);
});

// TOGGLE complete
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.completed = !task.completed;
    await task.save();

    res.json(task);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error updating task" });
  }
});

// DELETE task (FROM MONGODB)
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;