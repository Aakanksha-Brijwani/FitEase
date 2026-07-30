const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authenticateUser = require('../middleware/authenticateUser'); // your auth middleware

router.post('/log-meal', authenticateUser, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const todayStr = new Date().toDateString();

    // Check streak
    if (user.lastLoggedDate) {
      const lastDateStr = new Date(user.lastLoggedDate).toDateString();
      const diff = new Date(todayStr) - new Date(lastDateStr);

      if (diff === 86400000) {
        user.streak += 1;
      } else if (todayStr !== lastDateStr) {
        user.streak = 1;
      }
    } else {
      user.streak = 1;
    }

    user.lastLoggedDate = new Date();

    // Add points for meal logged
    user.points += 10;

    // Award badges
    if (!user.badges.includes(' First Meal Logged')) {
      user.badges.push(' First Meal Logged');
    }
    if (user.streak === 5 && !user.badges.includes(' 5-Day Streak')) {
      user.badges.push(' 5-Day Streak');
    }

    await user.save();

    res.json({
      message: 'Meal logged successfully',
      points: user.points,
      badges: user.badges,
      streak: user.streak,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Similar route for logging workout, points + badges logic can be duplicated or abstracted

module.exports = router;
