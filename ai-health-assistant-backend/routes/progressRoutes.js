// routes/progressRoutes.js
import express from "express";
import Progress from "../models/Progress.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { weight, caloriesConsumed, caloriesBurned, steps, notes, userId ,date} = req.body;

  try {
     console.log(" Incoming data:", req.body); // Log incoming request

    const newProgress = new Progress({
      weight,
      caloriesConsumed,
      caloriesBurned,
      steps,
      notes,
      userId,
      date,
    });

    const saved = await newProgress.save();

    console.log(" Saved progress:", saved);
    res.status(201).json(saved);
  } catch (error) {
    console.error(" Error saving progress:", error); // LOG FULL ERROR HERE
    res.status(500).json({ message: "Failed to save progress", error: error.message });
  }
});
// in routes/progressRoutes.js or server.js
router.get("/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    const progress = await Progress.find({ userId }).sort({ date: -1 });

    res.json(progress);
  } catch (error) {
    console.error("Error fetching user progress:", error);
    res.status(500).json({ message: "Failed to fetch user progress", error: error.message });
  }
});

export default router;
