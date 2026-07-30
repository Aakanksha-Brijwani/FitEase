import express from "express";


import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route    GET /api/user/profile
// @desc     Get user profile
// @access   Private
router.get("/profile", protect, async (req, res) => {
  console.log("Saving profile for user: ", req.user); 
  try {
    console.log("Logged-in user:", req.user); 
    const profile = await userProfile.findOne({ user: userId });


    if (!profile) {
      return res.status(400).json({ message: "Profile not found" });
    }

    res.json(profile);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// @route    POST /api/user/profile
// @desc     Create or update user profile
// @access   Private
router.post("/profile", protect, async (req, res) => {
  const { age, weight, height, fitnessGoal, caloriesIntake } = req.body;

  try {
    let profile = await userProfile.findOne({ user: req.user.toString() });

    if (profile) {
      profile = await userProfile.findOneAndUpdate(
        { user: req.user },
        { age, weight, height, fitnessGoal, caloriesIntake },
        { new: true }
      );
      return res.json(profile);
    }

    profile = new userProfile({
      user: req.user,
      age,
      weight,
      height,
      fitnessGoal,
      caloriesIntake,
    });

    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

export default router;
