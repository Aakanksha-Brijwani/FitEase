import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  age: Number,
  weight: Number,
  height: Number,
  fitnessGoal: {
    type: String,
    enum: ["Lose Weight", "Gain Muscle", "Maintain"],
  },
  caloriesIntake: Number,
  workoutsCompleted: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const UserProfile = mongoose.model("UserProfile", userProfileSchema);
export default UserProfile;
