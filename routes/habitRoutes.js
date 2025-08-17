const express = require("express");
const Habit = require("../models/habit");
const router = express.Router();

// Create a new habit
router.post("/", async (req, res) => {
  try {
    const habit = new Habit({
      title: req.body.title,
      description: req.body.description,
      completed: req.body.completed,
      user: req.user.id
    });
    const savedHabit = await habit.save();
    res.status(201).json(savedHabit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all habits
router.get("/", async (req, res) => {
  try {
    const habits = await Habit.find();
    res.json(habits);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Update a habit
router.put("/:id", async (req, res) => {
  try {
    const updatedHabit = await Habit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedHabit);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Delete a habit
router.delete("/:id", async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);
    res.json({ message: "Habit deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
