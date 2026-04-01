const express = require("express");
const router = express.Router();

// ✅ ADD THIS LINE
const User = require("../models/User");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const newUser = new User({ username, password });
    await newUser.save();

    res.json({ message: "User registered" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Register error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login success", token: "12345" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Login error" });
  }
});

module.exports = router;