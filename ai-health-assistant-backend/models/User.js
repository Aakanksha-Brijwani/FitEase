import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  points: { type: Number, default: 0 },
  badges: { type: [String], default: [] },
  streak: { type: Number, default: 0 },
  lastLoggedDate: { type: Date, default: null },
});

const User = mongoose.model("User", userSchema);

export default User;
