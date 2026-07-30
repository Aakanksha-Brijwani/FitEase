import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  date: { type: Date, required: true }, // ✅ Add this line
  weight: { type: Number, required: true },
  caloriesConsumed: { type: Number, required: true },
  caloriesBurned: { type: Number, required: true },
  steps: { type: Number, required: true },
  notes: { type: String },
  
}, { timestamps: true });

const Progress = mongoose.model("Progress", progressSchema);
export default Progress;
